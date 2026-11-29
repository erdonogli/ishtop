import hmac
import json
import os
import time
from http import HTTPStatus
from socketserver import ThreadingMixIn
from urllib.parse import parse_qs, parse_qsl
from wsgiref.simple_server import WSGIServer, make_server

from conversations import (acknowledge_notice, apply_for_job, bot_bridge_key, conversation_employer, conversations, get_language,
                           pending_notifications, read_thread, send_message, set_language)
from districts import DISTRICTS, LANGUAGES
from job_store import (ROLE_FILES, ROOT, UPLOADS, candidates, close_job, employer_for_job, employer_photo_for_job,
                       list_jobs, post_job, profile_details, profile_file, profile_role, save_profile_details,
                       save_profile_role)


ASSETS = {'/': ('index.html', 'text/html'), '/app.js': ('app.js', 'text/javascript'),
          '/style.css': ('style.css', 'text/css'), '/inbox.js': ('inbox.js', 'text/javascript')}


def positive_id(value):
    if type(value) is not int or not 0 < value < 2**63:
        raise ValueError('Invalid ID')
    return value


def request_json(environ, limit=8192):
    length = int(environ.get('CONTENT_LENGTH') or '0')
    if not 0 < length <= limit:
        raise ValueError('Invalid payload size')
    payload = json.loads(environ['wsgi.input'].read(length))
    if not isinstance(payload, dict):
        raise ValueError('Invalid payload')
    return payload


def bot_bridge(environ, respond, token):
    authorization = environ.get('HTTP_X_ISH_YAQIN_BOT_KEY', '')
    if not token or not hmac.compare_digest(authorization.encode(), bot_bridge_key(token).encode()):
        return respond(401, {'error': 'telegram'})
    try:
        payload = request_json(environ)
        action = payload.get('action')
        if action == 'notifications':
            return respond(200, pending_notifications())
        if action == 'ack':
            acknowledge_notice(positive_id(payload.get('notice')))
            return respond(200, {'ok': True})
        owner = positive_id(payload.get('owner'))
        if action == 'role':
            save_profile_role(owner, payload.get('role'))
        elif action == 'language':
            set_language(owner, payload.get('language'))
        elif action != 'settings':
            raise ValueError('Invalid action')
        return respond(200, {'language': get_language(owner), 'role': profile_role(owner)})
    except ValueError:
        return respond(400, {'error': 'invalid'})


def inbox_response(path, method, owner, environ, respond):
    try:
        if method == 'GET' and path == '/api/inbox':
            return respond(200, conversations(owner))
        if method == 'GET' and path in ('/api/thread', '/api/thread-employer', '/api/thread-employer-photo'):
            query = parse_qs(environ.get('QUERY_STRING', ''))
            thread = positive_id(int(query.get('id', ['0'])[0]))
            if path == '/api/thread':
                return respond(200, read_thread(owner, thread))
            photo = path == '/api/thread-employer-photo'
            company = conversation_employer(owner, thread, photo)
            if company is None:
                return respond(404, {'error': 'unavailable'})
            return respond(200, company[1], company[0]) if photo else respond(200, company)
        if method != 'POST':
            return respond(404, {'error': 'missing'})
        payload = request_json(environ)
        if path == '/api/apply':
            thread = apply_for_job(owner, positive_id(payload.get('job')), payload.get('message', ''))
            return respond(200, {'thread': thread})
        if path == '/api/thread':
            send_message(owner, positive_id(payload.get('thread')), payload.get('message'))
        elif path == '/api/language':
            set_language(owner, payload.get('language'))
        else:
            return respond(404, {'error': 'missing'})
        return respond(200, {'ok': True})
    except ValueError:
        return respond(400, {'error': 'invalid'})
    except LookupError:
        return respond(404, {'error': 'unavailable'})


def telegram_user(init_data, token):
    if not token or not init_data or len(init_data) > 8192:
        raise ValueError('Missing Telegram authorization')
    pairs = parse_qsl(init_data, strict_parsing=True, keep_blank_values=True, max_num_fields=30)
    fields = dict(pairs)
    if len(fields) != len(pairs):
        raise ValueError('Duplicate authorization fields')
    received = fields.pop('hash', '')
    check = '\n'.join(f'{key}={value}' for key, value in sorted(fields.items()))
    secret = hmac.digest(b'WebAppData', token.encode(), 'sha256')
    expected = hmac.digest(secret, check.encode(), 'sha256').hex()
    if not hmac.compare_digest(expected.encode(), received.encode()):
        raise ValueError('Invalid Telegram authorization')
    if not -60 <= time.time() - int(fields.get('auth_date', '0')) <= 86400:
        raise ValueError('Expired Telegram authorization')
    user = json.loads(fields.get('user', 'null'))
    if not isinstance(user, dict) or type(user.get('id')) is not int or not 0 < user['id'] < 2**52:
        raise ValueError('Invalid Telegram user')
    return user['id']


