const translations = {
  uz: {
    language: 'Til', choose: 'Rolni tanlang', employee: 'Ish izlovchi', employer: 'Ish beruvchi',
    theme: 'Ko‘rinish', themeSystem: 'Qurilma sozlamasi', themeLight: 'Yorug‘', themeDark: 'Qorong‘i',
    profile: 'Profil', settings: 'Profil sozlamalari', role: 'Rol', save: 'Saqlash', back: 'Orqaga',
    editProfile: 'Profilni tahrirlash', cancelEdit: 'Bekor qilish', changePhoto: 'Rasmni almashtirish',
    sharedProfile: 'Profilingiz ish beruvchilarga ko‘rinadi.', privateProfile: 'Profilingiz yashirin. Uni ish beruvchilarga ko‘rsatish uchun tahrirlash bo‘limida ulashishni yoqing.',
    displayName: 'Ism', lookingFor: 'Qanday ish izlayapsiz?', homeDistrict: 'Yashash tumani', outside: 'Toshkent shahridan tashqarida',
    bio: 'O‘zingiz haqingizda', experience: 'Avvalgi ish tajribasi', photoUpload: 'Profil rasmini tanlang',
    experienceFilter: 'Ish tajribasi', anyExperience: 'Barchasi', experienceRequired: 'Tajriba kerak', noExperience: 'Tajriba shart emas',
    workTime: 'Bandlik turi', anyWorkTime: 'Barchasi', fullTime: 'To‘liq stavka', partTime: 'Yarim stavka', backToJobs: 'Vakansiyalarga qaytish',
    addJob: 'Ish qo‘shish', years: 'Ishlagan yillaringiz', jobDetails: 'Ish tafsilotlari', skills: 'Ko‘nikmalar',
    addSkill: 'Ko‘nikma qo‘shish', skillName: 'Ko‘nikma', add: 'Qo‘shish', dismiss: 'Yopish', duplicateSkill: 'Bu ko‘nikma allaqachon qo‘shilgan.',
    saveExperienceHint: 'O‘zgarishlarni saqlash uchun “Profilni saqlash” tugmasini bosing.',
    logoUpload: 'Kompaniya logotipini tanlang', imageHint: 'JPG yoki PNG · 512 KB gacha',
    industry: 'Faoliyat sohasi', companyAbout: 'Kompaniya haqida', companyAddress: 'Ofis manzili',
    companyProfile: 'Kompaniya profili', companyVisibility: 'Faol vakansiyalaringizni ko‘rayotganlar ushbu kompaniya profilini ham ko‘rishi mumkin.',
    companyWebsite: 'Veb-sayt', companyContact: 'Bog‘lanish uchun telefon yoki Telegram',
    cvUpload: 'Rezyume (PDF, 2 MB gacha)', visibility: 'Profilim, suratim va rezyumemni ish beruvchilarga ko‘rsatish',
    saveProfile: 'Profilni saqlash', savedProfile: 'Profil saqlandi.', candidates: 'Ish izlovchilar',
    candidateQuery: 'Lavozim, ism, tajriba yoki ko‘nikma', searchCandidates: 'Nomzodlarni qidirish', noCandidates: 'Nomzod topilmadi.',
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
    theme: 'Оформление', themeSystem: 'Как на устройстве', themeLight: 'Светлое', themeDark: 'Тёмное',
    profile: 'Профиль', settings: 'Настройки профиля', role: 'Роль', save: 'Сохранить', back: 'Назад',
    editProfile: 'Редактировать профиль', cancelEdit: 'Отмена', changePhoto: 'Заменить изображение',
    sharedProfile: 'Ваш профиль виден работодателям.', privateProfile: 'Ваш профиль скрыт. Чтобы показать его работодателям, включите видимость при редактировании.',
    displayName: 'Имя', lookingFor: 'Какую работу вы ищете?', homeDistrict: 'Район проживания', outside: 'За пределами Ташкента',
    bio: 'О себе', experience: 'Предыдущий опыт работы', photoUpload: 'Выберите фото профиля',
    experienceFilter: 'Опыт работы', anyExperience: 'Любой', experienceRequired: 'Требуется опыт', noExperience: 'Без опыта',
    workTime: 'Занятость', anyWorkTime: 'Любая', fullTime: 'Полная занятость', partTime: 'Частичная занятость', backToJobs: 'К вакансиям',
    addJob: 'Добавить работу', years: 'Годы работы', jobDetails: 'Описание работы', skills: 'Навыки',
    addSkill: 'Добавить навык', skillName: 'Навык', add: 'Добавить', dismiss: 'Закрыть', duplicateSkill: 'Этот навык уже добавлен.',
    saveExperienceHint: 'Нажмите «Сохранить профиль», чтобы сохранить изменения.',
    logoUpload: 'Выберите логотип компании', imageHint: 'JPG или PNG · до 512 КБ',
    industry: 'Сфера деятельности', companyAbout: 'О компании', companyAddress: 'Адрес офиса',
    companyProfile: 'Профиль компании', companyVisibility: 'Пользователи, просматривающие ваши открытые вакансии, могут увидеть этот профиль компании.',
    companyWebsite: 'Сайт', companyContact: 'Телефон или Telegram для связи',
    cvUpload: 'Резюме (PDF, до 2 МБ)', visibility: 'Показывать мой профиль, фото и резюме работодателям',
    saveProfile: 'Сохранить профиль', savedProfile: 'Профиль сохранён.', candidates: 'Соискатели',
    candidateQuery: 'Должность, имя, опыт или навык', searchCandidates: 'Найти соискателей', noCandidates: 'Подходящих соискателей нет.',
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
    theme: 'Appearance', themeSystem: 'System default', themeLight: 'Light', themeDark: 'Dark',
    profile: 'Profile', settings: 'Profile settings', role: 'Role', save: 'Save', back: 'Back',
    editProfile: 'Edit profile', cancelEdit: 'Cancel', changePhoto: 'Change image',
    sharedProfile: 'Your profile is visible to job posters.', privateProfile: 'Your profile is private. Edit your profile to share it with job posters.',
    displayName: 'Display name', lookingFor: 'What job are you looking for?', homeDistrict: 'District you live in', outside: 'Outside Tashkent city',
    bio: 'Bio', experience: 'Previous work experience', photoUpload: 'Choose profile photo',
    experienceFilter: 'Experience', anyExperience: 'Any experience', experienceRequired: 'Experience required', noExperience: 'No experience required',
    workTime: 'Employment type', anyWorkTime: 'Any employment type', fullTime: 'Full-time', partTime: 'Part-time', backToJobs: 'Back to jobs',
    addJob: 'Add job', years: 'Years worked', jobDetails: 'Job details', skills: 'Skills',
    addSkill: 'Add skill', skillName: 'Skill', add: 'Add', dismiss: 'Close', duplicateSkill: 'You’ve already added this skill.',
    saveExperienceHint: 'Tap Save profile to keep your changes.',
    logoUpload: 'Choose company logo', imageHint: 'JPG or PNG · up to 512 KB',
    industry: 'Industry', companyAbout: 'About the company', companyAddress: 'Office address',
    companyProfile: 'Company profile', companyVisibility: 'People viewing your open vacancies can also see this company profile.',
    companyWebsite: 'Website', companyContact: 'Contact phone or Telegram',
    cvUpload: 'CV (PDF, up to 2 MB)', visibility: 'Show my profile, photo, and CV to job posters',
    saveProfile: 'Save profile', savedProfile: 'Profile saved.', candidates: 'Job seekers',
    candidateQuery: 'Job title, name, experience, or skill', searchCandidates: 'Find candidates', noCandidates: 'No matching candidates found.',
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
const publicProfile = document.querySelector('#public-profile');
const publicProfileContent = document.querySelector('#public-profile-content');
const publicProfileBack = document.querySelector('#public-profile-back');
const profileFields = {
  employee: ['name', 'looking_for', 'district', 'bio'],
  employer: ['company', 'industry', 'company_about', 'company_address', 'company_website', 'company_contact'],
};
const profileUploads = {employee: {photo: 512 * 1024, cv: 2 * 1024 * 1024}, employer: {logo: 512 * 1024}};
const maxJobs = 5;
const maxSkills = 7;
const workHistoryList = document.querySelector('#work-history');
const skillList = document.querySelector('#skills-list');
const addJob = document.querySelector('#add-job');
const addSkill = document.querySelector('#add-skill');
const jobDialog = document.querySelector('#job-dialog');
const skillDialog = document.querySelector('#skill-dialog');
const candidateForm = document.querySelector('#candidate-search');
const candidateResults = document.querySelector('#candidate-results');
const profileStatus = document.querySelector('#profile-status');
const editProfile = document.querySelector('#edit-profile');
const cancelEdit = document.querySelector('#cancel-edit');
const profileSummary = document.querySelector('#profile-summary');
const themeSetting = document.querySelector('#theme-setting');
const themeSelect = document.querySelector('#theme');
const filters = document.querySelector('#filters');
const districtOptions = document.querySelector('#district-options');
const districtSelection = document.querySelector('#district-selection');
const jobDetail = document.querySelector('#job-detail');
const jobDescription = document.querySelector('#job-description');
const listing = document.querySelector('#listing');
const results = document.querySelector('#results');
const mine = document.querySelector('#my-jobs');
const status = document.querySelector('#employer-status');
const validLanguage = value => Object.hasOwn(translations, value);
const deviceLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
let currentLanguage = [params.get('lang'), localStorage.getItem('language'),
  telegram?.initDataUnsafe?.user?.language_code, ...deviceLanguages, 'uz']
  .map(code => code?.toLowerCase().split(/[-_]/)[0]).find(validLanguage);
const darkPreference = window.matchMedia?.('(prefers-color-scheme: dark)');
const systemThemeSupported = darkPreference && (darkPreference.matches || window.matchMedia('(prefers-color-scheme: light)').matches);
const themes = ['system', 'light', 'dark'];
const savedTheme = localStorage.getItem('theme');
let theme = themes.includes(savedTheme) ? savedTheme : 'system';

function applyTheme() {
  const system = systemThemeSupported ? (darkPreference.matches ? 'dark' : 'light') : telegram?.colorScheme;
  document.documentElement.dataset.theme = theme === 'system' ? (system === 'dark' ? 'dark' : 'light') : theme;
  themeSelect.value = theme;
}

themeSelect.onchange = () => {
  theme = themeSelect.value;
  localStorage.setItem('theme', theme);
  applyTheme();
};
darkPreference?.addEventListener?.('change', applyTheme);
telegram?.onEvent?.('themeChanged', applyTheme);
applyTheme();
let role = null;
let details = {files: []};
let workHistory = [];
let skills = [];
const removals = new Set();
let settingsOpen = false;
let profileEditing = false;
let profileNotice = '';
let notice = '';
let searchVersion = 0;
let candidateVersion = 0;
let viewedProfile = null;
let selectedJob = null;
let districts = {};
const t = key => translations[currentLanguage][key];

async function api(path, payload) {
  const headers = {};
  const publicRequest = !payload && (path === '/api/districts' || path === '/api/jobs' || path.startsWith('/api/employer?'));
  if (!publicRequest) headers['X-Telegram-Init-Data'] = telegram?.initData || '';
  if (payload) headers['Content-Type'] = 'application/json';
  const response = await fetch(path, payload ? {method: 'POST', headers, body: JSON.stringify(payload)} : {headers});
  if (!response.ok) {
    throw new Error(({401: 'telegram', 400: 'invalid', 403: 'posterOnly', 404: 'unavailable'})[response.status] || 'error');
  }
  return response.json();
}

function append(container, tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  container.append(node);
  return node;
}

function employerLogo(container, jobId) {
  const image = document.createElement('img');
  image.className = 'employer-logo';
  image.alt = '';
  image.loading = 'lazy';
  image.onerror = () => image.remove();
  image.src = `/api/employer-photo?job=${encodeURIComponent(jobId)}`;
  container.append(image);
}

function showPublicProfile(kind) {
  viewedProfile = {kind, scroll: window.scrollY, trigger: document.activeElement};
  renderView(false);
  publicProfileBack.focus();
  window.scrollTo(0, 0);
  return viewedProfile;
}

async function openCompany(job, thread) {
  const view = showPublicProfile('companyProfile');
  publicProfileContent.textContent = t('loading');
  try {
    const path = thread ? `/api/thread-employer?id=${thread}` : `/api/employer?job=${encodeURIComponent(job.id)}`;
    const company = await api(path);
    if (view !== viewedProfile) return;
    view.company = company;
    view.jobId = job?.id;
    renderViewedProfile();
    if (company.employer_photo && thread) showThreadLogo(thread, view);
  } catch (error) {
    if (view === viewedProfile) publicProfileContent.textContent = t(error.message) || t('error');
  }
}

async function showThreadLogo(thread, view) {
  try {
    const response = await fetch(`/api/thread-employer-photo?id=${thread}`, {
      headers: {'X-Telegram-Init-Data': telegram.initData},
    });
    if (!response.ok) return;
    const blob = await response.blob();
    if (view !== viewedProfile) return;
    view.photo = blob;
    renderViewedProfile();
  } catch {
    // The company profile remains usable if its optional image cannot load.
  }
}

function openCandidate(candidate) {
  const view = showPublicProfile('profile');
  view.candidate = candidate;
  renderViewedProfile();
}

function renderViewedProfile() {
  if (!viewedProfile) return;
  document.querySelector('#public-profile-heading').textContent = t(viewedProfile.kind);
  const {company, candidate, jobId, photo} = viewedProfile;
  if (!company && !candidate) return;
  publicProfileContent.replaceChildren();
  if (company) {
    if (company.employer_photo && jobId) employerLogo(publicProfileContent, jobId);
    if (photo) {
      const image = document.createElement('img');
      image.className = 'employer-logo';
      image.alt = '';
      publicProfileContent.append(image);
      setImage(image, photo);
    }
    companySummary(publicProfileContent, company);
  } else {
    seekerSummary(publicProfileContent, candidate);
    const files = append(publicProfileContent, 'div', '');
    files.className = 'attachment';
    for (const kind of candidate.files) attachment(files, kind, candidate.id);
  }
}

publicProfileBack.onclick = () => {
  const {scroll, trigger} = viewedProfile;
  viewedProfile = null;
  renderView(false);
  if (trigger?.isConnected) trigger.focus({preventScroll: true});
  window.scrollTo(0, scroll);
};

function jobEmployer(container, job, linked) {
  const district = districts[job.district]?.[currentLanguage] ?? job.district;
  if (!linked || !job.accepts_application) {
    append(container, 'p', `${job.employer} · ${district}`);
    return;
  }
  const employer = append(container, 'div', '');
  employer.className = 'employer-row';
  if (job.employer_photo) employerLogo(employer, job.id);
  const name = append(employer, 'button', job.employer);
  name.type = 'button';
  name.className = 'employer-link';
  name.onclick = () => openCompany(job);
  append(employer, 'span', `· ${district}`);
}

function jobTags(container, job) {
  if (!job.experience && !job.work_time) return;
  const tags = append(container, 'div', '');
  tags.className = 'job-tags';
  if (job.experience) append(tags, 'span', t(job.experience === 'required' ? 'experienceRequired' : 'noExperience'));
  if (job.work_time) append(tags, 'span', t(job.work_time === 'full' ? 'fullTime' : 'partTime'));
}

function renderJobDetails(job) {
  jobDescription.replaceChildren();
  append(jobDescription, 'h2', job.title);
  jobEmployer(jobDescription, job, true);
  jobTags(jobDescription, job);
  append(jobDescription, 'p', `${Number(job.salary).toLocaleString(currentLanguage)} ${t('unit')}`);
  append(jobDescription, 'p', `${t(job.shift)} · ${job.hours}`);
  if (job.description) {
    append(jobDescription, 'h3', t('jobDetails'));
    append(jobDescription, 'p', job.description).className = 'candidate-copy';
  }
  const handle = /^@[a-zA-Z0-9_]{5,32}$/.test(job.contact);
  if (handle || /^https:\/\/[^\s]+$/i.test(job.contact)) {
    const link = append(jobDescription, 'a', t('apply'));
    link.href = handle ? `https://t.me/${job.contact.slice(1)}` : job.contact;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  } else {
    append(jobDescription, 'p', `${t('apply')}: ${job.contact}`);
  }
  if (role === 'employee' && telegram?.initData && job.accepts_application && window.inboxUI) {
    const apply = append(jobDescription, 'button', t('applyNow'));
    apply.type = 'button';
    apply.className = 'apply-action';
    apply.onclick = () => window.inboxUI.apply(job);
  }
}

function openJob(job) {
  selectedJob = job;
  renderView();
  document.querySelector('#jobs-back').focus();
  window.scrollTo(0, 0);
}

function cards(container, jobs, owned = false) {
  container.replaceChildren();
  if (!jobs.length) container.textContent = t(owned ? 'emptyMine' : 'empty');
  for (const job of jobs) {
    const card = append(container, 'article', '');
    const heading = append(card, 'h3', owned ? job.title : '');
    if (!owned) {
      card.className = 'job-card';
      const button = append(heading, 'button', job.title);
      button.type = 'button';
      button.className = 'job-title-button';
      button.onclick = () => openJob(job);
      card.onclick = event => { if (!event.target.closest('button, a')) openJob(job); };
    }
    jobEmployer(card, job, !owned);
    append(card, 'p', `${Number(job.salary).toLocaleString(currentLanguage)} ${t('unit')}`);
    jobTags(card, job);
    if (!owned && job.description) append(card, 'p', job.description).className = 'job-excerpt';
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
  try {
    const jobs = await api('/api/jobs');
    if (version !== searchVersion) return;
    cards(results, jobs.filter(job => matchesJob(job, values)));
  } catch {
    if (version === searchVersion) results.textContent = t('error');
  }
}

function matchesJob(job, values) {
  const selected = values.getAll('district');
  return (!selected.length || selected.includes(job.district))
    && job.salary >= Number(values.get('salary'))
    && ['shift', 'experience', 'work_time'].every(key => !values.get(key) || job[key] === values.get(key));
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

async function attachmentBlob(kind, candidateId) {
  const query = new URLSearchParams({kind});
  if (candidateId) query.set('candidate', candidateId);
  const response = await fetch(`/api/profile-file?${query}`, {
    headers: {'X-Telegram-Init-Data': telegram.initData},
  });
  if (!response.ok) throw new Error('File unavailable');
  return response.blob();
}

function setImage(image, blob) {
  const url = URL.createObjectURL(blob);
  image.onload = image.onerror = () => URL.revokeObjectURL(url);
  image.src = url;
}

function profileImage(container, kind, file) {
  const image = document.createElement('img');
  image.alt = t(kind === 'logo' ? 'logoUpload' : 'viewPhoto');
  container.append(image);
  if (file) setImage(image, file);
  else attachmentBlob(kind).then(blob => {
    if (image.isConnected) setImage(image, blob);
  }).catch(() => image.remove());
}

function attachment(container, kind, candidateId) {
  const button = append(container, 'button', t(kind === 'cv' ? 'downloadCv' : 'viewPhoto'));
  button.type = 'button';
  button.onclick = async () => {
    button.disabled = true;
    try {
      const blob = await attachmentBlob(kind, candidateId);
      if (kind !== 'cv') {
        const photo = document.createElement('img');
        photo.alt = t('viewPhoto');
        setImage(photo, blob);
        button.replaceWith(photo);
      } else {
        const url = URL.createObjectURL(blob);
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
    const input = detailsForm.elements[kind];
    const file = input.files[0];
    const saved = details.files.includes(kind) && !removals.has(kind);
    if (kind !== 'cv') input.closest('.image-picker').hidden = Boolean(file || saved);
    if (!file && !saved) continue;
    if (kind === 'cv' && saved) attachment(container, kind);
    if (kind !== 'cv') profileImage(container, kind, file);
    const actions = append(container, 'div', '');
    actions.className = 'photo-actions';
    if (kind !== 'cv') {
      const change = append(actions, 'button', t('changePhoto'));
      change.type = 'button';
      change.className = 'secondary';
      change.onclick = () => input.click();
    }
    const remove = append(actions, 'button', t('removeFile'));
    remove.type = 'button';
    remove.className = 'secondary';
    remove.onclick = () => {
      input.value = '';
      removals.add(kind);
      renderOwnFiles();
    };
  }
}

for (const input of detailsForm.querySelectorAll('.image-picker input')) {
  input.onchange = () => {
    const file = input.files[0];
    if (file && (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 512 * 1024)) {
      input.value = '';
      profileNotice = 'uploadInvalid';
    } else {
      profileNotice = '';
    }
    profileStatus.textContent = profileNotice ? t(profileNotice) : '';
    renderOwnFiles();
  };
}

function fillDetails() {
  detailsForm.reset();
  removals.clear();
  for (const field of profileFields[role] || []) {
    detailsForm.elements[field].value = details[field] || '';
  }
  detailsForm.elements.visible.checked = Boolean(details.visible);
  workHistory = [...(details.work_history || [])];
  skills = [...(details.skills || [])];
  const legacy = document.querySelector('#legacy-experience');
  legacy.textContent = details.experience || '';
  legacy.hidden = !legacy.textContent;
  renderExperience();
}

function removeButton(container, label, remove) {
  const button = append(container, 'button', '×');
  button.type = 'button';
  button.className = 'icon-button';
  button.setAttribute('aria-label', `${t('removeFile')} ${label}`);
  button.onclick = remove;
}

function renderWorkHistory(container, jobs, editable = false) {
  for (const [index, job] of jobs.entries()) {
    const item = append(container, 'article', '');
    item.className = 'experience-item';
    append(item, 'h4', job.title);
    append(item, 'p', job.years);
    append(item, 'p', job.description).className = 'candidate-copy';
    if (editable) removeButton(item, job.title, () => {
      workHistory.splice(index, 1);
      renderExperience();
      addJob.focus();
    });
  }
}

function renderSkills(container, entries, editable = false) {
  for (const [index, skill] of entries.entries()) {
    const chip = append(container, 'span', skill);
    chip.className = 'skill-chip';
    if (editable) removeButton(chip, skill, () => {
      skills.splice(index, 1);
      renderExperience();
      addSkill.focus();
    });
  }
}

function renderExperience() {
  workHistoryList.replaceChildren();
  skillList.replaceChildren();
  renderWorkHistory(workHistoryList, workHistory, true);
  renderSkills(skillList, skills, true);
  document.querySelector('#experience-count').textContent = `${workHistory.length} / ${maxJobs}`;
  document.querySelector('#skill-count').textContent = `${skills.length} / ${maxSkills}`;
  addJob.disabled = workHistory.length >= maxJobs;
  addSkill.disabled = skills.length >= maxSkills;
}

function entryPopup(button, dialog, addEntry) {
  const form = dialog.querySelector('form');
  const dismiss = dialog.querySelector('[data-dismiss]');
  button.onclick = () => {
    form.reset();
    for (const field of form.querySelectorAll('input, textarea')) field.setCustomValidity('');
    dialog.showModal();
  };
  dismiss.onclick = () => dialog.close();
  form.oninput = event => event.target.setCustomValidity?.('');
  form.onsubmit = event => {
    event.preventDefault();
    for (const field of form.querySelectorAll('input, textarea')) {
      field.value = field.value.trim();
    }
    if (!form.reportValidity() || !addEntry(Object.fromEntries(new FormData(form)), form)) return;
    dialog.close();
    renderExperience();
  };
}

entryPopup(addJob, jobDialog, job => {
  if (workHistory.length >= maxJobs) return false;
  workHistory.push(job);
  return true;
});

entryPopup(addSkill, skillDialog, ({skill}, form) => {
  if (skills.length >= maxSkills) return false;
  if (skills.some(entry => entry.toLowerCase() === skill.toLowerCase())) {
    form.elements.skill.setCustomValidity(t('duplicateSkill'));
    form.elements.skill.reportValidity();
    return false;
  }
  skills.push(skill);
  return true;
});

function seekerSummary(card, profile) {
  if (profile.name) append(card, 'h3', profile.name);
  if (profile.looking_for) append(card, 'p', profile.looking_for);
  if (profile.district) {
    const label = profile.district === 'outside' ? t('outside') : districts[profile.district]?.[currentLanguage];
    if (label) append(card, 'p', label);
  }
  if (profile.bio) append(card, 'p', profile.bio).className = 'candidate-copy';
  if (profile.experience || profile.work_history?.length) {
    append(card, 'strong', t('experience'));
    if (profile.experience) append(card, 'p', profile.experience).className = 'candidate-copy';
    if (profile.work_history?.length) {
      const history = append(card, 'div', '');
      history.className = 'experience-list';
      renderWorkHistory(history, profile.work_history);
    }
  }
  if (profile.skills?.length) {
    append(card, 'strong', t('skills'));
    const tags = append(card, 'div', '');
    tags.className = 'skills-list';
    renderSkills(tags, profile.skills);
  }
}

function renderProfileSummary() {
  profileSummary.replaceChildren();
  const kind = role === 'employer' ? 'logo' : 'photo';
  if (details.files.includes(kind)) {
    const image = append(profileSummary, 'div', '');
    image.className = 'attachment';
    profileImage(image, kind);
  }
  if (role === 'employee') {
    seekerSummary(profileSummary, details);
    if (details.files.includes('cv')) attachment(profileSummary, 'cv');
    append(profileSummary, 'div', t(details.visible ? 'sharedProfile' : 'privateProfile')).className = 'profile-sharing';
  } else {
    companySummary(profileSummary, details);
  }
}

function companySummary(container, company) {
  append(container, 'h3', company.company || t('employer'));
  const labels = {industry: 'industry', company_about: 'companyAbout', company_address: 'companyAddress',
    company_website: 'companyWebsite', company_contact: 'companyContact'};
  const fields = Object.entries(labels).filter(([key]) => company[key]);
  if (!fields.length) return;
  const facts = append(container, 'dl', '');
  facts.className = 'company-facts';
  for (const [key, label] of fields) {
    const item = append(facts, 'div', '');
    append(item, 'dt', t(label));
    append(item, 'dd', company[key]);
  }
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
      card.className = 'job-card';
      const heading = append(card, 'h3', '');
      const name = append(heading, 'button', candidate.name);
      name.type = 'button';
      name.className = 'job-title-button';
      name.onclick = () => openCandidate(candidate);
      card.onclick = event => { if (!event.target.closest('button')) openCandidate(candidate); };
      append(card, 'p', candidate.looking_for);
    }
  } catch (error) {
    if (version === candidateVersion) candidateResults.textContent = t(error.message) || t('error');
  }
}

function renderView(refresh = true) {
  const inboxOpen = window.inboxUI?.active();
  publicProfile.hidden = !viewedProfile;
  document.querySelector('#inbox-screen').hidden = !inboxOpen || Boolean(viewedProfile);
  if (viewedProfile) {
    for (const id of ['settings', 'employee', 'employer', 'job-detail']) document.getElementById(id).hidden = true;
    renderViewedProfile();
    return;
  }
  const showJob = !settingsOpen && !inboxOpen && role === 'employee' && selectedJob;
  document.querySelector('#settings').hidden = !settingsOpen;
  document.querySelector('#employee').hidden = settingsOpen || inboxOpen || role !== 'employee' || Boolean(showJob);
  document.querySelector('#employer').hidden = settingsOpen || inboxOpen || role !== 'employer';
  jobDetail.hidden = !showJob;
  if (showJob && refresh) renderJobDetails(selectedJob);
  const showSummary = settingsOpen && Boolean(role) && !profileEditing;
  profileSummary.hidden = !showSummary;
  themeSetting.hidden = !showSummary;
  editProfile.hidden = !showSummary;
  cancelEdit.hidden = !(settingsOpen && profileEditing && role);
  document.querySelector('#profile-heading').textContent = t(profileEditing ? 'editProfile' : 'profile');
  profileStatus.textContent = profileNotice ? t(profileNotice) : '';
  detailsForm.hidden = !(settingsOpen && profileEditing && role);
  profileForm.hidden = !(settingsOpen && profileEditing);
  seekerFields.hidden = seekerFields.disabled = role !== 'employee';
  companyFields.hidden = companyFields.disabled = role !== 'employer';
  if (!detailsForm.hidden) renderOwnFiles();
  if (showSummary) renderProfileSummary();
  if (refresh && !settingsOpen && !inboxOpen && role === 'employee' && !showJob) searchJobs();
  if (refresh && !settingsOpen && !inboxOpen && role === 'employer') {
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
  for (const icon of document.querySelectorAll('[data-icon-label]')) {
    const label = t(icon.dataset.iconLabel);
    if (!label) continue;
    icon.setAttribute('aria-label', label);
    icon.title = label;
  }
  for (const button of document.querySelectorAll('[data-dismiss]')) button.setAttribute('aria-label', t('dismiss'));
  renderExperience();
  for (const option of document.querySelectorAll('[name="district"] option[value]:not([value=""])')) {
    if (districts[option.value]) option.textContent = districts[option.value][currentLanguage];
  }
  for (const label of districtOptions.querySelectorAll('[data-district]')) {
    label.textContent = districts[label.dataset.district][currentLanguage];
  }
  showDistrictSelection();
  setNotice(notice);
  renderView();
}

language.onchange = async () => {
  currentLanguage = language.value;
  localStorage.setItem('language', currentLanguage);
  renderLanguage();
  if (telegram?.initData) {
    try {
      await api('/api/language', {language: currentLanguage});
    } catch {
      profileNotice = 'error';
      renderView();
    }
  }
};
function openSettings() {
  viewedProfile = null;
  window.inboxUI?.close();
  selectedJob = null;
  settingsOpen = true;
  profileEditing = !role;
  if (!role) profileForm.elements.role.value = '';
  profileNotice = '';
  renderView();
}

profileButton.onclick = openSettings;
document.querySelector('#home').onclick = () => {
  viewedProfile = null;
  if (!role) {
    if (!settingsOpen && !profileButton.hidden) openSettings();
    return;
  }
  window.inboxUI?.close();
  selectedJob = null;
  settingsOpen = false;
  profileNotice = '';
  renderView();
};
editProfile.onclick = () => {
  profileForm.elements.role.value = role;
  fillDetails();
  profileEditing = true;
  profileNotice = '';
  renderView();
};
cancelEdit.onclick = () => {
  profileEditing = false;
  profileNotice = '';
  renderView();
};
profileForm.onsubmit = async event => {
  event.preventDefault();
  const save = profileForm.querySelector('[data-label="save"]');
  save.disabled = true;
  try {
    const firstRole = !role;
    ({role, details} = await api('/api/profile', {role: profileForm.elements.role.value}));
    fillDetails();
    if (firstRole) profileEditing = false;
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
  save.disabled = roleSave.disabled = cancelEdit.disabled = true;
  try {
    const fields = detailsForm.elements;
    const payload = Object.fromEntries(profileFields[role].map(field => [field, fields[field].value]));
    if (role === 'employee') Object.assign(payload, {visible: fields.visible.checked, work_history: workHistory, skills});
    for (const [kind, limit] of Object.entries(profileUploads[role])) {
      const file = fields[kind].files[0];
      if (file) payload[kind] = await filePayload(file, limit);
      else if (removals.has(kind)) payload[kind] = null;
    }
    details = await api('/api/profile-details', payload);
    profileEditing = false;
    profileNotice = 'savedProfile';
  } catch (error) {
    profileNotice = error.message === 'invalid' ? 'uploadInvalid' : (t(error.message) ? error.message : 'error');
  } finally {
    save.disabled = roleSave.disabled = cancelEdit.disabled = false;
    renderView();
  }
};
document.querySelector('#jobs-back').onclick = () => {
  selectedJob = null;
  renderView();
  filters.querySelector('summary').focus();
};
filters.onsubmit = event => {
  event.preventDefault();
  filters.querySelector('details').open = false;
  searchJobs();
};

function showDistrictSelection() {
  const values = new FormData(filters).getAll('district');
  districtSelection.textContent = values.length ? values.map(id => districts[id][currentLanguage]).join(', ') : t('allDistricts');
}

districtOptions.onchange = showDistrictSelection;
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
    const profile = await api('/api/profile');
    ({role, details} = profile);
    if (validLanguage(profile.language)) {
      currentLanguage = profile.language;
      localStorage.setItem('language', currentLanguage);
      renderLanguage();
    }
    profileButton.hidden = false;
    if ((!role && !window.inboxUI?.active()) || params.get('view') === 'settings') {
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
    for (const select of document.querySelectorAll('select[name="district"]')) {
      for (const id of Object.keys(districts)) select.add(new Option('', id));
      select.disabled = false;
    }
    for (const id of Object.keys(districts)) {
      const label = append(districtOptions, 'label', '');
      label.className = 'check';
      const checkbox = append(label, 'input', '');
      checkbox.type = 'checkbox';
      checkbox.name = 'district';
      checkbox.value = id;
      append(label, 'span', '').dataset.district = id;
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
