const GOAL_LABELS = { 'fat-loss': 'Fat Loss', muscle: 'Muscle & Strength', endurance: 'Endurance' };
const SESSION_KEY = 'thegymbros_session_v2';
const ROSTER_KEY = 'thegymbros_trainer_roster_v1';
const PLANS_KEY = 'thegymbros_trainer_plans_v1';
const FEEDBACK_KEY = 'thegymbros_coach_feedback_v1';
const TRAINEE_POSTS_KEY = 'thegymbros_progress_v1';

const TRAINEE_INFO = {
  jordan: {
    name: 'Jordan Lee',
    role: 'Trainee in Charge · Muscle',
    note: 'Working on barbell squat depth, bench press consistency, and progressive overload.',
    schedule: 'Check-in: Fri 6:00 PM',
    img: '../images/trainee-jordan.jpg',
  },
  sara: {
    name: 'Sara Chen',
    role: 'Trainee in Charge · Fat Loss',
    note: 'Dialing in a steady calorie deficit, 130g daily protein target, and 9,000 steps.',
    schedule: 'Check-in: Sat 10:00 AM',
    img: '../images/trainee-sara.jpg',
  },
  leo: {
    name: 'Leo Vance',
    role: 'Trainee in Charge · Endurance',
    note: 'Building Zone 2 mileage for a 10K alongside twice-weekly lower-body strength work.',
    schedule: 'Check-in: Sun 8:00 AM',
    img: '../images/trainee-leo.jpg',
  },
};

const byId = (id) => document.getElementById(id);
const store = {
  get: (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; }
    catch { return fallback; }
  },
  set: (key, val) => {
    try { val ? localStorage.setItem(key, JSON.stringify(val)) : localStorage.removeItem(key); }
    catch {}
  },
};

const storedRoster = store.get(ROSTER_KEY, null);
const state = {
  goalFilter: 'all',
  searchQuery: '',
  planCategory: 'Workout',
  pendingImageData: '',
  activeTrainees: Array.isArray(storedRoster) ? storedRoster : ['jordan', 'sara'],
  savedPlans: store.get(PLANS_KEY, []),
  trackFilter: 'all',
  trackSearch: '',
  coachFeedback: store.get(FEEDBACK_KEY, {}),
};

function syncSessionInfo() {
  const user = store.get(SESSION_KEY, null);
  if (!user) return;
  const nameEl = byId('trainer-name');
  const specEl = byId('stat-specialty');
  if (nameEl && user.name) nameEl.textContent = user.name;
  if (specEl && user.goal && GOAL_LABELS[user.goal]) specEl.textContent = GOAL_LABELS[user.goal];
}

function buildTraineeNetworkCard(id) {
  const info = TRAINEE_INFO[id];
  if (!info) return null;

  const article = document.createElement('article');
  article.className = 'trainer-card trainer-card-active';
  article.dataset.networkCard = id;

  const head = document.createElement('div');
  head.className = 'trainer-card-head';

  const avatar = document.createElement('div');
  avatar.className = 'trainer-avatar-frame';
  const img = document.createElement('img');
  img.src = info.img;
  img.alt = `Portrait of ${info.name}`;
  img.className = 'media-cover js-resilient-img';
  img.dataset.fallbackLabel = info.name;
  avatar.appendChild(img);

  const headText = document.createElement('div');
  const name = document.createElement('h3');
  name.className = 'card-title';
  name.textContent = info.name;
  const meta = document.createElement('p');
  meta.className = 'trainer-meta';
  meta.textContent = info.role;
  const sub = document.createElement('p');
  sub.className = 'trainer-submeta';
  sub.textContent = 'Connected · Free Community';
  headText.append(name, meta, sub);
  head.append(avatar, headText);

  const note = document.createElement('p');
  note.className = 'card-copy';
  note.textContent = info.note;

  const foot = document.createElement('div');
  foot.className = 'trainer-card-foot';
  const sched = document.createElement('span');
  sched.className = 'trainer-availability font-mono';
  sched.textContent = info.schedule;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn-outline btn-sm';
  btn.dataset.removeTrainee = id;
  btn.textContent = 'Remove';
  foot.append(sched, btn);

  article.append(head, note, foot);
  return article;
}

function renderTraineeNetwork() {
  const networkGrid = byId('network-grid');
  if (!networkGrid) return;
  networkGrid.innerHTML = '';

  state.activeTrainees.forEach((id) => {
    const card = buildTraineeNetworkCard(id);
    if (card) networkGrid.appendChild(card);
  });

  byId('network-empty')?.classList.toggle('is-hidden', state.activeTrainees.length > 0);
}

