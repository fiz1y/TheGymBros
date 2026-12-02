const ROLE_LABELS = { trainee: 'Trainee', trainer: 'Trainer' };
const GOAL_LABELS = { 'fat-loss': 'Fat Loss', muscle: 'Muscle', endurance: 'Endurance' };
const USERS_KEY = 'thegymbros_users_v2';
const SESSION_KEY = 'thegymbros_session_v2';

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
  authMode: 'signup',
  signupRole: 'trainee',
  signupGoal: 'fat-loss',
  user: store.get(SESSION_KEY, null),
};

function syncHeader() {
  const guest = byId('header-guest');
  const userBar = byId('header-user');
  const nameEl = byId('header-user-name');
  const roleEl = byId('header-user-role');
  if (!guest || !userBar || !nameEl || !roleEl) return;

  if (state.user) {
    nameEl.textContent = String(state.user.name || '').split(' ')[0] || 'Member';
    roleEl.textContent = ROLE_LABELS[state.user.role] || 'Member';
    guest.classList.add('is-hidden');
    userBar.classList.remove('is-hidden');
  } else {
    guest.classList.remove('is-hidden');
    userBar.classList.add('is-hidden');
  }
}

function syncAuthModal() {
  const isSignup = state.authMode === 'signup';
  const titleEl = byId('auth-modal-title');
  if (titleEl) titleEl.textContent = isSignup ? 'Create Your Account' : 'Log In to TheGymBros';

  document.querySelectorAll('#auth-mode-switch [data-auth-mode]').forEach((btn) => {
    if (!(btn instanceof HTMLElement)) return;
    const active = btn.dataset.authMode === state.authMode;
    btn.classList.toggle('is-dark-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  byId('signup-form')?.classList.toggle('is-hidden', !isSignup);
  byId('login-form')?.classList.toggle('is-hidden', isSignup);

  document.querySelectorAll('#signup-role-switch [data-signup-role]').forEach((btn) => {
    if (btn instanceof HTMLElement) btn.classList.toggle('is-selected', btn.dataset.signupRole === state.signupRole);
  });
  document.querySelectorAll('#signup-goal-switch [data-signup-goal]').forEach((btn) => {
    if (btn instanceof HTMLElement) btn.classList.toggle('is-selected', btn.dataset.signupGoal === state.signupGoal);
  });
}

function openAuth(mode) {
  state.authMode = mode === 'login' ? 'login' : 'signup';
  byId('auth-form-container')?.classList.remove('is-hidden');
  byId('auth-receipt')?.classList.add('is-hidden');
  byId('signup-error')?.classList.add('is-hidden');
  byId('login-error')?.classList.add('is-hidden');
  syncAuthModal();
  byId('auth-modal')?.classList.remove('is-hidden');
}

function showAuthSuccess(user, isNew) {
  const { password, ...session } = user;
  state.user = session;
  store.set(SESSION_KEY, session);
  syncHeader();

  const titleEl = byId('auth-modal-title');
  const headEl = byId('auth-receipt-heading');
  const copyEl = byId('auth-receipt-copy');
  if (titleEl) titleEl.textContent = isNew ? 'Account Created' : 'Welcome Back';
  if (headEl) headEl.textContent = isNew ? `Welcome to TheGymBros, ${user.name.split(' ')[0]}.` : `Signed in as ${user.name}.`;
  if (copyEl) copyEl.textContent = `You are registered as ${ROLE_LABELS[user.role]} (${GOAL_LABELS[user.goal]}). Any coaching or training arrangements stay strictly between members.`;

  byId('auth-form-container')?.classList.add('is-hidden');
  byId('auth-receipt')?.classList.remove('is-hidden');
}

function showError(id, msg) {
  const el = byId(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('is-hidden');
}

function init() {
  document.querySelectorAll('img.js-resilient-img').forEach((img) => {
    if (!(img instanceof HTMLImageElement)) return;
    img.addEventListener('error', () => {
      const fb = document.createElement('div');
      fb.className = 'img-fallback';
      fb.textContent = img.dataset.fallbackLabel || img.alt || 'TheGymBros';
      img.parentElement?.replaceChild(fb, img);
    });
  });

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

  syncHeader();

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest('button');
    if (!(btn instanceof HTMLButtonElement)) return;

    if (btn.id === 'header-logout-btn') {
      state.user = null;
      store.set(SESSION_KEY, null);
      syncHeader();
    } else if (btn.dataset.openAuth) {
      openAuth(btn.dataset.openAuth);
    } else if (btn.dataset.authMode) {
      state.authMode = btn.dataset.authMode;
      byId('signup-error')?.classList.add('is-hidden');
      byId('login-error')?.classList.add('is-hidden');
      syncAuthModal();
    } else if (btn.dataset.signupRole) {
      state.signupRole = btn.dataset.signupRole;
      syncAuthModal();
    } else if (btn.dataset.signupGoal) {
      state.signupGoal = btn.dataset.signupGoal;
      syncAuthModal();
    }
  });

  const closeModal = () => byId('auth-modal')?.classList.add('is-hidden');
  byId('auth-modal-close')?.addEventListener('click', closeModal);
  byId('auth-receipt-done')?.addEventListener('click', closeModal);
  byId('auth-modal')?.addEventListener('click', (e) => {
    if (e.target instanceof HTMLElement && e.target.id === 'auth-modal') closeModal();
  });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  byId('signup-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = byId('signup-name');
    const handleEl = byId('signup-handle');
    const emailEl = byId('signup-email');
    const passEl = byId('signup-password');
    if (!(nameEl instanceof HTMLInputElement) || !(handleEl instanceof HTMLInputElement) || !(emailEl instanceof HTMLInputElement) || !(passEl instanceof HTMLInputElement)) return;

    const name = nameEl.value.trim();
    const rawHandle = handleEl.value.trim();
    const email = emailEl.value.trim().toLowerCase();
    const password = passEl.value;

    if (name.length < 2) return showError('signup-error', 'Please enter your name.');
    if (rawHandle.length < 2) return showError('signup-error', 'Please choose a username.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError('signup-error', 'Please enter a valid email.');
    if (password.length < 6) return showError('signup-error', 'Password must be at least 6 characters.');

    const handle = rawHandle.startsWith('@') ? rawHandle : `@${rawHandle}`;
    const users = store.get(USERS_KEY, []);
    if (users.some((u) => u.email === email || u.handle.toLowerCase() === handle.toLowerCase())) {
      return showError('signup-error', 'Email or username already registered. Try logging in.');
    }

    byId('signup-error')?.classList.add('is-hidden');
    const newUser = { id: `user-${Date.now()}`, name, handle, email, password, role: state.signupRole, goal: state.signupGoal };
    users.push(newUser);
    store.set(USERS_KEY, users);
    showAuthSuccess(newUser, true);
  });
}

document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
