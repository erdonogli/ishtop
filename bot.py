import json
import os
import time
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from conversations import bot_bridge_key, get_language, set_language
from districts import DISTRICTS, DISTRICT_ALIASES, district_id, district_key, district_name
from job_store import SHIFTS, list_jobs, profile_role, save_profile_role


LANGUAGES = {'uz': 'O‘zbekcha', 'ru': 'Русский', 'en': 'English'}
COPY = {
    'uz': ('Toshkent shahrida tuman, maosh va smena bo‘yicha ish qidiring.', 'Mos e’lon topilmadi.',
           'Ariza', 'so‘m/oy', 'Kunduzgi', 'Kechki', 'Tungi', 'Qidiruv formatini tekshiring.',
           '{total} ta e’londan 5 tasi ko‘rsatildi. Qidiruvni aniqlashtiring.'),
    'ru': ('Ищите работу в Ташкенте по району, зарплате и смене.', 'Подходящих вакансий нет.',
           'Отклик', 'сум/мес.', 'Дневная', 'Вечерняя', 'Ночная', 'Проверьте формат поиска.',
           'Показано 5 из {total}. Уточните поиск.'),
    'en': ('Find jobs in Tashkent city by district, pay, and shift.', 'No matching jobs found.',
           'Apply', 'UZS/month', 'Day', 'Evening', 'Night', 'Check the search format.',
           'Showing 5 of {total}. Refine your search.'),
}
EXAMPLE = '/ish Chilonzor | 3000000 | kechki'
ONBOARDING = {
    'uz': ('Ilovani ochish', 'Profil sozlamalari', 'Ilova hozircha ulanmagan. Ish izlash uchun /ish buyrug‘idan foydalaning.'),
    'ru': ('Открыть приложение', 'Настройки профиля', 'Приложение пока не подключено. Для поиска вакансий используйте /ish.'),
    'en': ('Open Mini App', 'Profile settings', 'The Mini App is not connected yet. Use /ish to browse jobs.'),
}
CHAT_COPY = {
    'uz': ('Tilni tanlang', 'Saqlangan sozlamalar', 'Ish izlovchi', 'Ish beruvchi', 'Xabarlar', 'Yangi ariza', 'Yangi xabar', 'Vaqtincha ulanish xatosi. Qayta urinib ko‘ring.'),
    'ru': ('Выберите язык', 'Настройки сохранены', 'Соискатель', 'Работодатель', 'Сообщения', 'Новый отклик', 'Новое сообщение', 'Временная ошибка соединения. Попробуйте ещё раз.'),
    'en': ('Choose a language', 'Settings saved', 'Job seeker', 'Job poster', 'Inbox', 'New application', 'New message', 'Temporary connection error. Please try again.'),
}


def search(query, jobs):
    fields = [field.strip().casefold() for field in query.split('|')]
    if len(fields) > 3:
        raise ValueError('Format: /ish tuman | eng kam maosh | smena')
    district, salary, shift = (fields + ['', ''])[:3]
    if salary and (not salary.isdecimal() or len(salary) > 12):
        raise ValueError('Maoshni raqam bilan kiriting, masalan: 3000000')
    if shift and shift not in SHIFTS:
        raise ValueError('Smenani tanlang: kunduz, kechki yoki tungi.')
    minimum = int(salary or 0)
    district_filter = district_key(district)
    exact_district = district_id(district)
    matching_districts = {exact_district} if exact_district else {
        canonical for alias, canonical in DISTRICT_ALIASES.items()
        if district_filter and district_filter in alias
    }
    return [
        job for job in jobs
        if (not district or district_id(job['district']) in matching_districts)
        and job['salary'] >= minimum
        and (not shift or job['shift'] == shift)
    ]