function syncPlanTraineeOptions() {
  const select = byId('plan-trainee');
  if (!(select instanceof HTMLSelectElement)) return;

  const previousValue = select.value;
  const acceptedTrainees = state.activeTrainees
    .map((id) => ({ id, info: TRAINEE_INFO[id] }))
    .filter((entry) => Boolean(entry.info));

  select.innerHTML = '';

  if (acceptedTrainees.length === 0) {
    const emptyOpt = document.createElement('option');
    emptyOpt.value = '';
    emptyOpt.textContent = 'No accepted trainees yet';
    select.appendChild(emptyOpt);
    select.disabled = true;
    return;
  }

  select.disabled = false;

  const allOpt = document.createElement('option');
  allOpt.value = 'All Active Trainees';
  allOpt.textContent = 'All Active Trainees';
  select.appendChild(allOpt);

  acceptedTrainees.forEach(({ info }) => {
    const opt = document.createElement('option');
    opt.value = info.name;
    opt.textContent = info.name;
    select.appendChild(opt);
  });

  const validValues = [...select.options].map((o) => o.value);
  select.value = validValues.includes(previousValue) ? previousValue : 'All Active Trainees';
}

function syncTraineeDirectory() {
  const cards = document.querySelectorAll('#trainee-grid .trainer-card');
  let visibleCount = 0;

  cards.forEach((card) => {
    if (!(card instanceof HTMLElement)) return;
    const goal = card.dataset.goal || '';
    const searchable = (card.dataset.search || '').toLowerCase();
    const matchesGoal = state.goalFilter === 'all' || goal === state.goalFilter;
    const matchesText = !state.searchQuery || searchable.includes(state.searchQuery);
    const show = matchesGoal && matchesText;
    card.classList.toggle('is-hidden', !show);
    if (show) visibleCount += 1;

    const traineeId = card.dataset.traineeId || '';
    const btn = card.querySelector('[data-accept-trainee]');
    if (btn instanceof HTMLButtonElement) {
      const accepted = state.activeTrainees.includes(traineeId);
      btn.textContent = accepted ? 'In Network ✓' : 'Accept Trainee';
      btn.classList.toggle('btn-accent', !accepted);
      btn.classList.toggle('btn-matched', accepted);
    }
  });

  byId('trainee-empty')?.classList.toggle('is-hidden', visibleCount > 0);
  const statTrainees = byId('stat-trainees');
  if (statTrainees) statTrainees.textContent = String(state.activeTrainees.length);
  renderTraineeNetwork();
  syncPlanTraineeOptions();
}

function buildPlanElement(plan) {
  const article = document.createElement('article');
  article.className = 'progress-post-card';
  article.dataset.planId = plan.id;

  const top = document.createElement('div');
  top.className = 'progress-post-top';

  const meta = document.createElement('span');
  meta.className = 'progress-meta';
  meta.textContent = `${plan.category} · For ${plan.targetTrainee} · ${plan.dateLabel}`;
  top.appendChild(meta);

  if (plan.metric) {
    const metric = document.createElement('span');
    metric.className = 'progress-metric font-mono';
    metric.textContent = plan.metric;
    top.appendChild(metric);
  }

  const title = document.createElement('h4');
  title.className = 'card-title';
  title.textContent = plan.title;

  const note = document.createElement('p');
  note.className = 'card-copy';
  note.textContent = plan.note;

  article.append(top, title, note);

  if (plan.imageUrl) {
    const img = document.createElement('img');
    img.src = plan.imageUrl;
    img.alt = plan.title;
    img.className = 'progress-post-image';
    article.appendChild(img);
  }

  const actions = document.createElement('div');
  actions.className = 'progress-post-actions';
  const assignedLabel = document.createElement('span');
  assignedLabel.className = 'muted-note';
  assignedLabel.textContent = `Assigned to ${plan.targetTrainee}`;

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'remove-post-btn';
  removeBtn.dataset.removePlan = plan.id;
  removeBtn.textContent = 'Remove';
  actions.append(assignedLabel, removeBtn);

  article.appendChild(actions);
  return article;
}

function renderSavedPlans() {
  const feed = byId('plan-feed');
  if (!feed) return;
  feed.querySelectorAll('[data-plan-id]').forEach((el) => el.remove());

  [...state.savedPlans].reverse().forEach((plan) => {
    feed.prepend(buildPlanElement(plan));
  });

  const seedCount = feed.querySelectorAll('[data-seed-plan]').length;
  const statPlans = byId('stat-plans');
  if (statPlans) statPlans.textContent = String(seedCount + state.savedPlans.length);
}

