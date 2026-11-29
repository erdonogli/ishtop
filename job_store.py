import base64
import json
import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path

from districts import district_id

ROOT = Path(__file__).resolve().parent
SHIFTS = ('kunduz', 'kechki', 'tungi')
ROLES = ('employee', 'employer')
TEXT_FIELDS = {'title': 100, 'employer': 120, 'district': 100, 'hours': 80, 'contact': 250}
PROFILE_FIELDS = {'name': 100, 'bio': 1000, 'district': 100, 'experience': 2000,
                  'looking_for': 160}
COMPANY_FIELDS = {'company': 120, 'industry': 100, 'company_about': 2000, 'company_address': 250,
                  'company_website': 250, 'company_contact': 150}
IMAGE_UPLOAD = (512 * 1024, {'image/jpeg': b'\xff\xd8\xff', 'image/png': b'\x89PNG\r\n\x1a\n'})
UPLOADS = {'photo': IMAGE_UPLOAD, 'logo': IMAGE_UPLOAD,
           'cv': (2 * 1024 * 1024, {'application/pdf': b'%PDF-'})}
ROLE_FILES = {'employee': ('photo', 'cv'), 'employer': ('logo',)}
MAX_EXPERIENCE = 5
MAX_SKILLS = 7


def experience_entries(value):
    if not isinstance(value, list) or len(value) > MAX_EXPERIENCE:
        raise ValueError('Invalid experience list')
    entries = []
    for entry in value:
        if not isinstance(entry, dict):
            raise ValueError('Invalid experience entry')
        fields = {}
        for key, limit in (('title', 100), ('years', 50), ('description', 1000)):
            text = entry.get(key)
            if not isinstance(text, str) or not 0 < len(text.strip()) <= limit:
                raise ValueError('Invalid experience entry')
            fields[key] = text.strip()
        entries.append(fields)
    return entries


def skill_entries(value):
    if not isinstance(value, list) or len(value) > MAX_SKILLS:
        raise ValueError('Invalid skills list')
    skills = []
    seen = set()
    for skill in value:
        if not isinstance(skill, str) or not 0 < len(skill.strip()) <= 60:
            raise ValueError('Invalid skill')
        skill = skill.strip()
        if skill.casefold() in seen:
            raise ValueError('Duplicate skill')
        seen.add(skill.casefold())
        skills.append(skill)
    return skills


@contextmanager
def database():
    connection = sqlite3.connect(os.environ.get('ISH_YAQIN_DB', ROOT / 'ish_yaqin.sqlite3'))
    try:
        with connection:
            connection.execute('''CREATE TABLE IF NOT EXISTS jobs (
                id INTEGER PRIMARY KEY AUTOINCREMENT, owner INTEGER NOT NULL, listing TEXT NOT NULL
            )''')
            connection.execute('''CREATE TABLE IF NOT EXISTS profiles (
                owner INTEGER PRIMARY KEY, role TEXT NOT NULL
            )''')
            connection.execute('''CREATE TABLE IF NOT EXISTS profile_details (
                id INTEGER PRIMARY KEY, owner INTEGER NOT NULL UNIQUE,
                details TEXT NOT NULL, visible INTEGER NOT NULL DEFAULT 0
            )''')
            connection.execute('''CREATE TABLE IF NOT EXISTS profile_files (
                owner INTEGER NOT NULL, kind TEXT NOT NULL, mime TEXT NOT NULL,
                content BLOB NOT NULL, PRIMARY KEY (owner, kind)
            )''')
            yield connection
    finally:
        connection.close()


def profile_role(owner):
    with database() as connection:
        row = connection.execute('SELECT role FROM profiles WHERE owner = ?', (owner,)).fetchone()
    return row[0] if row else None


def save_profile_role(owner, role):
    if role not in ROLES:
        raise ValueError('Invalid role')
    with database() as connection:
        connection.execute('''INSERT INTO profiles (owner, role) VALUES (?, ?)
            ON CONFLICT(owner) DO UPDATE SET role = excluded.role''', (owner, role))


