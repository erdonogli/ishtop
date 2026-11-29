import hmac
import json
import os
import time
from http import HTTPStatus
from socketserver import ThreadingMixIn
from urllib.parse import parse_qs, parse_qsl
from wsgiref.simple_server import WSGIServer, make_server

from districts import DISTRICTS, LANGUAGES
from job_store import (ROLE_FILES, ROOT, UPLOADS, candidates, close_job, list_jobs, post_job, profile_details,
                       profile_file, profile_role, save_profile_details, save_profile_role)


ASSETS = {'/': ('index.html', 'text/html'), '/app.js': ('app.js', 'text/javascript'),
          '/style.css': ('style.css', 'text/css')}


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
    if method == 'GET':
        if path in ASSETS:
            filename, mime = ASSETS[path]
            return respond(200, (ROOT / 'web' / filename).read_bytes(), mime)
        if path == '/api/jobs':
            return respond(200, list_jobs())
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
        return respond(200, {'role': role, 'details': profile_details(owner, role)})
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
        limit = 4 * 1024 * 1024 if path == '/api/profile-details' else 8192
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
    print(f'Ish Yaqin Mini App listening on {host}:{port}', flush=True)
    with make_server(host, port, application, server_class=LocalServer) as server:
        server.serve_forever()