def application(environ, start_response):
    def respond(status, body, mime='application/json', extra_headers=()):
        if mime == 'application/json':
            body = json.dumps(body, ensure_ascii=False).encode()
        start_response(f'{status} {HTTPStatus(status).phrase}', [
            ('Content-Type', f'{mime}; charset=utf-8'),
            ('Content-Length', str(len(body))),
            ('Cache-Control', 'no-store'),
            ('X-Content-Type-Options', 'nosniff'),
            *extra_headers,
        ])
        return [body]

    method = environ['REQUEST_METHOD']
    path = environ['PATH_INFO']
    token = os.environ.get('ISH_YAQIN_BOT_TOKEN')
    if path == '/api/bot' and method == 'POST':
        return bot_bridge(environ, respond, token)
    inbox_paths = ('/api/inbox', '/api/thread', '/api/apply', '/api/language', '/api/thread-employer', '/api/thread-employer-photo')
    if path in inbox_paths:
        try:
            owner = telegram_user(environ.get('HTTP_X_TELEGRAM_INIT_DATA', ''), token)
        except ValueError:
            return respond(401, {'error': 'telegram'})
        return inbox_response(path, method, owner, environ, respond)
    if method == 'GET':
        if path in ASSETS:
            filename, mime = ASSETS[path]
            return respond(200, (ROOT / 'web' / filename).read_bytes(), mime)
        if path == '/api/jobs':
            return respond(200, list_jobs())
        if path in ('/api/employer', '/api/employer-photo'):
            query = parse_qs(environ.get('QUERY_STRING', ''))
            try:
                job_id = positive_id(int(query.get('job', ['0'])[0]))
            except ValueError:
                return respond(400, {'error': 'invalid'})
            if path == '/api/employer':
                company = employer_for_job(job_id)
                if company is not None:
                    return respond(200, company)
            else:
                photo = employer_photo_for_job(job_id)
                if photo is not None:
                    mime, content = photo
                    return respond(200, content, mime)
            return respond(404, {'error': 'unavailable'})
        if path == '/api/districts':
            return respond(200, {key: dict(zip(LANGUAGES, labels)) for key, labels in DISTRICTS.items()})
        if path not in ('/api/my-jobs', '/api/profile', '/api/candidates', '/api/profile-file'):
            return respond(404, {'error': 'missing'})
    elif method != 'POST' or path not in ('/api/jobs', '/api/close', '/api/profile', '/api/profile-details'):
        return respond(404, {'error': 'missing'})

    try:
        owner = telegram_user(environ.get('HTTP_X_TELEGRAM_INIT_DATA', ''),
                              os.environ.get('ISH_YAQIN_BOT_TOKEN'))
    except ValueError:
        return respond(401, {'error': 'telegram'})
    role = profile_role(owner)
    if path == '/api/profile' and method == 'GET':
        return respond(200, {'role': role, 'details': profile_details(owner, role), 'language': get_language(owner)})
    if path not in ('/api/profile', '/api/profile-details', '/api/profile-file') and role != 'employer':
        return respond(403, {'error': 'posterOnly'})
    if method == 'GET':
        if path in ('/api/candidates', '/api/profile-file'):
            query = parse_qs(environ.get('QUERY_STRING', ''))
            if path == '/api/candidates':
                return respond(200, candidates(query.get('q', [''])[0][:160].strip().casefold()))
            kind = query.get('kind', [''])[0]
            candidate = query.get('candidate', [''])[0]
            if kind not in UPLOADS or (candidate and (not candidate.isdecimal() or len(candidate) > 18)):
                return respond(400, {'error': 'invalid'})
            if candidate and role != 'employer':
                return respond(403, {'error': 'posterOnly'})
            allowed_files = ROLE_FILES['employee'] if candidate else ROLE_FILES.get(role, ())
            if kind not in allowed_files:
                return respond(404, {'error': 'missing'})
            uploaded = profile_file(owner, kind, int(candidate) if candidate else None)
            if uploaded is None:
                return respond(404, {'error': 'missing'})
            mime, content = uploaded
            headers = [('Content-Disposition', 'attachment; filename="cv.pdf"')] if kind == 'cv' else []
            return respond(200, content, mime, headers)
        return respond(200, list_jobs(owner))

    try:
        length = int(environ.get('CONTENT_LENGTH') or '0')
        limit = {'/api/profile-details': 4 * 1024 * 1024, '/api/jobs': 24576}.get(path, 8192)
        if not 0 < length <= limit:
            raise ValueError('Invalid payload size')
        payload = json.loads(environ['wsgi.input'].read(length))
        if path == '/api/profile':
            role = payload.get('role') if isinstance(payload, dict) else None
            save_profile_role(owner, role)
            return respond(200, {'role': role, 'details': profile_details(owner, role)})
        if path == '/api/profile-details':
            save_profile_details(owner, role, payload)
            return respond(200, profile_details(owner, role))
        if path == '/api/jobs':
            post_job(owner, payload)
            return respond(201, {'ok': True})
        job_id = payload.get('id') if isinstance(payload, dict) else None
        if type(job_id) is not int or not 0 < job_id < 2**63:
            raise ValueError('Invalid listing ID')
        if not close_job(owner, job_id):
            return respond(404, {'error': 'missing'})
    except ValueError:
        return respond(400, {'error': 'invalid'})
    return respond(200, {'ok': True})


class LocalServer(ThreadingMixIn, WSGIServer):
    daemon_threads = True


if __name__ == '__main__':
    host = os.environ.get('ISH_YAQIN_HOST', '127.0.0.1')
    port = int(os.environ.get('PORT', '8000'))
    print(f'Ish Top Mini App listening on {host}:{port}', flush=True)
    with make_server(host, port, application, server_class=LocalServer) as server:
        server.serve_forever()
