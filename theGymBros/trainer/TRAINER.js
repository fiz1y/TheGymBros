const GOAL_LABELS = { 'fat-loss': 'Fat Loss', muscle: 'Muscle & Strength', endurance: 'Endurance' };
const USERS_KEY = 'thegymbros_users_v3';
const SESSION_KEY = 'thegymbros_session_v3';
const PLANS_KEY = 'thegymbros_trainer_plans_v3';
const POSTS_KEY = 'thegymbros_progress_v3';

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

const state = {
  goalFilter: 'all',
  clientQuery: '',
  planCategory: 'Workout',
  pendingImageData: '',
  pendingAvatarData: '',
  trackClientFilter: 'all',
  trackQuery: '',
};

function getFallbackAvatar(name) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=eae8e2&color=141517`;
}

function getAllUsers() {
  return store.get(USERS_KEY, []);
}

function getUserById(userId) {
  return getAllUsers().find((u) => u.id === userId) || null;
}

function getClients() {
  return getAllUsers().filter((u) => u.role === 'client');
}

function requireTrainerSession() {
  const session = store.get(SESSION_KEY, null);
  if (!session) {
    window.location.href = '../HOMEPAGE.html';
    return null;
  }
  if (session.role !== 'trainer') {
    window.location.href = '../trainee/TRAINEE.html';
    return null;
  }
  return getUserById(session.id) || session;
}

function syncTrainerProfileUI(trainer) {
  const nameEl = byId('trainer-name');
  const avatarEl = byId('header-avatar');
  if (nameEl) nameEl.textContent = trainer.name.split(' ').slice(0, 2).join(' ');
  if (avatarEl instanceof HTMLImageElement) {
    avatarEl.src = trainer.avatarUrl ? `../${trainer.avatarUrl.replace(/^\.\.\//, '')}` : getFallbackAvatar(trainer.name);
    if (trainer.avatarUrl?.startsWith('data:')) avatarEl.src = trainer.avatarUrl;
  }
}