function syncCategoryButtons() {
  document.querySelectorAll('#plan-category-switch [data-plan-cat]').forEach((btn) => {
    if (btn instanceof HTMLElement) {
      btn.classList.toggle('is-selected', btn.dataset.planCat === state.planCategory);
    }
  });
}

function clearPendingImage() {
  state.pendingImageData = '';
  const fileEl = byId('plan-image');
  const previewWrap = byId('plan-image-preview-wrap');
  const previewImg = byId('plan-image-preview');
  if (fileEl instanceof HTMLInputElement) fileEl.value = '';
  if (previewImg instanceof HTMLImageElement) previewImg.src = '';
  previewWrap?.classList.add('is-hidden');
}

function readCompressedImage(file, onDone) {
  const reader = new FileReader();
  reader.onload = () => {
    const raw = typeof reader.result === 'string' ? reader.result : '';
    if (!raw) return;
    const img = new Image();
    img.onload = () => {
      const maxWidth = 900;
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return onDone(raw);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      onDone(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = () => onDone(raw);
    img.src = raw;
  };
  reader.readAsDataURL(file);
}

function buildImportedTrackCard(post, traineeName) {
  const article = document.createElement('article');
  article.className = 'track-card';
  article.dataset.logId = post.id;
  article.dataset.importedLog = 'true';
  article.dataset.traineeKey = 'all';
  article.dataset.search = `${traineeName} ${post.category || ''} ${post.title || ''} ${post.note || ''} ${post.metric || ''}`.toLowerCase();

  const body = document.createElement('div');
  body.className = 'track-card-body';

  const head = document.createElement('div');
  head.className = 'track-trainee-head';

  const idWrap = document.createElement('div');
  idWrap.className = 'track-trainee-id';

  const avatar = document.createElement('div');
  avatar.className = 'track-avatar-sm';
  const img = document.createElement('img');
  img.src = '../images/trainee-jordan.jpg';
  img.alt = `Portrait of ${traineeName}`;
  img.className = 'media-cover js-resilient-img';
  img.dataset.fallbackLabel = traineeName;
  avatar.appendChild(img);

  const nameMeta = document.createElement('div');
  const name = document.createElement('p');
  name.className = 'track-trainee-name';
  name.textContent = traineeName;
  const meta = document.createElement('span');
  meta.className = 'progress-meta';
  meta.textContent = `${post.category || 'Workout'} · ${post.dateLabel || 'Recent'}`;
  nameMeta.append(name, meta);
  idWrap.append(avatar, nameMeta);
  head.appendChild(idWrap);

  if (post.metric) {
    const metric = document.createElement('span');
    metric.className = 'progress-metric font-mono';
    metric.textContent = post.metric;
    head.appendChild(metric);
  }

  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = post.title || 'Progress Update';

  const note = document.createElement('p');
  note.className = 'card-copy';
  note.textContent = post.note || '';

  body.append(head, title, note);

  if (post.imageUrl) {
    const postImg = document.createElement('img');
    postImg.src = post.imageUrl;
    postImg.alt = post.title || 'Trainee progress photo';
    postImg.className = 'progress-post-image';
    body.appendChild(postImg);
  }

  const feedbackBox = document.createElement('div');
  feedbackBox.className = 'coach-feedback-box';

  const form = document.createElement('form');
  form.className = 'coach-feedback-form';
  form.dataset.feedbackForm = post.id;

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'field-input';
  input.placeholder = 'Write coach feedback or next target...';
  input.setAttribute('aria-label', `Coach feedback for ${traineeName}`);

  const saveBtn = document.createElement('button');
  saveBtn.type = 'submit';
  saveBtn.className = 'btn btn-dark btn-sm';
  saveBtn.textContent = 'Send Note';

  form.append(input, saveBtn);
  feedbackBox.appendChild(form);
  article.append(body, feedbackBox);
  return article;
}

function syncImportedTraineeLogs() {
  const grid = byId('track-progress-grid');
  if (!grid) return;
  grid.querySelectorAll('[data-imported-log]').forEach((el) => el.remove());

  const traineeSaved = store.get(TRAINEE_POSTS_KEY, []);
  if (!Array.isArray(traineeSaved) || traineeSaved.length === 0) return;

  const sessionUser = store.get(SESSION_KEY, null);
  const traineeName = sessionUser && sessionUser.name ? sessionUser.name : 'Alex Rivera';

  [...traineeSaved].reverse().forEach((post) => {
    grid.prepend(buildImportedTrackCard(post, traineeName));
  });
}

function syncTrackFeedbackAndFilters() {
  const grid = byId('track-progress-grid');
  if (!grid) return;

  let visibleCount = 0;
  grid.querySelectorAll('.track-card').forEach((card) => {
    if (!(card instanceof HTMLElement)) return;
    const logId = card.dataset.logId || '';
    const traineeKey = card.dataset.traineeKey || '';
    const searchable = (card.dataset.search || card.textContent || '').toLowerCase();

    const matchesTrainee = state.trackFilter === 'all' || traineeKey === 'all' || traineeKey === state.trackFilter;
    const matchesSearch = !state.trackSearch || searchable.includes(state.trackSearch);
    const show = matchesTrainee && matchesSearch;
    card.classList.toggle('is-hidden', !show);
    if (show) visibleCount += 1;

    const feedbackBox = card.querySelector('.coach-feedback-box');
    const form = card.querySelector('.coach-feedback-form');
    if (feedbackBox && form) {
      feedbackBox.querySelector('.coach-reply-saved')?.remove();
      const savedText = state.coachFeedback[logId];
      const input = form.querySelector('input');
      const btn = form.querySelector('button');

      if (savedText) {
        const savedBlock = document.createElement('div');
        savedBlock.className = 'coach-reply-saved';
        const label = document.createElement('span');
        label.className = 'coach-reply-label';
        label.textContent = 'Your Coach Note';
        savedBlock.append(label, document.createTextNode(savedText));
        feedbackBox.insertBefore(savedBlock, form);

        if (input instanceof HTMLInputElement) {
          input.value = savedText;
          input.placeholder = 'Update coach feedback...';
        }
        if (btn instanceof HTMLButtonElement) {
          btn.className = 'btn btn-outline btn-sm';
          btn.textContent = 'Update';
        }
      } else {
        if (input instanceof HTMLInputElement) {
          input.placeholder = 'Write coach feedback or next target...';
        }
        if (btn instanceof HTMLButtonElement) {
          btn.className = 'btn btn-dark btn-sm';
          btn.textContent = 'Send Note';
        }
      }
    }
  });

  byId('track-empty')?.classList.toggle('is-hidden', visibleCount > 0);
}

function init() {
  syncSessionInfo();

  ['logout-link', 'footer-logout-link'].forEach((id) => {
    byId(id)?.addEventListener('click', (e) => {
      e.preventDefault();
      store.set(SESSION_KEY, null);
      window.location.href = '../HOMEPAGE.html';
    });
  });

  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.classList.contains('js-resilient-img')) return;
    const rawSrc = img.getAttribute('src') || '';
    if (!img.dataset.retriedAltPath && rawSrc.startsWith('images/')) {
      img.dataset.retriedAltPath = '1';
      img.src = `../${rawSrc}`;
      return;
    }
    const fb = document.createElement('div');
    fb.className = 'img-fallback';
    fb.textContent = img.dataset.fallbackLabel || img.alt || 'TheGymBros';
    img.parentElement?.replaceChild(fb, img);
  }, true);

  syncTraineeDirectory();
  syncCategoryButtons();
  renderSavedPlans();
  syncImportedTraineeLogs();
  syncTrackFeedbackAndFilters();

  const backToTopBtn = byId('back-to-top');
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      backToTopBtn.classList.toggle('is-visible', window.scrollY > 250);
    };

    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  byId('trainee-search')?.addEventListener('input', (e) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    state.searchQuery = e.target.value.trim().toLowerCase();
    syncTraineeDirectory();
  });

  byId('progress-search')?.addEventListener('input', (e) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    state.trackSearch = e.target.value.trim().toLowerCase();
    syncTrackFeedbackAndFilters();
  });

  byId('plan-image')?.addEventListener('change', (e) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    const file = e.target.files?.[0];
    if (!file) { clearPendingImage(); return; }
    readCompressedImage(file, (dataUrl) => {
      state.pendingImageData = dataUrl;
      const previewWrap = byId('plan-image-preview-wrap');
      const previewImg = byId('plan-image-preview');
      if (previewImg instanceof HTMLImageElement) previewImg.src = dataUrl;
      previewWrap?.classList.remove('is-hidden');
    });
  });

  byId('clear-plan-image')?.addEventListener('click', clearPendingImage);

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const btn = target.closest('button');
    if (!(btn instanceof HTMLButtonElement)) return;

    if (btn.dataset.goalFilter) {
      state.goalFilter = btn.dataset.goalFilter;
      document.querySelectorAll('#trainee-goal-filter [data-goal-filter]').forEach((tab) => {
        if (!(tab instanceof HTMLElement)) return;
        const active = tab.dataset.goalFilter === state.goalFilter;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      syncTraineeDirectory();
    } else if (btn.id === 'reset-trainee-filters') {
      state.goalFilter = 'all';
      state.searchQuery = '';
      const input = byId('trainee-search');
      if (input instanceof HTMLInputElement) input.value = '';
      document.querySelectorAll('#trainee-goal-filter [data-goal-filter]').forEach((tab) => {
        if (!(tab instanceof HTMLElement)) return;
        const active = tab.dataset.goalFilter === 'all';
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      syncTraineeDirectory();
    } else if (btn.dataset.acceptTrainee) {
      const id = btn.dataset.acceptTrainee;
      const exists = state.activeTrainees.includes(id);
      state.activeTrainees = exists
        ? state.activeTrainees.filter((item) => item !== id)
        : [...state.activeTrainees, id];
      store.set(ROSTER_KEY, state.activeTrainees);
      syncTraineeDirectory();
    } else if (btn.dataset.removeTrainee) {
      const id = btn.dataset.removeTrainee;
      state.activeTrainees = state.activeTrainees.filter((item) => item !== id);
      store.set(ROSTER_KEY, state.activeTrainees);
      syncTraineeDirectory();
    } else if (btn.dataset.planCat) {
      state.planCategory = btn.dataset.planCat;
      syncCategoryButtons();
    } else if (btn.dataset.removePlan) {
      const id = btn.dataset.removePlan;
      state.savedPlans = state.savedPlans.filter((p) => p.id !== id);
      store.set(PLANS_KEY, state.savedPlans);
      renderSavedPlans();
    } else if (btn.dataset.trackFilter) {
      state.trackFilter = btn.dataset.trackFilter;
      document.querySelectorAll('#progress-trainee-filter [data-track-filter]').forEach((tab) => {
        if (!(tab instanceof HTMLElement)) return;
        const active = tab.dataset.trackFilter === state.trackFilter;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      syncTrackFeedbackAndFilters();
    } else if (btn.id === 'reset-track-filters') {
      state.trackFilter = 'all';
      state.trackSearch = '';
      const input = byId('progress-search');
      if (input instanceof HTMLInputElement) input.value = '';
      document.querySelectorAll('#progress-trainee-filter [data-track-filter]').forEach((tab) => {
        if (!(tab instanceof HTMLElement)) return;
        const active = tab.dataset.trackFilter === 'all';
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      syncTrackFeedbackAndFilters();
    }
  });

  byId('plan-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const traineeEl = byId('plan-trainee');
    const titleEl = byId('plan-title');
    const metricEl = byId('plan-metric');
    const noteEl = byId('plan-note');
    const errEl = byId('plan-error');
    if (
      !(traineeEl instanceof HTMLSelectElement) ||
      !(titleEl instanceof HTMLInputElement) ||
      !(metricEl instanceof HTMLInputElement) ||
      !(noteEl instanceof HTMLTextAreaElement)
    ) return;

    const targetTrainee = traineeEl.value;
    const title = titleEl.value.trim();
    const metric = metricEl.value.trim();
    const note = noteEl.value.trim();

    if (!targetTrainee) {
      if (errEl) { errEl.textContent = 'Accept at least one trainee first before assigning a plan.'; errEl.classList.remove('is-hidden'); }
      return;
    }
    if (title.length < 3) {
      if (errEl) { errEl.textContent = 'Please add a short headline for the workout plan.'; errEl.classList.remove('is-hidden'); }
      return;
    }
    if (note.length < 4) {
      if (errEl) { errEl.textContent = 'Please enter exercises, sets, or coaching suggestions.'; errEl.classList.remove('is-hidden'); }
      return;
    }

    errEl?.classList.add('is-hidden');
    const newPlan = {
      id: `plan-${Date.now()}`,
      category: state.planCategory,
      targetTrainee,
      title,
      metric,
      note,
      imageUrl: state.pendingImageData,
      dateLabel: 'Just now',
    };
    state.savedPlans.unshift(newPlan);
    store.set(PLANS_KEY, state.savedPlans);
    renderSavedPlans();

    titleEl.value = '';
    metricEl.value = '';
    noteEl.value = '';
    clearPendingImage();
  });

  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement) || !form.dataset.feedbackForm) return;
    e.preventDefault();
    const logId = form.dataset.feedbackForm;
    const input = form.querySelector('input');
    if (!(input instanceof HTMLInputElement)) return;
    const text = input.value.trim();
    if (!text) {
      delete state.coachFeedback[logId];
    } else {
      state.coachFeedback[logId] = text;
    }
    store.set(FEEDBACK_KEY, state.coachFeedback);
    syncTrackFeedbackAndFilters();
  });
}

document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();