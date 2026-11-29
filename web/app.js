const translations = {
  uz: {
    language: 'Til', choose: 'Rolni tanlang', employee: 'Ish izlovchi', employer: 'Ish beruvchi',
    profile: 'Profil', settings: 'Profil sozlamalari', role: 'Rol', save: 'Saqlash', back: 'Orqaga',
    displayName: 'Ism', lookingFor: 'Qanday ish izlayapsiz?', homeDistrict: 'Yashash tumani', outside: 'Toshkent shahridan tashqarida',
    bio: 'O‘zingiz haqingizda', experience: 'Avvalgi ish tajribasi', photoUpload: 'Profil rasmini tanlang',
    logoUpload: 'Kompaniya logotipini tanlang', imageHint: 'JPG yoki PNG · 512 KB gacha',
    industry: 'Faoliyat sohasi', companyAbout: 'Kompaniya haqida', companyAddress: 'Ofis manzili',
    companyWebsite: 'Veb-sayt', companyContact: 'Bog‘lanish uchun telefon yoki Telegram',
    cvUpload: 'Rezyume (PDF, 2 MB gacha)', visibility: 'Profilim, suratim va rezyumemni ish beruvchilarga ko‘rsatish',
    saveProfile: 'Profilni saqlash', savedProfile: 'Profil saqlandi.', candidates: 'Ish izlovchilar',
    candidateQuery: 'Lavozim, ism yoki tajriba', searchCandidates: 'Nomzodlarni qidirish', noCandidates: 'Nomzod topilmadi.',
    viewPhoto: 'Suratni ko‘rish', downloadCv: 'Rezyumeni yuklab olish', removeFile: 'Olib tashlash',
    uploadInvalid: 'Fayl turi yoki hajmini tekshiring. Ochiq profil uchun ism va izlayotgan ishni kiriting.',
    posterOnly: 'E’lonlarni boshqarish uchun profil sozlamalarida Ish beruvchi rolini tanlang.',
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
    profile: 'Профиль', settings: 'Настройки профиля', role: 'Роль', save: 'Сохранить', back: 'Назад',
    displayName: 'Имя', lookingFor: 'Какую работу вы ищете?', homeDistrict: 'Район проживания', outside: 'За пределами Ташкента',
    bio: 'О себе', experience: 'Предыдущий опыт работы', photoUpload: 'Выберите фото профиля',
    logoUpload: 'Выберите логотип компании', imageHint: 'JPG или PNG · до 512 КБ',
    industry: 'Сфера деятельности', companyAbout: 'О компании', companyAddress: 'Адрес офиса',
    companyWebsite: 'Сайт', companyContact: 'Телефон или Telegram для связи',
    cvUpload: 'Резюме (PDF, до 2 МБ)', visibility: 'Показывать мой профиль, фото и резюме работодателям',
    saveProfile: 'Сохранить профиль', savedProfile: 'Профиль сохранён.', candidates: 'Соискатели',
    candidateQuery: 'Должность, имя или опыт', searchCandidates: 'Найти соискателей', noCandidates: 'Подходящих соискателей нет.',
    viewPhoto: 'Посмотреть фото', downloadCv: 'Скачать резюме', removeFile: 'Удалить',
    uploadInvalid: 'Проверьте формат и размер файлов. Для видимого профиля укажите имя и желаемую работу.',
    posterOnly: 'Чтобы управлять вакансиями, выберите роль работодателя в настройках профиля.',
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
    language: 'Language', choose: 'Choose a role', employee: 'Job seeker', employer: 'Job poster',
    profile: 'Profile', settings: 'Profile settings', role: 'Role', save: 'Save', back: 'Back',
    displayName: 'Display name', lookingFor: 'What job are you looking for?', homeDistrict: 'District you live in', outside: 'Outside Tashkent city',
    bio: 'Bio', experience: 'Previous work experience', photoUpload: 'Choose profile photo',
    logoUpload: 'Choose company logo', imageHint: 'JPG or PNG · up to 512 KB',
    industry: 'Industry', companyAbout: 'About the company', companyAddress: 'Office address',
    companyWebsite: 'Website', companyContact: 'Contact phone or Telegram',
    cvUpload: 'CV (PDF, up to 2 MB)', visibility: 'Show my profile, photo, and CV to job posters',
    saveProfile: 'Save profile', savedProfile: 'Profile saved.', candidates: 'Job seekers',
    candidateQuery: 'Job title, name, or experience', searchCandidates: 'Find candidates', noCandidates: 'No matching candidates found.',
    viewPhoto: 'View photo', downloadCv: 'Download CV', removeFile: 'Remove',
    uploadInvalid: 'Check file formats and sizes. To share your profile, enter a name and the job you want.',
    posterOnly: 'Select Job poster in Profile settings to manage vacancies.',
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
const profileButton = document.querySelector('#profile');
const profileForm = document.querySelector('#profile-form');
const detailsForm = document.querySelector('#profile-details');
const seekerFields = document.querySelector('#seeker-fields');
const companyFields = document.querySelector('#company-fields');
const profileFields = {
  employee: ['name', 'looking_for', 'district', 'bio', 'experience'],
  employer: ['company', 'industry', 'company_about', 'company_address', 'company_website', 'company_contact'],
};
const profileUploads = {employee: {photo: 512 * 1024, cv: 2 * 1024 * 1024}, employer: {logo: 512 * 1024}};
const candidateForm = document.querySelector('#candidate-search');
const candidateResults = document.querySelector('#candidate-results');
const profileStatus = document.querySelector('#profile-status');
const backButton = document.querySelector('#back');
const filters = document.querySelector('#filters');
const listing = document.querySelector('#listing');
const results = document.querySelector('#results');
const mine = document.querySelector('#my-jobs');
const status = document.querySelector('#employer-status');
const validLanguage = value => Object.hasOwn(translations, value);
let currentLanguage = [params.get('lang'), localStorage.getItem('language'), telegram?.initDataUnsafe?.user?.language_code?.split('-')[0], 'uz'].find(validLanguage);
let role = null;
let details = {files: []};
const removals = new Set();
let settingsOpen = false;
let profileNotice = '';
let notice = '';
let searchVersion = 0;
let candidateVersion = 0;
let districts = {};
const t = key => translations[currentLanguage][key];

async function api(path, payload) {
  const headers = {};
  if (path !== '/api/districts' && (path !== '/api/jobs' || payload)) headers['X-Telegram-Init-Data'] = telegram?.initData || '';
  if (payload) headers['Content-Type'] = 'application/json';
  const response = await fetch(path, payload ? {method: 'POST', headers, body: JSON.stringify(payload)} : {headers});
  if (!response.ok) {
    throw new Error(({401: 'telegram', 400: 'invalid', 403: 'posterOnly'})[response.status] || 'error');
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

function attachment(container, kind, candidateId) {
  const button = append(container, 'button', t(kind === 'cv' ? 'downloadCv' : 'viewPhoto'));
  button.type = 'button';
  button.onclick = async () => {
    button.disabled = true;
    try {
      const query = new URLSearchParams({kind});
      if (candidateId) query.set('candidate', candidateId);
      const response = await fetch(`/api/profile-file?${query}`, {
        headers: {'X-Telegram-Init-Data': telegram.initData},
      });
      if (!response.ok) throw new Error('File unavailable');
      const url = URL.createObjectURL(await response.blob());
      if (kind !== 'cv') {
        const photo = document.createElement('img');
        photo.alt = t('viewPhoto');
        photo.onload = photo.onerror = () => URL.revokeObjectURL(url);
        photo.src = url;
        button.replaceWith(photo);
      } else {
        const link = document.createElement('a');
        link.href = url;
        link.download = 'cv.pdf';
        container.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      }
    } catch {
      append(container, 'p', t('error'));
    } finally {
      button.disabled = false;
    }
  };
}

function renderOwnFiles() {
  for (const kind of ['photo', 'cv', 'logo']) {
    const container = document.querySelector(`#own-${kind}`);
    container.replaceChildren();
    if (!details.files.includes(kind) || removals.has(kind)) continue;
    attachment(container, kind);
    const remove = append(container, 'button', t('removeFile'));
    remove.type = 'button';
    remove.onclick = () => {
      removals.add(kind);
      renderOwnFiles();
    };
  }
}

function previewImage(input) {
  const picker = input.closest('.image-picker');
  const image = picker.querySelector('img');
  const file = input.files[0];
  if (image.dataset.url) URL.revokeObjectURL(image.dataset.url);
  delete image.dataset.url;
  image.removeAttribute('src');
  image.hidden = true;
  picker.querySelector('.picker-avatar span').hidden = false;
  picker.querySelector('.picker-filename').textContent = file?.name || '';
  if (file && ['image/jpeg', 'image/png'].includes(file.type) && file.size <= 512 * 1024) {
    image.dataset.url = URL.createObjectURL(file);
    image.src = image.dataset.url;
    image.hidden = false;
    picker.querySelector('.picker-avatar span').hidden = true;
  }
}

for (const input of detailsForm.querySelectorAll('.image-picker input')) {
  input.onchange = () => previewImage(input);
}

function fillDetails() {
  detailsForm.reset();
  removals.clear();
  for (const field of profileFields[role] || []) {
    detailsForm.elements[field].value = details[field] || '';
  }
  detailsForm.elements.visible.checked = Boolean(details.visible);
  for (const input of detailsForm.querySelectorAll('.image-picker input')) previewImage(input);
  renderOwnFiles();
}

async function searchCandidates() {
  const version = ++candidateVersion;
  const q = candidateForm.elements.q.value.trim();
  candidateResults.textContent = t('loading');
  try {
    const matches = await api(`/api/candidates?${new URLSearchParams({q})}`);
    if (version !== candidateVersion) return;
    candidateResults.replaceChildren();
    if (!matches.length) candidateResults.textContent = t('noCandidates');
    for (const candidate of matches) {
      const card = append(candidateResults, 'article', '');
      append(card, 'h3', candidate.name);
      append(card, 'p', candidate.looking_for);
      if (candidate.district) {
        const label = candidate.district === 'outside' ? t('outside') : districts[candidate.district]?.[currentLanguage];
        if (label) append(card, 'p', label);
      }
      if (candidate.bio) append(card, 'p', candidate.bio).className = 'candidate-copy';
      if (candidate.experience) {
        append(card, 'strong', t('experience'));
        append(card, 'p', candidate.experience).className = 'candidate-copy';
      }
      const files = append(card, 'div', '');
      files.className = 'attachment';
      for (const kind of candidate.files) attachment(files, kind, candidate.id);
    }
  } catch (error) {
    if (version === candidateVersion) candidateResults.textContent = t(error.message) || t('error');
  }
}

function renderView() {
  document.querySelector('#settings').hidden = !settingsOpen;
  document.querySelector('#employee').hidden = settingsOpen || role !== 'employee';
  document.querySelector('#employer').hidden = settingsOpen || role !== 'employer';
  backButton.hidden = !role;
  profileStatus.textContent = profileNotice ? t(profileNotice) : '';
  detailsForm.hidden = !role;
  seekerFields.hidden = seekerFields.disabled = role !== 'employee';
  companyFields.hidden = companyFields.disabled = role !== 'employer';
  renderOwnFiles();
  if (!settingsOpen && role === 'employee') searchJobs();
  if (!settingsOpen && role === 'employer') {
    if (!listing.elements.employer.value && details.company) listing.elements.employer.value = details.company;
    showMine();
    searchCandidates();
  }
}

function renderLanguage() {
  language.value = currentLanguage;
  language.setAttribute('aria-label', t('language'));
  document.documentElement.lang = currentLanguage;
  for (const node of document.querySelectorAll('[data-label]')) node.textContent = t(node.dataset.label);
  for (const option of document.querySelectorAll('[name="district"] option[value]:not([value=""])')) {
    if (districts[option.value]) option.textContent = districts[option.value][currentLanguage];
  }
  setNotice(notice);
  renderView();
}

language.onchange = () => {
  currentLanguage = language.value;
  localStorage.setItem('language', currentLanguage);
  renderLanguage();
};
function openSettings() {
  profileForm.elements.role.value = role || '';
  fillDetails();
  settingsOpen = true;
  profileNotice = '';
  renderView();
}

profileButton.onclick = openSettings;
backButton.onclick = () => {
  settingsOpen = false;
  profileNotice = '';
  renderView();
};
profileForm.onsubmit = async event => {
  event.preventDefault();
  const save = profileForm.querySelector('[data-label="save"]');
  save.disabled = true;
  try {
    ({role, details} = await api('/api/profile', {role: profileForm.elements.role.value}));
    fillDetails();
    profileNotice = '';
  } catch (error) {
    profileNotice = t(error.message) ? error.message : 'error';
  } finally {
    save.disabled = false;
    renderView();
  }
};
candidateForm.onsubmit = event => { event.preventDefault(); searchCandidates(); };

function filePayload(file, maxSize) {
  if (file.size > maxSize) return Promise.reject(new Error('uploadInvalid'));
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({mime: file.type, data: reader.result.split(',')[1]});
    reader.onerror = () => reject(new Error('uploadInvalid'));
    reader.readAsDataURL(file);
  });
}

detailsForm.onsubmit = async event => {
  event.preventDefault();
  const save = detailsForm.querySelector('[data-label="saveProfile"]');
  const roleSave = profileForm.querySelector('[data-label="save"]');
  save.disabled = roleSave.disabled = backButton.disabled = true;
  try {
    const fields = detailsForm.elements;
    const payload = Object.fromEntries(profileFields[role].map(field => [field, fields[field].value]));
    if (role === 'employee') payload.visible = fields.visible.checked;
    for (const [kind, limit] of Object.entries(profileUploads[role])) {
      const file = fields[kind].files[0];
      if (file) payload[kind] = await filePayload(file, limit);
      else if (removals.has(kind)) payload[kind] = null;
    }
    details = await api('/api/profile-details', payload);
    fillDetails();
    profileNotice = 'savedProfile';
  } catch (error) {
    profileNotice = error.message === 'invalid' ? 'uploadInvalid' : (t(error.message) ? error.message : 'error');
  } finally {
    save.disabled = roleSave.disabled = backButton.disabled = false;
    renderView();
  }
};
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
async function loadProfile() {
  if (!telegram?.initData) {
    role = 'employee';
    renderView();
    return;
  }
  profileNotice = 'loading';
  renderView();
  try {
    ({role, details} = await api('/api/profile'));
    profileButton.hidden = false;
    if (!role || params.get('view') === 'settings') {
      openSettings();
      return;
    }
    profileNotice = '';
  } catch (error) {
    profileNotice = t(error.message) ? error.message : 'error';
  }
  renderView();
}

renderLanguage();
loadProfile();

async function loadDistricts() {
  try {
    districts = await api('/api/districts');
    for (const select of document.querySelectorAll('[name="district"]')) {
      for (const id of Object.keys(districts)) select.add(new Option('', id));
      select.disabled = false;
    }
    if (details.district) detailsForm.elements.district.value = details.district;
    listing.querySelector('button').disabled = false;
    renderLanguage();
  } catch {
    setNotice('error');
    results.textContent = t('error');
  }
}

loadDistricts();
