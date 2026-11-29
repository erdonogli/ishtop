import hmac
import json
import sqlite3
from contextlib import contextmanager

from districts import LANGUAGES
from job_store import company_profile, database


@contextmanager
def inbox_database():
    with database() as connection:
        connection.execute('''CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY, job INTEGER NOT NULL, applicant INTEGER NOT NULL,
            employer INTEGER NOT NULL, title TEXT NOT NULL, company TEXT NOT NULL,
            applicant_name TEXT NOT NULL, UNIQUE(job, applicant)
        )''')
        connection.execute('''CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT, application INTEGER NOT NULL, sender INTEGER NOT NULL,
            recipient INTEGER NOT NULL, body TEXT NOT NULL, seen INTEGER NOT NULL DEFAULT 0,
            sent_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )''')
        connection.execute('CREATE INDEX IF NOT EXISTS messages_by_thread ON messages(application, id)')
        connection.execute('''CREATE TABLE IF NOT EXISTS telegram_notifications (
            id INTEGER PRIMARY KEY AUTOINCREMENT, owner INTEGER NOT NULL, application INTEGER NOT NULL,
            title TEXT NOT NULL, event TEXT NOT NULL
        )''')
        connection.execute('''CREATE TABLE IF NOT EXISTS language_preferences (
            owner INTEGER PRIMARY KEY, language TEXT NOT NULL
        )''')
        yield connection


def bot_bridge_key(token):
    return hmac.digest(token.encode(), b'ish-yaqin-bot-bridge-v1', 'sha256').hex()


def get_language(owner):
    with inbox_database() as connection:
        row = connection.execute('SELECT language FROM language_preferences WHERE owner = ?', (owner,)).fetchone()
    return row[0] if row else None


def set_language(owner, language):
    if language not in LANGUAGES:
        raise ValueError('Invalid language')
    with inbox_database() as connection:
        connection.execute('''INSERT INTO language_preferences (owner, language) VALUES (?, ?)
            ON CONFLICT(owner) DO UPDATE SET language = excluded.language''', (owner, language))


def text_message(value, optional=False):
    if not isinstance(value, str) or len(value.strip()) > 1500 or (not optional and not value.strip()):
        raise ValueError('Invalid message')
    return value.strip()


def insert_message(connection, application, sender, recipient, body, title, event):
    connection.execute('INSERT INTO messages (application, sender, recipient, body) VALUES (?, ?, ?, ?)',
                       (application, sender, recipient, body))
    connection.execute('INSERT INTO telegram_notifications (owner, application, title, event) VALUES (?, ?, ?, ?)',
                       (recipient, application, title, event))


def apply_for_job(owner, job_id, message):
    message = text_message(message, optional=True)
    with inbox_database() as connection:
        connection.execute('BEGIN IMMEDIATE')
        role = connection.execute('SELECT role FROM profiles WHERE owner = ?', (owner,)).fetchone()
        listing = connection.execute('SELECT owner, listing FROM jobs WHERE id = ?', (job_id,)).fetchone()
        if not role or role[0] != 'employee' or not listing or listing[0] == owner:
            raise LookupError('Job unavailable')
        existing = connection.execute('SELECT id FROM applications WHERE job = ? AND applicant = ?',
                                      (job_id, owner)).fetchone()
        if existing:
            return existing[0]
        employer, raw = listing
        job = json.loads(raw)
        profile = connection.execute('SELECT details FROM profile_details WHERE owner = ?', (owner,)).fetchone()
        name = json.loads(profile[0]).get('name', '') if profile else ''
        cursor = connection.execute('''INSERT INTO applications (job, applicant, employer, title, company, applicant_name)
            VALUES (?, ?, ?, ?, ?, ?)''', (job_id, owner, employer, job['title'], job['employer'], name))
        insert_message(connection, cursor.lastrowid, owner, employer, message, job['title'], 'application')
        return cursor.lastrowid


def conversations(owner):
    with inbox_database() as connection:
        connection.row_factory = sqlite3.Row
        rows = connection.execute('''SELECT a.id, a.title,
            CASE WHEN a.applicant = ? THEN a.company ELSE a.applicant_name END AS contact,
            a.applicant = ? AS can_view_employer,
            (SELECT COUNT(*) FROM messages m WHERE m.application = a.id AND m.recipient = ? AND m.seen = 0) AS unread,
            (SELECT body FROM messages m WHERE m.application = a.id ORDER BY m.id DESC LIMIT 1) AS preview
            FROM applications a WHERE a.applicant = ? OR a.employer = ?
            ORDER BY (SELECT MAX(m.id) FROM messages m WHERE m.application = a.id) DESC''', (owner,) * 5)
        return [dict(row) for row in rows]


def conversation_employer(owner, thread, photo=False):
    with inbox_database() as connection:
        if photo:
            return connection.execute('''SELECT f.mime, f.content FROM applications a JOIN profile_files f
                ON f.owner = a.employer AND f.kind = 'logo' WHERE a.id = ? AND a.applicant = ?''',
                                      (thread, owner)).fetchone()
        row = connection.execute('''SELECT a.company, d.details, EXISTS(
            SELECT 1 FROM profile_files f WHERE f.owner = a.employer AND f.kind = 'logo'
            ) FROM applications a LEFT JOIN profile_details d ON d.owner = a.employer
            WHERE a.id = ? AND a.applicant = ?''', (thread, owner)).fetchone()
    return company_profile(row[1], row[2], row[0]) if row else None


def participant(connection, owner, thread):
    row = connection.execute('''SELECT applicant, employer, title FROM applications
        WHERE id = ? AND (applicant = ? OR employer = ?)''', (thread, owner, owner)).fetchone()
    if not row:
        raise LookupError('Conversation unavailable')
    return row


def read_thread(owner, thread):
    with inbox_database() as connection:
        participant(connection, owner, thread)
        rows = connection.execute('''SELECT id, sender, body FROM messages
            WHERE application = ? ORDER BY id DESC LIMIT 100''', (thread,)).fetchall()
        if rows:
            connection.execute('''UPDATE messages SET seen = 1 WHERE application = ? AND recipient = ?
                AND seen = 0 AND id <= ?''', (thread, owner, rows[0][0]))
    return [{'id': key, 'mine': sender == owner, 'body': body} for key, sender, body in reversed(rows)]


def send_message(owner, thread, message):
    body = text_message(message)
    with inbox_database() as connection:
        applicant, employer, title = participant(connection, owner, thread)
        insert_message(connection, thread, owner, employer if owner == applicant else applicant, body, title, 'message')


def pending_notifications():
    with inbox_database() as connection:
        rows = connection.execute('''SELECT n.id, n.owner, n.application, n.title, n.event,
            COALESCE(p.language, 'uz') FROM telegram_notifications n LEFT JOIN language_preferences p ON p.owner = n.owner
            ORDER BY n.id LIMIT 20''').fetchall()
    return [dict(zip(('id', 'owner', 'thread', 'title', 'event', 'language'), row)) for row in rows]


def acknowledge_notice(notice):
    with inbox_database() as connection:
        connection.execute('DELETE FROM telegram_notifications WHERE id = ?', (notice,))