function populateClientDropdowns() {
  const clients = getClients();
  if (byId('stat-clients')) byId('stat-clients').textContent = String(clients.length);

  const planSelect = byId('plan-client');
  if (planSelect instanceof HTMLSelectElement) {
    const prev = planSelect.value;
    planSelect.innerHTML = '<option value="all">All Clients (Broadcast Plan)</option>';
    clients.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.name} (${GOAL_LABELS[c.goal] || 'Fitness'})`;
      planSelect.appendChild(opt);
    });
    if (prev) planSelect.value = prev;
  }

  const trackSelect = byId('progress-client-filter');
  if (trackSelect instanceof HTMLSelectElement) {
    const prev = trackSelect.value;
    trackSelect.innerHTML = '<option value="all">All Clients</option>';
    clients.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.name;
      trackSelect.appendChild(opt);
    });
    if (prev) trackSelect.value = prev;
  }
}

function resolveAvatarPath(url, name) {
  if (!url) return getFallbackAvatar(name);
  if (url.startsWith('data:') || url.startsWith('http')) return url;
  return `../${url.replace(/^\.\.\//, '')}`;
}

function renderClients() {
  const grid = byId('client-grid');
  const empty = byId('client-empty');
  if (!grid) return;

  const q = state.clientQuery.trim().toLowerCase();
  const filtered = getClients().filter((c) => {
    const matchesGoal = state.goalFilter === 'all' || c.goal === state.goalFilter;
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      (c.handle || '').toLowerCase().includes(q) ||
      (GOAL_LABELS[c.goal] || '').toLowerCase().includes(q);
    return matchesGoal && matchesQuery;
  });

  grid.innerHTML = '';
  filtered.forEach((client) => {
    const card = document.createElement('article');
    card.className = 'trainer-card';

    const head = document.createElement('div');
    head.className = 'trainer-card-head';

    const avatarFrame = document.createElement('div');
    avatarFrame.className = 'trainer-avatar-frame';
    const img = document.createElement('img');
    img.src = resolveAvatarPath(client.avatarUrl, client.name);
    img.alt = client.name;
    img.className = 'media-cover';
    avatarFrame.appendChild(img);

    const info = document.createElement('div');
    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = client.name;

    const meta = document.createElement('p');
    meta.className = 'trainer-meta';
    meta.textContent = `Goal: ${GOAL_LABELS[client.goal] || 'General Fitness'}`;

    const sub = document.createElement('p');
    sub.className = 'trainer-submeta';
    sub.textContent = `${client.handle || '@client'} · ${client.email}`;

    info.append(title, meta, sub);
    head.append(avatarFrame, info);

    const bio = document.createElement('p');
    bio.className = 'card-copy';
    bio.textContent = client.bio || 'Active client coached by Personal Trainer Aliff Amjad.';

    const foot = document.createElement('div');
    foot.className = 'trainer-card-foot';

    const postCount = store.get(POSTS_KEY, []).filter((p) => p.authorId === client.id).length;
    const badge = document.createElement('span');
    badge.className = 'trainer-availability font-mono';
    badge.textContent = `${postCount} progress logs`;

    const assignBtn = document.createElement('button');
    assignBtn.type = 'button';
    assignBtn.className = 'btn btn-dark btn-sm';
    assignBtn.dataset.assignClient = client.id;
    assignBtn.textContent = 'Assign Plan';

    foot.append(badge, assignBtn);
    card.append(head, bio, foot);
    grid.appendChild(card);
  });

  empty?.classList.toggle('is-hidden', filtered.length > 0);
}

function renderPlans() {
  const feed = byId('plan-feed');
  if (!feed) return;
  const plans = store.get(PLANS_KEY, []);
  if (byId('stat-plans')) byId('stat-plans').textContent = String(plans.length);

  feed.innerHTML = '';
  plans.forEach((plan) => {
    const card = document.createElement('article');
    card.className = 'progress-post-card';

    const top = document.createElement('div');
    top.className = 'progress-post-top';

    const meta = document.createElement('span');
    meta.className = 'progress-meta';
    meta.textContent = `${plan.category} · For ${plan.targetClientName} · ${plan.dateLabel}`;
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

    card.append(top, title, note);

    if (plan.imageUrl) {
      const img = document.createElement('img');
      img.src = plan.imageUrl;
      img.alt = plan.title;
      img.className = 'progress-post-image';
      card.appendChild(img);
    }

    const actions = document.createElement('div');
    actions.className = 'progress-post-actions';
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'remove-post-btn';
    delBtn.dataset.deletePlan = plan.id;
    delBtn.textContent = 'Remove Plan';
    actions.appendChild(delBtn);
    card.appendChild(actions);

    feed.appendChild(card);
  });
}

function renderClientProgress(trainer) {
  const grid = byId('track-progress-grid');
  const empty = byId('track-empty');
  if (!grid) return;

  const q = state.trackQuery.trim().toLowerCase();
  const allPosts = store.get(POSTS_KEY, []);

  const filtered = allPosts.filter((post) => {
    const author = getUserById(post.authorId) || { name: 'Client' };
    const matchesClient = state.trackClientFilter === 'all' || post.authorId === state.trackClientFilter;
    const matchesQuery =
      !q ||
      author.name.toLowerCase().includes(q) ||
      post.title.toLowerCase().includes(q) ||
      post.note.toLowerCase().includes(q);
    return matchesClient && matchesQuery;
  });

  grid.innerHTML = '';
  filtered.forEach((post) => {
    const author = getUserById(post.authorId) || { name: 'Client', handle: '@client', avatarUrl: '' };

    const card = document.createElement('article');
    card.className = 'track-card';

    const body = document.createElement('div');
    body.className = 'track-card-body';

    const head = document.createElement('div');
    head.className = 'track-trainee-head';

    const idWrap = document.createElement('div');
    idWrap.className = 'track-trainee-id';

    const avatarFrame = document.createElement('div');
    avatarFrame.className = 'track-avatar-sm';
    const img = document.createElement('img');
    img.src = resolveAvatarPath(author.avatarUrl, author.name);
    img.alt = author.name;
    img.className = 'media-cover';
    avatarFrame.appendChild(img);

    const nameBlock = document.createElement('div');
    const nameEl = document.createElement('p');
    nameEl.className = 'track-trainee-name';
    nameEl.textContent = `${author.name} (${author.handle || '@client'})`;

    const metaEl = document.createElement('span');
    metaEl.className = 'progress-meta';
    metaEl.textContent = `${post.category} · ${post.dateLabel}${post.status ? ` · ${post.status}` : ''}`;

    nameBlock.append(nameEl, metaEl);
    idWrap.append(avatarFrame, nameBlock);
    head.appendChild(idWrap);

    if (post.metric) {
      const metric = document.createElement('span');
      metric.className = 'progress-metric font-mono';
      metric.textContent = post.metric;
      head.appendChild(metric);
    }

    const title = document.createElement('h4');
    title.className = 'card-title';
    title.textContent = post.title;

    const note = document.createElement('p');
    note.className = 'card-copy';
    note.textContent = post.note;

    body.append(head, title, note);

    if (post.imageUrl) {
      const postImg = document.createElement('img');
      postImg.src = post.imageUrl;
      postImg.alt = post.title;
      postImg.className = 'progress-post-image';
      body.appendChild(postImg);
    }

    const feedbackBox = document.createElement('div');
    feedbackBox.className = 'coach-feedback-box';

    const comments = Array.isArray(post.comments) ? post.comments : [];
    comments.forEach((c) => {
      const cAuthor = getUserById(c.authorId) || { name: 'Member', role: 'client' };
      const replyDiv = document.createElement('div');
      replyDiv.className = 'coach-reply-saved';

      const label = document.createElement('span');
      label.className = 'coach-reply-label';
      label.textContent = cAuthor.role === 'trainer' ? `Coach ${cAuthor.name} · Suggestion` : `${cAuthor.name} · Comment`;

      const textP = document.createElement('span');
      textP.textContent = c.text;

      replyDiv.append(label, textP);
      feedbackBox.appendChild(replyDiv);
    });

    const form = document.createElement('form');
    form.className = 'coach-feedback-form';
    form.dataset.coachReplyPost = post.id;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'field-input';
    input.placeholder = `Reply as Coach ${trainer.name.split(' ')[0]}...`;

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-dark btn-sm';
    submitBtn.textContent = 'Send';

    form.append(input, submitBtn);
    feedbackBox.appendChild(form);

    card.append(body, feedbackBox);
    grid.appendChild(card);
  });

  empty?.classList.toggle('is-hidden', filtered.length > 0);
}

function readCompressedImage(file, maxWidth, onDone) {
  const reader = new FileReader();
  reader.onload = () => {
    const raw = typeof reader.result === 'string' ? reader.result : '';
    if (!raw) return;
    const img = new Image();
    img.onload = () => {
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return onDone(raw);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      onDone(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = () => onDone(raw);
    img.src = raw;
  };
  reader.readAsDataURL(file);
}

function clearPlanImage() {
  state.pendingImageData = '';
  const fileEl = byId('plan-image');
  const wrapEl = byId('plan-image-preview-wrap');
  const prevEl = byId('plan-image-preview');
  if (fileEl instanceof HTMLInputElement) fileEl.value = '';
  if (prevEl instanceof HTMLImageElement) prevEl.src = '';
  wrapEl?.classList.add('is-hidden');
}

function init() {
  let activeTrainer = requireTrainerSession();
  if (!activeTrainer) return;

  ['logout-link', 'footer-logout-link'].forEach((id) => {
    byId(id)?.addEventListener('click', (e) => {
      e.preventDefault();
      store.set(SESSION_KEY, null);
      window.location.href = '../HOMEPAGE.html';
    });
  });

  syncTrainerProfileUI(activeTrainer);
  populateClientDropdowns();
  renderClients();
  renderPlans();
  renderClientProgress(activeTrainer);

  const backToTopBtn = byId('back-to-top');
  if (backToTopBtn) {
    const toggleTop = () => backToTopBtn.classList.toggle('is-visible', window.scrollY > 250);
    window.addEventListener('scroll', toggleTop, { passive: true });
    toggleTop();
    backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Coach profile modal
  byId('open-profile-modal')?.addEventListener('click', () => {
    activeTrainer = requireTrainerSession();
    if (!activeTrainer) return;
    state.pendingAvatarData = activeTrainer.avatarUrl || '';
    const prevImg = byId('profile-preview-img');
    const nameInput = byId('profile-name-input');
    const bioInput = byId('profile-bio-input');
    if (prevImg instanceof HTMLImageElement) prevImg.src = resolveAvatarPath(activeTrainer.avatarUrl, activeTrainer.name);
    if (nameInput instanceof HTMLInputElement) nameInput.value = activeTrainer.name;
    if (bioInput instanceof HTMLTextAreaElement) bioInput.value = activeTrainer.bio || '';
    byId('profile-modal')?.classList.remove('is-hidden');
  });

  const closeProfile = () => byId('profile-modal')?.classList.add('is-hidden');
  byId('close-profile-modal')?.addEventListener('click', closeProfile);
  byId('cancel-profile-btn')?.addEventListener('click', closeProfile);

  byId('profile-avatar-input')?.addEventListener('change', (e) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    const file = e.target.files?.[0];
    if (!file) return;
    readCompressedImage(file, 240, (dataUrl) => {
      state.pendingAvatarData = dataUrl;
      const prevImg = byId('profile-preview-img');
      if (prevImg instanceof HTMLImageElement) prevImg.src = dataUrl;
    });
  });

  byId('profile-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = byId('profile-name-input');
    const bioInput = byId('profile-bio-input');
    if (!(nameInput instanceof HTMLInputElement) || !(bioInput instanceof HTMLTextAreaElement)) return;

    const users = getAllUsers();
    const idx = users.findIndex((u) => u.id === activeTrainer.id);
    if (idx !== -1) {
      users[idx] = {
        ...users[idx],
        name: nameInput.value.trim() || activeTrainer.name,
        bio: bioInput.value.trim(),
        avatarUrl: state.pendingAvatarData,
      };
      store.set(USERS_KEY, users);
      const { password, ...cleanSession } = users[idx];
      store.set(SESSION_KEY, cleanSession);
      activeTrainer = users[idx];
    }

    closeProfile();
    syncTrainerProfileUI(activeTrainer);
    renderClientProgress(activeTrainer);
  });

  // Plan image upload
  byId('plan-image')?.addEventListener('change', (e) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    const file = e.target.files?.[0];
    if (!file) { clearPlanImage(); return; }
    readCompressedImage(file, 800, (dataUrl) => {
      state.pendingImageData = dataUrl;
      const prevImg = byId('plan-image-preview');
      if (prevImg instanceof HTMLImageElement) prevImg.src = dataUrl;
      byId('plan-image-preview-wrap')?.classList.remove('is-hidden');
    });
  });
  byId('clear-plan-image')?.addEventListener('click', clearPlanImage);

  // Filters & clicks
  byId('client-search')?.addEventListener('input', (e) => {
    if (e.target instanceof HTMLInputElement) {
      state.clientQuery = e.target.value;
      renderClients();
    }
  });

  byId('reset-client-filters')?.addEventListener('click', () => {
    state.goalFilter = 'all';
    state.clientQuery = '';
    const searchEl = byId('client-search');
    if (searchEl instanceof HTMLInputElement) searchEl.value = '';
    document.querySelectorAll('#client-goal-filter [data-goal-filter]').forEach((btn) => {
      if (btn instanceof HTMLElement) btn.classList.toggle('is-active', btn.dataset.goalFilter === 'all');
    });
    renderClients();
  });

  byId('progress-client-filter')?.addEventListener('change', (e) => {
    if (e.target instanceof HTMLSelectElement) {
      state.trackClientFilter = e.target.value;
      renderClientProgress(activeTrainer);
    }
  });

  byId('progress-search')?.addEventListener('input', (e) => {
    if (e.target instanceof HTMLInputElement) {
      state.trackQuery = e.target.value;
      renderClientProgress(activeTrainer);
    }
  });

  byId('reset-track-filters')?.addEventListener('click', () => {
    state.trackClientFilter = 'all';
    state.trackQuery = '';
    const sel = byId('progress-client-filter');
    const inp = byId('progress-search');
    if (sel instanceof HTMLSelectElement) sel.value = 'all';
    if (inp instanceof HTMLInputElement) inp.value = '';
    renderClientProgress(activeTrainer);
  });

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest('button');
    if (!(btn instanceof HTMLButtonElement)) return;

    if (btn.dataset.goalFilter) {
      state.goalFilter = btn.dataset.goalFilter;
      document.querySelectorAll('#client-goal-filter [data-goal-filter]').forEach((b) => {
        if (b instanceof HTMLElement) b.classList.toggle('is-active', b.dataset.goalFilter === state.goalFilter);
      });
      renderClients();
    } else if (btn.dataset.planCat) {
      state.planCategory = btn.dataset.planCat;
      document.querySelectorAll('#plan-category-switch [data-plan-cat]').forEach((b) => {
        if (b instanceof HTMLElement) b.classList.toggle('is-selected', b.dataset.planCat === state.planCategory);
      });
    } else if (btn.dataset.assignClient) {
      const sel = byId('plan-client');
      if (sel instanceof HTMLSelectElement) sel.value = btn.dataset.assignClient;
      byId('workout-plan')?.scrollIntoView({ behavior: 'smooth' });
    } else if (btn.dataset.deletePlan) {
      const planId = btn.dataset.deletePlan;
      const plans = store.get(PLANS_KEY, []).filter((p) => p.id !== planId);
      store.set(PLANS_KEY, plans);
      renderPlans();
    }
  });

  // Publish plan
  byId('plan-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const clientSel = byId('plan-client');
    const titleEl = byId('plan-title');
    const metricEl = byId('plan-metric');
    const noteEl = byId('plan-note');
    const errEl = byId('plan-error');
    if (!(clientSel instanceof HTMLSelectElement) || !(titleEl instanceof HTMLInputElement) || !(metricEl instanceof HTMLInputElement) || !(noteEl instanceof HTMLTextAreaElement)) return;

    const title = titleEl.value.trim();
    const metric = metricEl.value.trim();
    const note = noteEl.value.trim();

    if (title.length < 3) {
      if (errEl) { errEl.textContent = 'Please add a short headline for the plan.'; errEl.classList.remove('is-hidden'); }
      return;
    }
    if (note.length < 4) {
      if (errEl) { errEl.textContent = 'Please enter exercises, sets/reps, or diet notes.'; errEl.classList.remove('is-hidden'); }
      return;
    }

    errEl?.classList.add('is-hidden');
    const targetClientId = clientSel.value;
    const targetClient = targetClientId === 'all' ? null : getUserById(targetClientId);

    const plans = store.get(PLANS_KEY, []);
    plans.unshift({
      id: `plan-${Date.now()}`,
      category: state.planCategory,
      targetClientId,
      targetClientName: targetClient ? targetClient.name : 'All Clients',
      title,
      metric,
      note,
      imageUrl: state.pendingImageData,
      dateLabel: 'Just now',
    });
    store.set(PLANS_KEY, plans);
    renderPlans();

    titleEl.value = '';
    metricEl.value = '';
    noteEl.value = '';
    clearPlanImage();
  });

  // Coach reply on client progress
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement) || !form.dataset.coachReplyPost) return;
    e.preventDefault();
    const postId = form.dataset.coachReplyPost;
    const input = form.querySelector('input');
    if (!(input instanceof HTMLInputElement)) return;
    const text = input.value.trim();
    if (!text) return;

    const posts = store.get(POSTS_KEY, []);
    const post = posts.find((p) => p.id === postId);
    if (post) {
      if (!Array.isArray(post.comments)) post.comments = [];
      post.comments.push({
        id: `comment-${Date.now()}`,
        authorId: activeTrainer.id,
        text,
        dateLabel: 'Just now',
      });
      store.set(POSTS_KEY, posts);
      renderClientProgress(activeTrainer);
    }
  });
}

document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();