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
  progressCategory: 'Workout',
  pendingImageData: '',
  pendingAvatarData: '',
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

function requireClientSession() {
  const session = store.get(SESSION_KEY, null);
  if (!session) {
    window.location.href = '../HOMEPAGE.html';
    return null;
  }
  if (session.role === 'trainer') {
    window.location.href = '../trainer/TRAINER.html';
    return null;
  }
  return getUserById(session.id) || session;
}

function syncProfileUI(user) {
  const nameEl = byId('client-name');
  const goalEl = byId('stat-goal');
  const avatarEl = byId('header-avatar');

  if (nameEl) nameEl.textContent = user.name;
  if (goalEl) goalEl.textContent = GOAL_LABELS[user.goal] || 'Muscle & Strength';
  if (avatarEl instanceof HTMLImageElement) {
    avatarEl.src = user.avatarUrl || getFallbackAvatar(user.name);
  }

  const amjad = getAllUsers().find((u) => u.role === 'trainer');
  if (amjad) {
    const coachName = byId('coach-amjad-name');
    const coachBio = byId('coach-amjad-bio');
    const coachImg = byId('coach-amjad-avatar');
    if (coachName) coachName.textContent = amjad.name;
    if (coachBio && amjad.bio) coachBio.textContent = amjad.bio;
    if (coachImg instanceof HTMLImageElement && amjad.avatarUrl) {
      coachImg.src = amjad.avatarUrl;
    }
  }
}

function renderAssignedPlans(user) {
  const listEl = byId('client-assigned-plans-list');
  const emptyEl = byId('client-plans-empty');
  const countEl = byId('stat-assigned-plans');
  if (!listEl) return;

  const allPlans = store.get(PLANS_KEY, []);
  const myPlans = allPlans.filter(
    (p) => p.targetClientId === 'all' || p.targetClientId === user.id || p.targetClientName === user.name
  );

  if (countEl) countEl.textContent = String(myPlans.length);
  listEl.innerHTML = '';

  if (myPlans.length === 0) {
    emptyEl?.classList.remove('is-hidden');
    return;
  }

  emptyEl?.classList.add('is-hidden');
  myPlans.forEach((plan) => {
    const card = document.createElement('article');
    card.className = 'progress-post-card';

    const top = document.createElement('div');
    top.className = 'progress-post-top';
    const meta = document.createElement('span');
    meta.className = 'progress-meta';
    meta.textContent = `${plan.category} · Assigned by Coach Amjad · ${plan.dateLabel}`;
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

    listEl.appendChild(card);
  });
}

