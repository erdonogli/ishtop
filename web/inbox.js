Object.assign(translations.uz, {
  inbox: 'Xabarlar', applyNow: 'Ariza yuborish', sendApplication: 'Arizani yuborish',
  applicationNote: 'Ish beruvchiga xabar (ixtiyoriy)', applicationSent: 'Ariza yuborildi.',
  yourMessage: 'Xabaringiz', sendMessage: 'Yuborish', noThreads: 'Hozircha suhbatlar yo‘q.',
  applicant: 'Nomzod', unavailable: 'Vakansiya yoki suhbat mavjud emas.',
});
Object.assign(translations.ru, {
  inbox: 'Сообщения', applyNow: 'Отправить отклик', sendApplication: 'Отправить отклик',
  applicationNote: 'Сообщение работодателю (необязательно)', applicationSent: 'Отклик отправлен.',
  yourMessage: 'Ваше сообщение', sendMessage: 'Отправить', noThreads: 'У вас пока нет переписок.',
  applicant: 'Соискатель', unavailable: 'Вакансия или переписка недоступна.',
});
Object.assign(translations.en, {
  inbox: 'Inbox', applyNow: 'Apply in Ish Top', sendApplication: 'Send application',
  applicationNote: 'Message to the employer (optional)', applicationSent: 'Application sent.',
  yourMessage: 'Your message', sendMessage: 'Send message', noThreads: 'You have no conversations yet.',
  applicant: 'Job applicant', unavailable: 'This vacancy or conversation is unavailable.',
});

const inboxButton = document.querySelector('#inbox-button');
const inboxScreen = document.querySelector('#inbox-screen');
const threadList = document.querySelector('#threads');
const threadScreen = document.querySelector('#thread-screen');
const threadTitle = document.querySelector('#thread-title');
const threadCompany = document.querySelector('#thread-company');
const unreadBadge = document.querySelector('#unread');
const messageList = document.querySelector('#messages');
const messageForm = document.querySelector('#message-form');
const applyDialog = document.querySelector('#apply-dialog');
const applyForm = document.querySelector('#apply-form');
const applyStatus = document.querySelector('#apply-status');
let inboxOpen = false;
let activeThread = null;
let applicationJob = null;
let applicationConfirmation = false;
let inboxVersion = 0;
let renderedMessages = '';

function showThreads(items) {
  threadList.replaceChildren();
  if (!items.length) threadList.textContent = t('noThreads');
  for (const item of items) {
    const button = append(threadList, 'button', '');
    button.type = 'button';
    button.className = 'thread-card';
    append(button, 'strong', item.title);
    append(button, 'span', item.contact || t('applicant'));
    append(button, 'span', item.preview || t('applicationSent'));
    if (item.unread) append(button, 'span', `${t('inbox')} · ${item.unread}`);
    button.onclick = () => selectThread(item.id);
  }
}

async function refreshInbox() {
  const version = ++inboxVersion;
  const thread = activeThread;
  try {
    const items = await api('/api/inbox');
    if (version !== inboxVersion) return;
    const unread = items.reduce((count, item) => count + item.unread, 0);
    unreadBadge.hidden = !unread;
    unreadBadge.textContent = unread > 99 ? '99+' : unread;
    if (!inboxOpen) return;
    if (!thread) {
      showThreads(items);
      return;
    }
    const item = items.find(entry => entry.id === thread);
    if (!item) throw new Error('unavailable');
    threadTitle.textContent = `${item.title} · ${item.contact || t('applicant')}`;
    threadCompany.hidden = !item.can_view_employer;
    threadCompany.onclick = () => openCompany(null, thread);
    const messages = await api(`/api/thread?id=${thread}`);
    if (version !== inboxVersion) return;
    const signature = `${currentLanguage}:${messages.at(-1)?.id}`;
    if (renderedMessages !== signature) {
      renderedMessages = signature;
      messageList.replaceChildren();
      if (applicationConfirmation && messages[0]?.body) append(messageList, 'p', t('applicationSent'));
      for (const message of messages) {
        const bubble = append(messageList, 'p', message.body || t('applicationSent'));
        bubble.className = message.mine ? 'message-bubble mine' : 'message-bubble';
      }
      messageList.scrollTop = messageList.scrollHeight;
    }
    const remaining = unread - item.unread;
    unreadBadge.hidden = !remaining;
    unreadBadge.textContent = remaining > 99 ? '99+' : remaining;
  } catch (error) {
    if (version !== inboxVersion || !inboxOpen) return;
    (thread ? messageList : threadList).textContent = t(error.message) || t('error');
    renderedMessages = '';
  }
}

function selectThread(thread, confirmed = false) {
  activeThread = thread;
  applicationConfirmation = confirmed;
  renderedMessages = '';
  threadList.hidden = Boolean(thread);
  threadScreen.hidden = !thread;
  threadTitle.textContent = '';
  threadCompany.hidden = true;
  messageList.textContent = '';
  messageForm.reset();
  refreshInbox();
}

function openInbox(thread = null, confirmed = false) {
  viewedProfile = null;
  settingsOpen = false;
  selectedJob = null;
  profileNotice = '';
  inboxOpen = true;
  inboxScreen.hidden = false;
  renderView();
  selectThread(thread, confirmed);
}

function closeInbox() {
  inboxOpen = false;
  activeThread = null;
  inboxVersion++;
  inboxScreen.hidden = true;
}

function openApplication(job) {
  applicationJob = job.id;
  applyForm.reset();
  applyStatus.textContent = '';
  document.querySelector('#apply-job').textContent = `${job.title} · ${job.employer}`;
  applyDialog.showModal();
}

window.inboxUI = {active: () => inboxOpen, close: closeInbox, apply: openApplication};
inboxButton.onclick = () => openInbox();
document.querySelector('#inbox-back').onclick = () => {
  closeInbox();
  if (!role) openSettings();
  else renderView();
};
document.querySelector('#thread-back').onclick = () => selectThread(null);
applyDialog.querySelector('[data-dismiss]').onclick = () => applyDialog.close();

applyForm.onsubmit = async event => {
  event.preventDefault();
  const submit = applyForm.querySelector('[data-label="sendApplication"]');
  submit.disabled = true;
  try {
    const result = await api('/api/apply', {job: applicationJob, message: applyForm.elements.message.value});
    applyDialog.close();
    openInbox(result.thread, true);
  } catch (error) {
    applyStatus.textContent = t(error.message) || t('error');
  } finally {
    submit.disabled = false;
  }
};

messageForm.onsubmit = async event => {
  event.preventDefault();
  const field = messageForm.elements.message;
  const message = field.value.trim();
  if (!message) return;
  const submit = messageForm.querySelector('button');
  const thread = activeThread;
  submit.disabled = true;
  try {
    await api('/api/thread', {thread, message});
    if (activeThread === thread && field.value.trim() === message) field.value = '';
    await refreshInbox();
  } catch (error) {
    if (activeThread === thread) append(messageList, 'p', t(error.message) || t('error'));
  } finally {
    submit.disabled = false;
  }
};

language.addEventListener('change', () => { if (inboxOpen) refreshInbox(); });
renderLanguage();
if (telegram?.initData) {
  inboxButton.hidden = false;
  if (params.get('view') === 'inbox') {
    const thread = Number(params.get('thread'));
    openInbox(Number.isSafeInteger(thread) && thread > 0 ? thread : null);
  } else {
    refreshInbox();
  }
  setInterval(() => { if (!document.hidden) refreshInbox(); }, 12000);
}
