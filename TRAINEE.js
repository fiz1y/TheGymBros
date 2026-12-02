const GOAL_LABELS = { 'fat-loss': 'Fat Loss', muscle: 'Muscle & Strength', endurance: 'Endurance' };
const SESSION_KEY = 'thegymbros_session_v2';
const REQUESTS_KEY = 'thegymbros_requests_v1';
const POSTS_KEY = 'thegymbros_progress_v1';

const TRAINER_INFO = {
  alex: { name: 'Alex Carter', role: 'Trainer in Charge · Muscle', note: 'Guiding your current squat, bench press, and lat pulldown progression.', schedule: 'Next: Fri 6:00 PM', img: '../images/trainer-alex.jpg' },
  maya: { name: 'Maya Lin', role: 'Connected Trainer · Fat Loss', note: 'Supporting your daily calorie deficit, protein targets, and step goals.', schedule: 'Tue / Thu / Sat', img: '../images/trainer-maya.jpg' },
  dan: { name: 'Dan Reyes', role: 'Connected Trainer · Endurance', note: 'Helping pace your Zone 2 runs, intervals, and hydration routine.', schedule: 'Daily Mornings', img: '../images/trainer-dan.jpg' },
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

const storedNetwork = store.get(REQUESTS_KEY, null);
const state = {
  goalFilter: 'all',
  searchQuery: '',
  progressCategory: 'Workout',
  pendingImageData: '',
  requestedTrainers: Array.isArray(storedNetwork) ? storedNetwork : ['alex'],
  savedPosts: store.get(POSTS_KEY, []),
};

function requireTraineeSession() {
  const user = store.get(SESSION_KEY, null);
  if (!user) {
    window.location.href = '../HOMEPAGE.html';
    return null;
  }
  return user;
}

function syncSessionInfo(user) {
  if (!user) return;
  const nameEl = byId('trainee-name');
  const goalEl = byId('stat-goal');
  if (nameEl && user.name) nameEl.textContent = user.name;
  if (goalEl && user.goal && GOAL_LABELS[user.goal]) goalEl.textContent = GOAL_LABELS[user.goal];
}

function buildNetworkCard(id) {
  const info = TRAINER_INFO[id];
  if (!info) return null;

  const article = document.createElement('article');
  article.className = 'trainer-card';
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
  btn.dataset.disconnectTrainer = id;
  btn.textContent = 'Disconnect';
  foot.append(sched, btn);

  article.append(head, note, foot);
  return article;
}

function renderTrainerNetwork() {
  const networkGrid = byId('network-grid');
  if (!networkGrid) return;
  networkGrid.innerHTML = '';

  state.requestedTrainers.forEach((id) => {
    const card = buildNetworkCard(id);
    if (card) networkGrid.appendChild(card);
  });

  byId('network-empty')?.classList.toggle('is-hidden', state.requestedTrainers.length > 0);
}

function syncTrainerDirectory() {
  const cards = document.querySelectorAll('#trainer-grid .trainer-card');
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

    const trainerId = card.dataset.trainerId || '';
    const btn = card.querySelector('[data-match-trainer]');
    if (btn instanceof HTMLButtonElement) {
      const requested = state.requestedTrainers.includes(trainerId);
      btn.textContent = requested ? 'Connected ✓' : 'Request Match';
      btn.classList.toggle('btn-accent', !requested);
      btn.classList.toggle('btn-matched', requested);
    }
  });

  byId('trainer-empty')?.classList.toggle('is-hidden', visibleCount > 0);
  const reqStat = byId('stat-requests');
  if (reqStat) reqStat.textContent = String(state.requestedTrainers.length);
  renderTrainerNetwork();
}

function buildPostElement(post) {
  const article = document.createElement('article');
  article.className = 'progress-post-card';
  article.dataset.postId = post.id;

  const top = document.createElement('div');
  top.className = 'progress-post-top';

  const meta = document.createElement('span');
  meta.className = 'progress-meta';
  meta.textContent = `${post.category} · ${post.dateLabel}`;
  top.appendChild(meta);

  if (post.metric) {
    const metric = document.createElement('span');
    metric.className = 'progress-metric font-mono';
    metric.textContent = post.metric;
    top.appendChild(metric);
  }

  const title = document.createElement('h4');
  title.className = 'card-title';
  title.textContent = post.title;

  const note = document.createElement('p');
  note.className = 'card-copy';
  note.textContent = post.note;

  article.append(top, title, note);

  if (post.imageUrl) {
    const img = document.createElement('img');
    img.src = post.imageUrl;
    img.alt = post.title;
    img.className = 'progress-post-image';
    article.appendChild(img);
  }

  const actions = document.createElement('div');
  actions.className = 'progress-post-actions';
  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'remove-post-btn';
  removeBtn.dataset.removePost = post.id;
  removeBtn.textContent = 'Remove';
  actions.appendChild(removeBtn);

  article.appendChild(actions);
  return article;
}

function renderSavedPosts() {
  const feed = byId('progress-feed');
  if (!feed) return;
  feed.querySelectorAll('[data-post-id]').forEach((el) => el.remove());

  [...state.savedPosts].reverse().forEach((post) => {
    feed.prepend(buildPostElement(post));
  });

  const seedCount = feed.querySelectorAll('[data-seed-post]').length;
  const statPosts = byId('stat-posts');
  if (statPosts) statPosts.textContent = String(seedCount + state.savedPosts.length);
}