function renderPublicProgressFeed(currentUser) {
  const feed = byId('progress-feed');
  if (!feed) return;
  feed.innerHTML = '';

  const allPosts = store.get(POSTS_KEY, []);

  const myPosts = allPosts.filter((p) => p.authorId === currentUser.id);
  const eligible = myPosts.filter((p) => p.status !== 'CANCELLED');
  const completed = eligible.filter((p) => p.status === 'COMPLETED' || !p.status);
  const rate = eligible.length > 0 ? Math.round((completed.length / eligible.length) * 100) : 100;

  if (byId('stat-posts')) byId('stat-posts').textContent = String(myPosts.length);
  if (byId('stat-completion-rate')) byId('stat-completion-rate').textContent = `${rate}%`;

  allPosts.forEach((post) => {
    const author = getUserById(post.authorId) || { name: 'Community Client', handle: '@client', avatarUrl: '' };
    const article = document.createElement('article');
    article.className = 'progress-post-card';

    const authorRow = document.createElement('div');
    authorRow.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:0.75rem; margin-bottom:0.25rem;';

    const authorLeft = document.createElement('div');
    authorLeft.style.cssText = 'display:flex; align-items:center; gap:0.625rem;';

    const avatar = document.createElement('img');
    avatar.src = author.avatarUrl || getFallbackAvatar(author.name);
    avatar.alt = author.name;
    avatar.style.cssText = 'width:2.25rem; height:2.25rem; border-radius:50%; object-fit:cover; border:1px solid var(--line);';

    const authorInfo = document.createElement('div');
    const authorName = document.createElement('strong');
    authorName.style.cssText = 'display:block; font-size:0.875rem; color:var(--ink);';
    authorName.textContent = `${author.name} (${author.handle || '@client'})`;

    const meta = document.createElement('span');
    meta.className = 'progress-meta';
    meta.textContent = `${post.category} · ${post.dateLabel}${post.status ? ` · ${post.status}` : ''}`;

    authorInfo.append(authorName, meta);
    authorLeft.append(avatar, authorInfo);
    authorRow.appendChild(authorLeft);

    if (post.metric) {
      const metric = document.createElement('span');
      metric.className = 'progress-metric font-mono';
      metric.textContent = post.metric;
      authorRow.appendChild(metric);
    }

    const title = document.createElement('h4');
    title.className = 'card-title';
    title.textContent = post.title;

    const note = document.createElement('p');
    note.className = 'card-copy';
    note.textContent = post.note;

    article.append(authorRow, title, note);

    if (post.imageUrl) {
      const img = document.createElement('img');
      img.src = post.imageUrl;
      img.alt = post.title;
      img.className = 'progress-post-image';
      article.appendChild(img);
    }

    if (post.authorId === currentUser.id) {
      const actions = document.createElement('div');
      actions.className = 'progress-post-actions';
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'remove-post-btn';
      removeBtn.dataset.removePost = post.id;
      removeBtn.textContent = 'Delete Post';
      actions.appendChild(removeBtn);
      article.appendChild(actions);
    }

    const commentSection = document.createElement('div');
    commentSection.style.cssText = 'margin-top:0.75rem; padding-top:0.75rem; border-top:1px solid var(--line); display:flex; flex-direction:column; gap:0.5rem;';

    const comments = Array.isArray(post.comments) ? post.comments : [];
    comments.forEach((c) => {
      const cAuthor = getUserById(c.authorId) || { name: 'Member', role: 'client', avatarUrl: '' };
      const isCoach = cAuthor.role === 'trainer';

      const cBox = document.createElement('div');
      cBox.style.cssText = isCoach
        ? 'padding:0.625rem 0.75rem; background:var(--bg); border-left:3px solid var(--accent); border-radius:0 0.375rem 0.375rem 0; font-size:0.875rem;'
        : 'padding:0.5rem 0.75rem; background:var(--muted); border-radius:0.375rem; font-size:0.875rem;';

      const cHead = document.createElement('div');
      cHead.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.2rem;';

      const cHeadLeft = document.createElement('div');
      cHeadLeft.style.cssText = 'display:flex; align-items:center; gap:0.5rem;';

      const cImg = document.createElement('img');
      cImg.src = cAuthor.avatarUrl || getFallbackAvatar(cAuthor.name);
      cImg.alt = cAuthor.name;
      cImg.style.cssText = 'width:1.375rem; height:1.375rem; border-radius:50%; object-fit:cover;';

      const cName = document.createElement('strong');
      cName.style.fontSize = '0.8125rem';
      cName.textContent = isCoach ? `Coach ${cAuthor.name} · Suggestion` : cAuthor.name;
      if (isCoach) cName.style.color = 'var(--accent)';

      cHeadLeft.append(cImg, cName);
      cHead.appendChild(cHeadLeft);

      if (c.authorId === currentUser.id) {
        const delCommentBtn = document.createElement('button');
        delCommentBtn.type = 'button';
        delCommentBtn.className = 'remove-post-btn';
        delCommentBtn.dataset.deleteCommentPost = post.id;
        delCommentBtn.dataset.deleteCommentId = c.id;
        delCommentBtn.textContent = 'Delete';
        cHead.appendChild(delCommentBtn);
      }

      const cBody = document.createElement('p');
      cBody.style.cssText = 'margin:0; color:var(--ink-2); line-height:1.45;';
      cBody.textContent = c.text;

      cBox.append(cHead, cBody);
      commentSection.appendChild(cBox);
    });

    const commentForm = document.createElement('form');
    commentForm.dataset.commentPostId = post.id;
    commentForm.style.cssText = 'display:flex; gap:0.5rem; margin-top:0.25rem;';

    const commentInput = document.createElement('input');
    commentInput.type = 'text';
    commentInput.className = 'field-input';
    commentInput.style.height = '36px';
    commentInput.style.fontSize = '0.8125rem';
    commentInput.placeholder = 'Write a comment or encourage this client...';

    const commentBtn = document.createElement('button');
    commentBtn.type = 'submit';
    commentBtn.className = 'btn btn-dark btn-sm';
    commentBtn.textContent = 'Comment';

    commentForm.append(commentInput, commentBtn);
    commentSection.appendChild(commentForm);
    article.appendChild(commentSection);

    feed.appendChild(article);
  });
}