def replies(message, language='uz', jobs=None):
    intro, empty, apply, unit, day, evening, night, invalid, limit = COPY[language]
    shift_labels = dict(zip(SHIFTS, (day, evening, night)))
    command, *arguments = message.split(maxsplit=1)
    command = command.split('@', 1)[0]
    if command == '/districts':
        return ['\n'.join(district_name(district, language) for district in DISTRICTS)]
    if command != '/ish':
        return [f'Ish Yaqin\n{intro}\n\n{EXAMPLE}\n/ish Chilonzor\n/ish\n/districts\n/language\n/settings\n/inbox\n\nkunduz / kechki / tungi']
    try:
        matches = search(arguments[0] if arguments else '', list_jobs() if jobs is None else jobs)
    except ValueError:
        return [f'{invalid}\n{EXAMPLE}']
    if not matches:
        return [empty]
    messages = [
        f"{job['title']} — {job['employer']}\n"
        f"📍 {district_name(job['district'], language)}\n"
        f"💰 {job['salary']:,} {unit}\n"
        f"🕒 {shift_labels[job['shift']]} · {job['hours']}\n"
        f"{apply}: {job['contact']}"
        for job in matches[:5]
    ]
    if len(matches) > 5:
        messages.append(limit.format(total=len(matches)))
    return messages


def telegram(token, method, **parameters):
    with urlopen(
        f'https://api.telegram.org/bot{token}/{method}',
        data=urlencode(parameters).encode(),
        timeout=40,
    ) as response:
        return json.load(response)['result']


def miniapp_url(url, view=None, thread=None):
    parts = urlsplit(url)
    base_query = [(key, value) for key, value in parse_qsl(parts.query, keep_blank_values=True)
                  if key not in ('role', 'view', 'thread')]
    if view:
        base_query.append(('view', view))
    if thread is not None:
        base_query.append(('thread', thread))
    return urlunsplit(parts._replace(query=urlencode(base_query)))


def miniapp_button(url, text, view=None, thread=None):
    return {'text': text, 'web_app': {'url': miniapp_url(url, view, thread)}}


def hosted_api(app_url, path, token=None, payload=None):
    parts = urlsplit(app_url)
    url = urlunsplit(parts._replace(path=path, query='', fragment=''))
    request = Request(url)
    if payload is not None:
        request.data = json.dumps(payload).encode()
        request.add_header('Content-Type', 'application/json')
        request.add_unredirected_header('X-Ish-Yaqin-Bot-Key', bot_bridge_key(token))
    with urlopen(request, timeout=8) as response:
        return json.load(response)


def chat_settings(token, app_url, owner, action='settings', **values):
    if app_url:
        return hosted_api(app_url, '/api/bot', token, dict(action=action, owner=owner, **values))
    if action == 'role':
        save_profile_role(owner, values['role'])
    elif action == 'language':
        set_language(owner, values['language'])
    return {'language': get_language(owner), 'role': profile_role(owner)}


def handle_update(token, app_url, update):
    callback = update.get('callback_query')
    message = callback.get('message', {}) if callback else update.get('message', {})
    chat = message.get('chat', {})
    if chat.get('type') != 'private':
        return
    sender = callback['from'] if callback else message.get('from', {})
    language = sender.get('language_code', 'uz').split('-')[0]
    if language not in LANGUAGES:
        language = 'uz'
    action, values = 'settings', {}
    owner = chat['id']
    if callback:
        telegram(token, 'answerCallbackQuery', callback_query_id=callback['id'])
        data = callback.get('data', '')
        if data in ('role:employee', 'role:employer'):
            action, values = 'role', {'role': data.split(':')[1]}
        elif data.startswith('lang:') and data[5:] in LANGUAGES:
            action, values = 'language', {'language': data[5:]}
        elif data not in ('employee', 'employer'):
            return
        command = '/settings'
    else:
        content = message.get('text', '').strip()
        if not content:
            return
        command = content.split(maxsplit=1)[0].split('@', 1)[0]

    try:
        preference = chat_settings(token, app_url, owner, action, **values)
    except (URLError, TimeoutError, ValueError):
        if action != 'settings':
            telegram(token, 'sendMessage', chat_id=owner, text=CHAT_COPY[language][-1])
            return
        preference = {}
    language = preference.get('language') or language
    open_app, settings, unavailable = ONBOARDING[language]
    choose, saved, seeker, poster, inbox, _, _, temporary = CHAT_COPY[language]

    if command in ('/start', '/settings', '/language', '/inbox'):
        language_buttons = [{'text': label, 'callback_data': f'lang:{code}'} for code, label in LANGUAGES.items()]
        if command == '/language':
            buttons, title = [language_buttons], choose
        elif command == '/settings':
            roles = [{'text': ('✓ ' if preference.get('role') == role else '') + label,
                      'callback_data': f'role:{role}'} for role, label in (('employee', seeker), ('employer', poster))]
            buttons, title = [roles, language_buttons], saved if action != 'settings' else settings
            if app_url:
                buttons.append([miniapp_button(app_url, settings, 'settings')])
        elif not app_url:
            telegram(token, 'sendMessage', chat_id=owner, text=unavailable)
            return
        elif command == '/inbox':
            buttons, title = [[miniapp_button(app_url, inbox, 'inbox')]], inbox
        else:
            buttons, title = [[miniapp_button(app_url, open_app)],
                              [miniapp_button(app_url, inbox, 'inbox'), miniapp_button(app_url, settings, 'settings')]], 'Ish Yaqin\n/language · /settings · /inbox'
        telegram(token, 'sendMessage', chat_id=owner, text=title, reply_markup=json.dumps({'inline_keyboard': buttons}))
        return
    try:
        jobs = hosted_api(app_url, '/api/jobs') if app_url and command == '/ish' else None
    except (URLError, TimeoutError, ValueError):
        telegram(token, 'sendMessage', chat_id=owner, text=temporary)
        return
    for reply in replies(content, language, jobs):
        telegram(token, 'sendMessage', chat_id=owner, text=reply)