function syncCategoryButtons() {
  document.querySelectorAll('#progress-category-switch [data-progress-cat]').forEach((btn) => {
    if (btn instanceof HTMLElement) {
      btn.classList.toggle('is-selected', btn.dataset.progressCat === state.progressCategory);
    }
  });
}

function clearPendingImage() {
  state.pendingImageData = '';
  const fileEl = byId('progress-image');
  const previewWrap = byId('progress-image-preview-wrap');
  const previewImg = byId('progress-image-preview');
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

function init() {
  const activeUser = requireTraineeSession();
  if (!activeUser) return;

  // Logout links clear the session once cleanly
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
    const fb = document.createElement('div');
    fb.className = 'img-fallback';
    fb.textContent = img.dataset.fallbackLabel || img.alt || 'TheGymBros';
    img.parentElement?.replaceChild(fb, img);
  }, true);

  syncSessionInfo(activeUser);
  syncTrainerDirectory();
  syncCategoryButtons();
  renderSavedPosts();

  // Home button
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

  byId('trainer-search')?.addEventListener('input', (e) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    state.searchQuery = e.target.value.trim().toLowerCase();
    syncTrainerDirectory();
  });

  byId('progress-image')?.addEventListener('change', (e) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    const file = e.target.files?.[0];
    if (!file) { clearPendingImage(); return; }
    readCompressedImage(file, (dataUrl) => {
      state.pendingImageData = dataUrl;
      const previewWrap = byId('progress-image-preview-wrap');
      const previewImg = byId('progress-image-preview');
      if (previewImg instanceof HTMLImageElement) previewImg.src = dataUrl;
      previewWrap?.classList.remove('is-hidden');
    });
  });

  byId('clear-progress-image')?.addEventListener('click', clearPendingImage);

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const btn = target.closest('button');
    if (!(btn instanceof HTMLButtonElement)) return;

    if (btn.dataset.goalFilter) {
      state.goalFilter = btn.dataset.goalFilter;
      document.querySelectorAll('#trainer-goal-filter [data-goal-filter]').forEach((tab) => {
        if (!(tab instanceof HTMLElement)) return;
        const active = tab.dataset.goalFilter === state.goalFilter;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      syncTrainerDirectory();
    } else if (btn.id === 'reset-trainer-filters') {
      state.goalFilter = 'all';
      state.searchQuery = '';
      const input = byId('trainer-search');
      if (input instanceof HTMLInputElement) input.value = '';
      document.querySelectorAll('#trainer-goal-filter [data-goal-filter]').forEach((tab) => {
        if (!(tab instanceof HTMLElement)) return;
        const active = tab.dataset.goalFilter === 'all';
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      syncTrainerDirectory();
    } else if (btn.dataset.matchTrainer) {
      const id = btn.dataset.matchTrainer;
      const exists = state.requestedTrainers.includes(id);
      state.requestedTrainers = exists
        ? state.requestedTrainers.filter((item) => item !== id)
        : [...state.requestedTrainers, id];
      store.set(REQUESTS_KEY, state.requestedTrainers);
      syncTrainerDirectory();
    } else if (btn.dataset.disconnectTrainer) {
      const id = btn.dataset.disconnectTrainer;
      state.requestedTrainers = state.requestedTrainers.filter((item) => item !== id);
      store.set(REQUESTS_KEY, state.requestedTrainers);
      syncTrainerDirectory();
    } else if (btn.dataset.progressCat) {
      state.progressCategory = btn.dataset.progressCat;
      syncCategoryButtons();
    } else if (btn.dataset.removePost) {
      const id = btn.dataset.removePost;
      state.savedPosts = state.savedPosts.filter((p) => p.id !== id);
      store.set(POSTS_KEY, state.savedPosts);
      renderSavedPosts();
    }
  });

  byId('progress-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const titleEl = byId('progress-title');
    const metricEl = byId('progress-metric');
    const noteEl = byId('progress-note');
    const errEl = byId('progress-error');
    if (!(titleEl instanceof HTMLInputElement) || !(metricEl instanceof HTMLInputElement) || !(noteEl instanceof HTMLTextAreaElement)) return;

    const title = titleEl.value.trim();
    const metric = metricEl.value.trim();
    const note = noteEl.value.trim();

    if (title.length < 3) {
      if (errEl) { errEl.textContent = 'Please add a short headline for your progress.'; errEl.classList.remove('is-hidden'); }
      return;
    }
    if (note.length < 4) {
      if (errEl) { errEl.textContent = 'Please write a short note about your session.'; errEl.classList.remove('is-hidden'); }
      return;
    }

    errEl?.classList.add('is-hidden');
    const newPost = {
      id: `post-${Date.now()}`,
      category: state.progressCategory,
      title,
      metric,
      note,
      imageUrl: state.pendingImageData,
      dateLabel: 'Just now',
    };
    state.savedPosts.unshift(newPost);
    store.set(POSTS_KEY, state.savedPosts);
    renderSavedPosts();

    titleEl.value = '';
    metricEl.value = '';
    noteEl.value = '';
    clearPendingImage();
  });
}

document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();