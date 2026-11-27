const translations = {
  uz: {
    language: 'Til', choose: 'Davom etish uchun rolni tanlang', employee: 'Ish izlovchi', employer: 'Ish beruvchi',
    browse: 'Toshkent shahridagi ishlar', district: 'Toshkent shahri tumani', allDistricts: 'Barcha tumanlar', selectDistrict: 'Tumanni tanlang', minimum: 'Eng kam maosh (so‘m/oy)', shift: 'Smena',
    any: 'Barcha smenalar', kunduz: 'Kunduzgi', kechki: 'Kechki', tungi: 'Tungi', search: 'Qidirish',
    post: 'Ish e’lonini joylash', title: 'Lavozim', company: 'Ish beruvchi nomi', salary: 'Maosh (so‘m/oy)',
    hours: 'Ish vaqti', contact: 'Ariza uchun ochiq aloqa yoki havola', publish: 'E’lonni joylash',
    mine: 'Mening e’lonlarim', close: 'E’lonni yopish', empty: 'Mos e’lon topilmadi.',
    emptyMine: 'Hozircha e’lonlaringiz yo‘q.', telegram: 'E’lon joylash uchun ilovani Telegram botidan oching.',
    error: 'Xatolik yuz berdi. Qayta urinib ko‘ring.', invalid: 'Maydonlarni tekshiring va qayta urinib ko‘ring.',
    published: 'E’lon joylandi.', closed: 'E’lon yopildi.', loading: 'Yuklanmoqda…', apply: 'Ariza yuborish', unit: 'so‘m/oy',
  },
  ru: {
    language: 'Язык', choose: 'Выберите роль', employee: 'Соискатель', employer: 'Работодатель',
    browse: 'Вакансии в Ташкенте', district: 'Район Ташкента', allDistricts: 'Все районы', selectDistrict: 'Выберите район', minimum: 'Минимальная зарплата (сум/мес.)', shift: 'Смена',
    any: 'Любая смена', kunduz: 'Дневная', kechki: 'Вечерняя', tungi: 'Ночная', search: 'Найти',
    post: 'Разместить вакансию', title: 'Должность', company: 'Название работодателя', salary: 'Зарплата (сум/мес.)',
    hours: 'Рабочие часы', contact: 'Публичный контакт или ссылка для отклика', publish: 'Опубликовать',
    mine: 'Мои вакансии', close: 'Закрыть вакансию', empty: 'Подходящих вакансий нет.',
    emptyMine: 'У вас пока нет вакансий.', telegram: 'Для публикации откройте приложение из бота в Telegram.',
    error: 'Произошла ошибка. Попробуйте ещё раз.', invalid: 'Проверьте поля и попробуйте ещё раз.',
    published: 'Вакансия опубликована.', closed: 'Вакансия закрыта.', loading: 'Загрузка…', apply: 'Откликнуться', unit: 'сум/мес.',
  },
  en: {
    language: 'Language', choose: 'Choose how you’ll use Ish Yaqin', employee: 'Employee / Job seeker', employer: 'Employer',
    browse: 'Find jobs in Tashkent', district: 'Tashkent city district', allDistricts: 'All districts', selectDistrict: 'Select a district', minimum: 'Minimum pay (UZS/month)', shift: 'Shift',
    any: 'Any shift', kunduz: 'Day', kechki: 'Evening', tungi: 'Night', search: 'Find jobs',
    post: 'Post a job', title: 'Job title', company: 'Employer name', salary: 'Pay (UZS/month)',
    hours: 'Working hours', contact: 'Public application contact or link', publish: 'Publish vacancy',
    mine: 'My vacancies', close: 'Close vacancy', empty: 'No matching jobs found.',
    emptyMine: 'You haven’t posted any vacancies yet.', telegram: 'Open the Mini App from the Telegram bot to post jobs.',
    error: 'Something went wrong. Try again.', invalid: 'Check the fields and try again.',
    published: 'Vacancy published.', closed: 'Vacancy closed.', loading: 'Loading…', apply: 'Apply', unit: 'UZS/month',
  },
};

const telegram = window.Telegram?.WebApp;
telegram?.ready();
telegram?.expand();
const params = new URLSearchParams(location.search);
const language = document.querySelector('#language');
const roles = [...document.querySelectorAll('[data-role]')];
const filters = document.querySelector('#filters');
const listing = document.querySelector('#listing');
const results = document.querySelector('#results');
const mine = document.querySelector('#my-jobs');
const status = document.querySelector('#employer-status');
const validLanguage = value => Object.hasOwn(translations, value);
let currentLanguage = [params.get('lang'), localStorage.getItem('language'), telegram?.initDataUnsafe?.user?.language_code, 'uz'].find(validLanguage);
const initialRole = params.get('role');
let role = roles.some(button => button.dataset.role === initialRole) ? initialRole : undefined;
let notice = '';
let searchVersion = 0;
let districts = {};
const t = key => translations[currentLanguage][key];