function deleteOwnClientAccount(userId) {
  const users = getAllUsers().filter((u) => u.id !== userId);
  store.set(USERS_KEY, users);

  const plans = store.get(PLANS_KEY, []).filter((p) => p.targetClientId !== userId);
  store.set(PLANS_KEY, plans);

  const posts = store.get(POSTS_KEY, [])
    .filter((p) => p.authorId !== userId)
    .map((p) => ({
      ...p,
      comments: Array.isArray(p.comments) ? p.comments.filter((c) => c.authorId !== userId) : [],
    }));
  store.set(POSTS_KEY, posts);

  store.set(SESSION_KEY, null);
  window.location.href = '../HOMEPAGE.html';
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

function init() {
  let activeUser = requireClientSession();
  if (!activeUser) return;

  ['logout-link', 'footer-logout-link'].forEach((id) => {
    byId(id)?.addEventListener('click', (e) => {
      e.preventDefault();
      store.set(SESSION_KEY, null);
      window.location.href = '../HOMEPAGE.html';
    });
  });

  // Inject Delete My Account button into Profile Modal footer
  const profileForm = byId('profile-form');
  const profileFoot = profileForm?.lastElementChild;
  if (profileFoot && !byId('delete-account-btn')) {
    profileFoot.style.justifyContent = 'space-between';
    const delAccountBtn = document.createElement('button');
    delAccountBtn.type = 'button';
    delAccountBtn.id = 'delete-account-btn';
    delAccountBtn.className = 'remove-post-btn';
    delAccountBtn.style.color = '#b42318';
    delAccountBtn.textContent = 'Delete My Account';
    delAccountBtn.addEventListener('click', () => {
      if (window.confirm('Delete your client account and all your progress logs permanently?')) {
        deleteOwnClientAccount(activeUser.id);
      }
    });
    profileFoot.prepend(delAccountBtn);
  }

  syncProfileUI(activeUser);
  renderAssignedPlans(activeUser);
  renderPublicProgressFeed(activeUser);
  syncCategoryButtons();

  const backToTopBtn = byId('back-to-top');
  if (backToTopBtn) {
    const toggleBackToTop = () => backToTopBtn.classList.toggle('is-visible', window.scrollY > 250);
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();
    backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  const openProfile = () => {
    activeUser = requireClientSession();
    if (!activeUser) return;
    state.pendingAvatarData = activeUser.avatarUrl || '';
    const prevImg = byId('profile-preview-img');
    const nameInput = byId('profile-name-input');
    const goalSelect = byId('profile-goal-select');
    const bioInput = byId('profile-bio-input');

    if (prevImg instanceof HTMLImageElement) prevImg.src = activeUser.avatarUrl || getFallbackAvatar(activeUser.name);
    if (nameInput instanceof HTMLInputElement) nameInput.value = activeUser.name;
    if (goalSelect instanceof HTMLSelectElement) goalSelect.value = activeUser.goal || 'muscle';
    if (bioInput instanceof HTMLTextAreaElement) bioInput.value = activeUser.bio || '';

    byId('profile-modal')?.classList.remove('is-hidden');
  };

  byId('open-profile-modal')?.addEventListener('click', openProfile);
  byId('edit-profile-shortcut')?.addEventListener('click', openProfile);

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
    const goalSelect = byId('profile-goal-select');
    const bioInput = byId('profile-bio-input');
    if (!(nameInput instanceof HTMLInputElement) || !(goalSelect instanceof HTMLSelectElement) || !(bioInput instanceof HTMLTextAreaElement)) return;

    const updatedName = nameInput.value.trim() || activeUser.name;
    const users = getAllUsers();
    const idx = users.findIndex((u) => u.id === activeUser.id);

    if (idx !== -1) {
      users[idx] = {
        ...users[idx],
        name: updatedName,
        goal: goalSelect.value,
        bio: bioInput.value.trim(),
        avatarUrl: state.pendingAvatarData,
      };
      store.set(USERS_KEY, users);
      const { password, ...cleanSession } = users[idx];
      store.set(SESSION_KEY, cleanSession);
      activeUser = users[idx];
    }

    closeProfile();
    syncProfileUI(activeUser);
    renderPublicProgressFeed(activeUser);
  });

  byId('progress-image')?.addEventListener('change', (e) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    const file = e.target.files?.[0];
    if (!file) { clearPendingImage(); return; }
    readCompressedImage(file, 800, (dataUrl) => {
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

    if (btn.dataset.progressCat) {
      state.progressCategory = btn.dataset.progressCat;
      syncCategoryButtons();
    } else if (btn.dataset.removePost) {
      const postId = btn.dataset.removePost;
      const posts = store.get(POSTS_KEY, []).filter((p) => p.id !== postId);
      store.set(POSTS_KEY, posts);
      renderPublicProgressFeed(activeUser);
    } else if (btn.dataset.deleteCommentPost && btn.dataset.deleteCommentId) {
      const { deleteCommentPost, deleteCommentId } = btn.dataset;
      const posts = store.get(POSTS_KEY, []).map((p) => {
        if (p.id !== deleteCommentPost) return p;
        return {
          ...p,
          comments: (p.comments || []).filter((c) => c.id !== deleteCommentId),
        };
      });
      store.set(POSTS_KEY, posts);
      renderPublicProgressFeed(activeUser);
    }
  });

  byId('progress-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const titleEl = byId('progress-title');
    const metricEl = byId('progress-metric');
    const statusEl = byId('progress-status');
    const noteEl = byId('progress-note');
    const errEl = byId('progress-error');
    if (!(titleEl instanceof HTMLInputElement) || !(metricEl instanceof HTMLInputElement) || !(statusEl instanceof HTMLSelectElement) || !(noteEl instanceof HTMLTextAreaElement)) return;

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
    const posts = store.get(POSTS_KEY, []);
    posts.unshift({
      id: `post-${Date.now()}`,
      authorId: activeUser.id,
      category: state.progressCategory,
      title,
      metric,
      status: statusEl.value,
      note,
      imageUrl: state.pendingImageData,
      dateLabel: 'Just now',
      comments: [],
    });
    store.set(POSTS_KEY, posts);
    renderPublicProgressFeed(activeUser);

    titleEl.value = '';
    metricEl.value = '';
    noteEl.value = '';
    clearPendingImage();
  });

  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement) || !form.dataset.commentPostId) return;
    e.preventDefault();
    const postId = form.dataset.commentPostId;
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
        authorId: activeUser.id,
        text,
        dateLabel: 'Just now',
      });
      store.set(POSTS_KEY, posts);
      renderPublicProgressFeed(activeUser);
    }
  });

  byId('serpapi-search-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = byId('serpapi-query');
    const resultsEl = byId('serpapi-results');
    if (!(input instanceof HTMLInputElement) || !resultsEl) return;

    const q = input.value.trim();
    if (!q) return;

    resultsEl.innerHTML = '<p class="card-copy">Searching...</p>';

    try {
      const res = await fetch(`/.netlify/functions/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();

      if (!res.ok || !Array.isArray(data.results) || data.results.length === 0) {
        resultsEl.innerHTML = `<p class="card-copy">${data.error || 'No results found.'}</p>`;
        return;
      }

      resultsEl.innerHTML = '';
      data.results.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'progress-post-card';

        const link = document.createElement('a');
        link.href = item.link;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'card-title';
        link.style.color = 'var(--accent)';
        link.textContent = item.title;

        const snippet = document.createElement('p');
        snippet.className = 'card-copy';
        snippet.textContent = item.snippet;

        card.append(link, snippet);
        resultsEl.appendChild(card);
      });
    } catch {
      resultsEl.innerHTML = '<p class="card-copy">Live search runs once deployed on Netlify with netlify/functions/search.js.</p>';
    }
  });
}

document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();