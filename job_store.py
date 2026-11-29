import json
import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path

from districts import district_id

ROOT = Path(__file__).resolve().parent
SHIFTS = ('kunduz', 'kechki', 'tungi')
ROLES = ('employee', 'employer')
TEXT_FIELDS = {'title': 100, 'employer': 100, 'district': 100, 'hours': 80, 'contact': 250}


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


def list_jobs(owner=None):
    with database() as connection:
        if owner is None:
            rows = connection.execute('SELECT id, listing FROM jobs ORDER BY id DESC').fetchall()
        else:
            rows = connection.execute(
                'SELECT id, listing FROM jobs WHERE owner = ? ORDER BY id DESC', (owner,)
            ).fetchall()
    jobs = [dict(json.loads(listing), id=job_id) for job_id, listing in rows]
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
    with database() as connection:
        connection.execute('INSERT INTO jobs (owner, listing) VALUES (?, ?)',
                           (owner, json.dumps(listing, ensure_ascii=False)))


def close_job(owner, job_id):
    with database() as connection:
        return connection.execute('DELETE FROM jobs WHERE owner = ? AND id = ?',
                                  (owner, job_id)).rowcount == 1