async function api(path, payload) {
  const headers = {};
  if (path === '/api/my-jobs' || payload) headers['X-Telegram-Init-Data'] = telegram?.initData || '';
  if (payload) headers['Content-Type'] = 'application/json';
  const response = await fetch(path, payload ? {method: 'POST', headers, body: JSON.stringify(payload)} : {headers});
  if (!response.ok) {
    throw new Error(({401: 'telegram', 400: 'invalid'})[response.status] || 'error');
  }
  return response.json();
}

function append(container, tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  container.append(node);
  return node;
}

function cards(container, jobs, owned = false) {
  container.replaceChildren();
  if (!jobs.length) container.textContent = t(owned ? 'emptyMine' : 'empty');
  for (const job of jobs) {
    const card = append(container, 'article', '');
    append(card, 'h3', job.title);
    const district = districts[job.district]?.[currentLanguage] ?? job.district;
    append(card, 'p', `${job.employer} · ${district}`);
    append(card, 'p', `${Number(job.salary).toLocaleString(currentLanguage)} ${t('unit')}`);
    append(card, 'p', `${t(job.shift)} · ${job.hours}`);
    const handle = /^@[a-zA-Z0-9_]{5,32}$/.test(job.contact);
    if (handle || /^https:\/\/[^\s]+$/i.test(job.contact)) {
      const link = append(card, 'a', t('apply'));
      link.href = handle ? `https://t.me/${job.contact.slice(1)}` : job.contact;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      append(card, 'p', `${t('apply')}: ${job.contact}`);
    }
    if (owned) {
      const button = append(card, 'button', t('close'));
      button.onclick = async () => {
        button.disabled = true;
        try {
          await api('/api/close', {id: job.id});
          setNotice('closed');
          await showMine();
        } catch (error) {
          setNotice(t(error.message) ? error.message : 'error');
        } finally {
          button.disabled = false;
        }
      };
    }
  }
}

async function searchJobs() {
  const version = ++searchVersion;
  results.textContent = t('loading');
  const values = new FormData(filters);
  const district = values.get('district');
  const shift = values.get('shift');
  try {
    const jobs = await api('/api/jobs');
    if (version !== searchVersion) return;
    cards(results, jobs.filter(job => (!district || job.district === district)
      && job.salary >= Number(values.get('salary')) && (!shift || shift === job.shift)));
  } catch {
    if (version === searchVersion) results.textContent = t('error');
  }
}

function setNotice(key) {
  notice = key;
  status.textContent = key ? t(key) : '';
}

async function showMine() {
  if (!telegram?.initData) return;
  try {
    cards(mine, await api('/api/my-jobs'), true);
  } catch (error) {
    mine.textContent = t(error.message) || t('error');
  }
}

function selectRole(selected) {
  role = selected;
  for (const button of roles) {
    const active = button.dataset.role === role;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.dataset.role).hidden = !active;
  }
  if (role === 'employee') searchJobs();
  if (role === 'employer') showMine();
}

function renderLanguage() {
  language.value = currentLanguage;
  language.setAttribute('aria-label', t('language'));
  document.documentElement.lang = currentLanguage;
  for (const node of document.querySelectorAll('[data-label]')) node.textContent = t(node.dataset.label);
  for (const option of document.querySelectorAll('[name="district"] option[value]:not([value=""])')) {
    option.textContent = districts[option.value][currentLanguage];
  }
  setNotice(notice);
  selectRole(role);
}

language.onchange = () => {
  currentLanguage = language.value;
  localStorage.setItem('language', currentLanguage);
  renderLanguage();
};
for (const button of roles) button.onclick = () => selectRole(button.dataset.role);
filters.onsubmit = event => { event.preventDefault(); searchJobs(); };
listing.hidden = !telegram?.initData;
if (listing.hidden) {
  notice = 'telegram';
  mine.previousElementSibling.hidden = true;
}
listing.onsubmit = async event => {
  event.preventDefault();
  const button = listing.querySelector('button');
  const data = Object.fromEntries(new FormData(listing));
  data.salary = Number(data.salary);
  button.disabled = true;
  setNotice('');
  try {
    await api('/api/jobs', data);
    listing.reset();
    setNotice('published');
    await showMine();
  } catch (error) {
    setNotice(t(error.message) ? error.message : 'error');
  } finally {
    button.disabled = false;
  }
};
renderLanguage();

async function loadDistricts() {
  try {
    districts = await api('/api/districts');
    for (const select of document.querySelectorAll('[name="district"]')) {
      for (const id of Object.keys(districts)) select.add(new Option('', id));
      select.disabled = false;
    }
    listing.querySelector('button').disabled = false;
    renderLanguage();
  } catch {
    setNotice('error');
    results.textContent = t('error');
  }
}

loadDistricts();