def profile_details(owner, role):
    if role not in ROLES:
        return {'files': []}
    with database() as connection:
        row = connection.execute('SELECT details, visible FROM profile_details WHERE owner = ?', (owner,)).fetchone()
        files = connection.execute('SELECT kind FROM profile_files WHERE owner = ?', (owner,)).fetchall()
    stored = json.loads(row[0]) if row else {}
    fields = COMPANY_FIELDS if role == 'employer' else PROFILE_FIELDS
    details = {key: stored[key] for key in fields if key in stored}
    if role == 'employee' and row:
        details['visible'] = bool(row[1])
        details['work_history'] = stored.get('work_history', [])
        details['skills'] = stored.get('skills', [])
    return dict(details, files=[kind for kind, in files if kind in ROLE_FILES[role]])


def save_profile_details(owner, role, payload):
    if not isinstance(payload, dict) or role not in ROLES:
        raise ValueError('Invalid profile')
    fields = COMPANY_FIELDS if role == 'employer' else PROFILE_FIELDS
    details = {}
    for key, limit in fields.items():
        if key == 'experience' and key not in payload:
            continue
        value = payload.get(key, '')
        if not isinstance(value, str) or len(value.strip()) > limit:
            raise ValueError(key)
        details[key] = value.strip()
    uploads = {}
    if role == 'employee':
        if 'work_history' in payload:
            details['work_history'] = experience_entries(payload['work_history'])
        if 'skills' in payload:
            details['skills'] = skill_entries(payload['skills'])
        if details['district'] and details['district'] != 'outside' and not district_id(details['district']):
            raise ValueError('Invalid district')
        visible = payload.get('visible')
        if type(visible) is not bool or (visible and (not details['name'] or not details['looking_for'])):
            raise ValueError('A shared profile needs a name and target role')
    for kind in ROLE_FILES[role]:
        if kind not in payload:
            continue
        upload = payload[kind]
        if upload is None:
            uploads[kind] = None
            continue
        if not isinstance(upload, dict) or not isinstance(upload.get('mime'), str) or not isinstance(upload.get('data'), str):
            raise ValueError('Invalid upload')
        limit, signatures = UPLOADS[kind]
        mime = upload['mime']
        content = base64.b64decode(upload['data'], validate=True)
        if mime not in signatures or len(content) > limit or not content.startswith(signatures[mime]):
            raise ValueError('Unsupported file')
        uploads[kind] = (mime, content)
    with database() as connection:
        connection.execute('BEGIN IMMEDIATE')
        current = connection.execute('SELECT role FROM profiles WHERE owner = ?', (owner,)).fetchone()
        if not current or current[0] != role:
            raise ValueError('Profile role changed')
        row = connection.execute('SELECT details, visible FROM profile_details WHERE owner = ?', (owner,)).fetchone()
        previous = json.loads(row[0]) if row else {}
        previous.update(details)
        share = visible if role == 'employee' else bool(row and row[1])
        connection.execute('''INSERT INTO profile_details (owner, details, visible) VALUES (?, ?, ?)
            ON CONFLICT(owner) DO UPDATE SET details = excluded.details, visible = excluded.visible''',
                           (owner, json.dumps(previous, ensure_ascii=False), share))
        for kind, upload in uploads.items():
            if upload is None:
                connection.execute('DELETE FROM profile_files WHERE owner = ? AND kind = ?', (owner, kind))
            else:
                connection.execute('''INSERT INTO profile_files (owner, kind, mime, content) VALUES (?, ?, ?, ?)
                    ON CONFLICT(owner, kind) DO UPDATE SET mime = excluded.mime, content = excluded.content''',
                                   (owner, kind, *upload))


def candidates(query):
    with database() as connection:
        rows = connection.execute('''SELECT d.id, d.details,
            EXISTS(SELECT 1 FROM profile_files f WHERE f.owner = d.owner AND f.kind = 'photo'),
            EXISTS(SELECT 1 FROM profile_files f WHERE f.owner = d.owner AND f.kind = 'cv')
            FROM profile_details d JOIN profiles p ON d.owner = p.owner
            WHERE d.visible = 1 AND p.role = 'employee' ORDER BY d.id DESC''')
        results = []
        for profile_id, raw, photo, cv in rows:
            details = json.loads(raw)
            history = details.get('work_history', [])
            skills = details.get('skills', [])
            search_fields = [details.get(key, '') for key in ('name', 'looking_for', 'experience')]
            search_fields.extend(skills)
            for entry in history:
                search_fields.extend(entry.values())
            if query and not any(query in field.casefold() for field in search_fields):
                continue
            results.append(dict(id=profile_id, files=[key for key, exists in (('photo', photo), ('cv', cv)) if exists],
                                work_history=history, skills=skills,
                                **{key: details.get(key, '') for key in PROFILE_FIELDS}))
            if len(results) == 50:
                break
    return results


