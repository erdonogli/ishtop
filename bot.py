import json
import os
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from urllib.request import urlopen

from districts import DISTRICTS, DISTRICT_ALIASES, district_id, district_key, district_name
from job_store import SHIFTS, list_jobs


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


def replies(message, language='uz'):
    intro, empty, apply, unit, day, evening, night, invalid, limit = COPY[language]
    shift_labels = dict(zip(SHIFTS, (day, evening, night)))
    command, *arguments = message.split(maxsplit=1)
    command = command.split('@', 1)[0]
    if command == '/districts':
        return ['\n'.join(district_name(district, language) for district in DISTRICTS)]
    if command != '/ish':
        return [f'Ish Yaqin\n{intro}\n\n{EXAMPLE}\n/ish Chilonzor\n/ish\n/districts\n\nkunduz / kechki / tungi']
    try:
        matches = search(arguments[0] if arguments else '', list_jobs())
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


def miniapp_url(url, settings=False):
    parts = urlsplit(url)
    base_query = [(key, value) for key, value in parse_qsl(parts.query, keep_blank_values=True)
                  if key not in ('role', 'view')]
    if settings:
        base_query.append(('view', 'settings'))
    return urlunsplit(parts._replace(query=urlencode(base_query)))


def miniapp_button(url, text, settings=False):
    return {'text': text, 'web_app': {'url': miniapp_url(url, settings)}}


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
    open_app, settings, unavailable = ONBOARDING[language]

    if callback:
        telegram(token, 'answerCallbackQuery', callback_query_id=callback['id'])
        if callback.get('data') not in ('employee', 'employer'):
            return
        command = '/settings'
    else:
        content = message.get('text', '').strip()
        if not content:
            return
        command = content.split(maxsplit=1)[0].split('@', 1)[0]

    if command in ('/start', '/settings'):
        if not app_url:
            telegram(token, 'sendMessage', chat_id=chat['id'], text=unavailable)
            return
        buttons = [[miniapp_button(app_url, settings, settings=True)]]
        if command == '/start':
            buttons.insert(0, [miniapp_button(app_url, open_app)])
        telegram(token, 'sendMessage', chat_id=chat['id'], text='Ish Yaqin',
                 reply_markup=json.dumps({'inline_keyboard': buttons}))
        return
    for reply in replies(content, language):
        telegram(token, 'sendMessage', chat_id=chat['id'], text=reply)


def main():
    token = os.environ.get('ISH_YAQIN_BOT_TOKEN')
    if not token:
        raise SystemExit('Set ISH_YAQIN_BOT_TOKEN before starting the bot.')
    app_url = os.environ.get('ISH_YAQIN_APP_URL', '')
    if app_url and (urlsplit(app_url).scheme != 'https' or not urlsplit(app_url).hostname):
        raise SystemExit('ISH_YAQIN_APP_URL must be a public HTTPS URL.')
    if app_url:
        menu_button = dict(miniapp_button(app_url, 'Open'), type='web_app')
        telegram(token, 'setChatMenuButton', menu_button=json.dumps(menu_button))
    offset = 0
    while True:
        updates = telegram(token, 'getUpdates', offset=offset, timeout=25,
                           allowed_updates='["message", "callback_query"]')
        for update in updates:
            handle_update(token, app_url, update)
            offset = update['update_id'] + 1


if __name__ == '__main__':
    main()