def deliver_notifications(token, app_url):
    for notice in hosted_api(app_url, '/api/bot', token, {'action': 'notifications'}):
        _, _, _, _, inbox, application, message, _ = CHAT_COPY[notice['language']]
        label = application if notice['event'] == 'application' else message
        button = miniapp_button(app_url, inbox, 'inbox', notice['thread'])
        try:
            telegram(token, 'sendMessage', chat_id=notice['owner'], text=f"{label}\n{notice['title']}",
                     reply_markup=json.dumps({'inline_keyboard': [[button]]}))
        except HTTPError as error:
            if error.code not in (400, 403):
                raise
        hosted_api(app_url, '/api/bot', token, {'action': 'ack', 'notice': notice['id']})


def main():
    token = os.environ.get('ISH_YAQIN_BOT_TOKEN')
    if not token:
        raise SystemExit('Set ISH_YAQIN_BOT_TOKEN before starting the bot.')
    app_url = os.environ.get('ISH_YAQIN_APP_URL', '')
    if app_url and (urlsplit(app_url).scheme != 'https' or not urlsplit(app_url).hostname):
        raise SystemExit('ISH_YAQIN_APP_URL must be a public HTTPS URL.')
    if app_url:
        menu_button = dict(miniapp_button(app_url, 'Open'), type='web_app')
        try:
            telegram(token, 'setChatMenuButton', menu_button=json.dumps(menu_button))
        except (URLError, TimeoutError):
            print('Could not register the Telegram menu button. Check Telegram connectivity.', flush=True)
    commands = [{'command': command, 'description': label} for command, label in (
        ('start', 'Open Ish Yaqin'), ('ish', 'Search jobs'), ('language', 'Choose a language'),
        ('settings', 'Change profile settings'), ('inbox', 'Open messages'))]
    try:
        telegram(token, 'setMyCommands', commands=json.dumps(commands))
    except (URLError, TimeoutError):
        print('Could not register bot commands. Check Telegram connectivity.', flush=True)
    offset = 0
    while True:
        if app_url:
            try:
                deliver_notifications(token, app_url)
            except (URLError, TimeoutError, ValueError):
                print('Could not deliver pending notifications. Will retry.', flush=True)
        try:
            updates = telegram(token, 'getUpdates', offset=offset, timeout=8 if app_url else 25,
                               allowed_updates='["message", "callback_query"]')
            for update in updates:
                handle_update(token, app_url, update)
                offset = update['update_id'] + 1
        except (URLError, TimeoutError):
            print('Telegram connection failed. Retrying in 10 seconds.', flush=True)
            time.sleep(10)


if __name__ == '__main__':
    main()
