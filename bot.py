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
    'uz': ('Rolingizni tanlang.', 'Ish izlovchi', 'Ish beruvchi', 'Ilova tilini tanlang.',
           'Ish izlash uchun /ish buyrug‘idan foydalaning.', 'Ish e’lonini joylash ilovasi hozircha ulanmagan.'),
    'ru': ('Выберите свою роль.', 'Соискатель', 'Работодатель', 'Выберите язык приложения.',
           'Для поиска вакансий используйте /ish.', 'Приложение для публикации вакансий пока не подключено.'),
    'en': ('Choose your role.', 'Employee / Job seeker', 'Employer', 'Choose the app language.',
           'Use /ish to browse jobs.', 'The vacancy posting app is not connected yet.'),
}
ROLES = ('employee', 'employer')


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


def miniapp_keyboard(url, role):
    parts = urlsplit(url)
    base_query = [(key, value) for key, value in parse_qsl(parts.query, keep_blank_values=True)
                  if key not in ('lang', 'role')]
    buttons = []
    for code, label in LANGUAGES.items():
        query = urlencode([*base_query, ('lang', code), ('role', role)])
        buttons.append({'text': label, 'web_app': {'url': urlunsplit(parts._replace(query=query))}})
    return json.dumps({'inline_keyboard': [buttons]})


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
    choose, employee, employer, choose_language, browse, unavailable = ONBOARDING[language]

    if callback:
        telegram(token, 'answerCallbackQuery', callback_query_id=callback['id'])
        action = callback.get('data', '')
        if action not in ROLES:
            return
        if app_url:
            telegram(token, 'sendMessage', chat_id=chat['id'], text=choose_language,
                     reply_markup=miniapp_keyboard(app_url, action))
        else:
            telegram(token, 'sendMessage', chat_id=chat['id'],
                     text=browse if action == 'employee' else unavailable)
        return

    content = message.get('text', '').strip()
    if not content:
        return
    command = content.split(maxsplit=1)[0].split('@', 1)[0]
    if command == '/start':
        buttons = [{'text': label, 'callback_data': role}
                   for role, label in zip(ROLES, (employee, employer))]
        telegram(token, 'sendMessage', chat_id=chat['id'], text=f'Ish Yaqin\n{choose}',
                 reply_markup=json.dumps({'inline_keyboard': [[button] for button in buttons]}))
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
    offset = 0
    while True:
        updates = telegram(token, 'getUpdates', offset=offset, timeout=25,
                           allowed_updates='["message", "callback_query"]')
        for update in updates:
            handle_update(token, app_url, update)
            offset = update['update_id'] + 1


if __name__ == '__main__':
    main()