def profile_file(owner, kind, candidate_id=None):
    with database() as connection:
        if candidate_id is None:
            return connection.execute('SELECT mime, content FROM profile_files WHERE owner = ? AND kind = ?',
                                      (owner, kind)).fetchone()
        return connection.execute('''SELECT f.mime, f.content FROM profile_files f
            JOIN profile_details d ON d.owner = f.owner JOIN profiles p ON p.owner = f.owner
            WHERE d.id = ? AND f.kind = ? AND d.visible = 1 AND p.role = 'employee' ''',
                                  (candidate_id, kind)).fetchone()


def list_jobs(owner=None):
    with database() as connection:
        if owner is None:
            rows = connection.execute('''SELECT j.id, j.listing, EXISTS(
                SELECT 1 FROM profile_files f WHERE f.owner = j.owner AND f.kind = 'logo'
            ) FROM jobs j ORDER BY j.id DESC''').fetchall()
        else:
            rows = connection.execute(
                'SELECT id, listing, 0 FROM jobs WHERE owner = ? ORDER BY id DESC', (owner,)
            ).fetchall()
    jobs = [dict(json.loads(listing), id=job_id, accepts_application=True, employer_photo=bool(photo))
            for job_id, listing, photo in rows]
    if owner is None:
        jobs.extend(json.loads((ROOT / 'jobs.json').read_text(encoding='utf-8-sig')))
    normalized = []
    for job in jobs:
        canonical = district_id(job.get('district'))
        if canonical:
            normalized.append(dict(job, district=canonical))
        elif owner is not None:
            normalized.append(job)
    return normalized


def employer_for_job(job_id):
    with database() as connection:
        row = connection.execute('''SELECT j.listing, d.details, EXISTS(
                SELECT 1 FROM profile_files f WHERE f.owner = j.owner AND f.kind = 'logo'
            ) FROM jobs j LEFT JOIN profile_details d ON d.owner = j.owner WHERE j.id = ?''', (job_id,)).fetchone()
    if row is None:
        return None
    listing, details, photo = row
    return company_profile(details, photo, json.loads(listing)['employer'])


def company_profile(details, photo, fallback):
    stored = json.loads(details) if details else {}
    company = {key: stored[key] for key in COMPANY_FIELDS if stored.get(key)}
    company.setdefault('company', fallback)
    return dict(company, employer_photo=bool(photo))


def employer_photo_for_job(job_id):
    with database() as connection:
        return connection.execute('''SELECT f.mime, f.content FROM jobs j JOIN profile_files f
            ON f.owner = j.owner AND f.kind = 'logo' WHERE j.id = ?''', (job_id,)).fetchone()


def post_job(owner, data):
    if not isinstance(data, dict):
        raise ValueError('Invalid listing')
    listing = {}
    for field, limit in TEXT_FIELDS.items():
        value = data.get(field)
        if not isinstance(value, str) or not 0 < len(value.strip()) <= limit:
            raise ValueError(field)
        listing[field] = value.strip()
    canonical = district_id(listing['district'])
    if not canonical:
        raise ValueError('Unknown Tashkent district')
    listing['district'] = canonical
    salary = data.get('salary')
    shift = data.get('shift')
    if type(salary) is not int or not 0 < salary <= 999_999_999_999 or shift not in SHIFTS:
        raise ValueError('Invalid salary or shift')
    listing.update(salary=salary, shift=shift)
    description = data.get('description', '')
    if not isinstance(description, str) or len(description.strip()) > 3000:
        raise ValueError('Invalid job description')
    listing['description'] = description.strip()
    for field, options in (('experience', ('required', 'none')), ('work_time', ('full', 'part'))):
        value = data.get(field)
        if value is not None and value not in options:
            raise ValueError(f'Invalid {field}')
        if value is not None:
            listing[field] = value
    with database() as connection:
        connection.execute('INSERT INTO jobs (owner, listing) VALUES (?, ?)',
                           (owner, json.dumps(listing, ensure_ascii=False)))


def close_job(owner, job_id):
    with database() as connection:
        return connection.execute('DELETE FROM jobs WHERE owner = ? AND id = ?',
                                  (owner, job_id)).rowcount == 1
