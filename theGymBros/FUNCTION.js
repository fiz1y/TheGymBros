const ROLE_LABELS = { client: 'Client', trainer: 'Personal Trainer' };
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

function ensureSeedData() {
  const users = store.get(USERS_KEY, []);
  const hasTrainer = users.some((u) => u.role === 'trainer');
  if (!hasTrainer) {
    const seededUsers = [
      {
        id: 'trainer-amjad',
        name: 'Aliff Amjad bin Jefri',
        handle: '@amjad',
        email: 'amjad@thegymbros.com',
        password: 'amjad123',
        role: 'trainer',
        goal: 'muscle',
        bio: 'Personal Trainer & Fitness Consultant based in Sentul.',
        avatarUrl: 'images/trainer-alex.jpg',
      },
      {
        id: 'client-jordan',
        name: 'Jordan Lee',
        handle: '@jordanlee',
        email: 'jordan@example.com',
        password: 'client123',
        role: 'client',
        goal: 'muscle',
        bio: 'Working on squat depth, bench press consistency, and progressive overload.',
        avatarUrl: 'images/trainee-jordan.jpg',
      },
      {
        id: 'client-sara',
        name: 'Sara Chen',
        handle: '@sarachen',
        email: 'sara@example.com',
        password: 'client123',
        role: 'client',
        goal: 'fat-loss',
        bio: 'Dialing in a steady calorie deficit, 130g daily protein target, and 9,000 steps.',
        avatarUrl: 'images/trainee-sara.jpg',
      },
      {
        id: 'client-leo',
        name: 'Leo Vance',
        handle: '@leovance',
        email: 'leo@example.com',
        password: 'client123',
        role: 'client',
        goal: 'endurance',
        bio: 'Building Zone 2 mileage for a 10K alongside lower-body strength work.',
        avatarUrl: 'images/trainee-leo.jpg',
      },
    ];
    store.set(USERS_KEY, [...seededUsers, ...users]);
  }

  if (!store.get(PLANS_KEY, null)) {
    store.set(PLANS_KEY, [
      {
        id: 'plan-seed-1',
        category: 'Workout',
        targetClientId: 'client-jordan',
        targetClientName: 'Jordan Lee',
        title: 'Lower Body Strength & Squat Progression',
        metric: '4 × 8 reps · 90s rest',
        note: 'Warm up with 2 light sets, then hit Barbell Back Squat 4×8, Romanian Deadlift 3×10, and Walking Lunges 3×12 per leg. Keep brace tight out of the bottom.',
        imageUrl: '',
        dateLabel: 'Today',
      },
      {
        id: 'plan-seed-2',
        category: 'Diet',
        targetClientId: 'client-sara',
        targetClientName: 'Sara Chen',
        title: 'High-Protein Lunch & Step Target Plan',
        metric: '1,850 kcal · 135g Protein',
        note: 'Aim for 35g+ protein per main meal, pair afternoon coffee with fruit or Greek yogurt, and keep a 20-minute evening walk to lock in 9,000 daily steps.',
        imageUrl: '',
        dateLabel: 'Yesterday',
      },
    ]);
  }

  if (!store.get(POSTS_KEY, null)) {
    store.set(POSTS_KEY, [
      {
        id: 'post-seed-1',
        authorId: 'client-jordan',
        category: 'Workout',
        title: 'Back Squat & Lat Pulldown Check-In',
        metric: '65 kg × 8 reps',
        note: 'Added 2.5 kg to squats following Tuesday form cues. Lower back stayed solid on all 3 working sets.',
        status: 'COMPLETED',
        imageUrl: '',
        dateLabel: 'Today',
        comments: [
          {
            id: 'c-1',
            authorId: 'trainer-amjad',
            text: 'Great depth on the 65kg sets Jordan! Keep the same weight next session and aim for 9 reps.',
            dateLabel: 'Just now',
          },
        ],
      },
      {
        id: 'post-seed-2',
        authorId: 'client-sara',
        category: 'Diet',
        title: 'Hit Calorie & Step Goals 5 Days Straight',
        metric: '138g Protein · 1,860 kcal',
        note: 'Swapped afternoon snacks for Greek yogurt and berries. Energy during dumbbell sessions felt much steadier.',
        status: 'COMPLETED',
        imageUrl: '',
        dateLabel: 'Yesterday',
        comments: [],
      },
    ]);
  }
}

const state = {
  authMode: 'signup',
  signupGoal: 'fat-loss',
  user: store.get(SESSION_KEY, null),
};

function getWorkspaceUrl(role) {
  return role === 'trainer' ? 'trainer/TRAINER.html' : 'trainee/TRAINEE.html';
}

function syncHeader() {
  const guest = byId('header-guest');
  const userBar = byId('header-user');
  const nameEl = byId('header-user-name');
  const roleEl = byId('header-user-role');
  const wsLink = byId('header-workspace-link');
  if (!guest || !userBar || !nameEl || !roleEl) return;

  if (state.user) {
    nameEl.textContent = String(state.user.name || '').split(' ')[0] || 'Member';
    roleEl.textContent = ROLE_LABELS[state.user.role] || 'Client';
    if (wsLink instanceof HTMLAnchorElement) wsLink.href = getWorkspaceUrl(state.user.role);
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
  if (titleEl) titleEl.textContent = isSignup ? 'Create Your Client Account' : 'Log In to TheGymBros';

  document.querySelectorAll('#auth-mode-switch [data-auth-mode]').forEach((btn) => {
    if (!(btn instanceof HTMLElement)) return;
    const active = btn.dataset.authMode === state.authMode;
    btn.classList.toggle('is-dark-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  byId('signup-form')?.classList.toggle('is-hidden', !isSignup);
  byId('login-form')?.classList.toggle('is-hidden', isSignup);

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
  const goBtn = byId('auth-go-workspace');

  if (titleEl) titleEl.textContent = isNew ? 'Client Account Created' : 'Welcome Back';
  if (headEl) headEl.textContent = isNew ? `Welcome to TheGymBros, ${user.name.split(' ')[0]}.` : `Signed in as ${user.name}.`;
  if (copyEl) {
    copyEl.textContent = user.role === 'trainer'
      ? 'Signed in as Personal Trainer. Open your Trainer Workspace to manage clients, assign workout/diet plans, and review progress.'
      : `Registered as a Client (${GOAL_LABELS[user.goal] || 'Fitness'}). Open your Client Workspace to view Coach Amjad's plans and post your progress.`;
  }
  if (goBtn instanceof HTMLAnchorElement) {
    goBtn.href = getWorkspaceUrl(user.role);
  }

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
  ensureSeedData();

  document.querySelectorAll('img.js-resilient-img').forEach((img) => {
    if (!(img instanceof HTMLImageElement)) return;
    img.addEventListener('error', () => {
      const fb = document.createElement('div');
      fb.className = 'img-fallback';
      fb.textContent = img.dataset.fallbackLabel || img.alt || 'TheGymBros';
      img.parentElement?.replaceChild(fb, img);
    });
  });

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
    } else if (btn.dataset.signupGoal) {
      state.signupGoal = btn.dataset.signupGoal;
      syncAuthModal();
    }
  });

  const closeModal = () => byId('auth-modal')?.classList.add('is-hidden');
  byId('auth-modal-close')?.addEventListener('click', closeModal);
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

    if (name.length < 2) return showError('signup-error', 'Please enter your full name.');
    if (rawHandle.length < 2) return showError('signup-error', 'Please choose a username.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError('signup-error', 'Please enter a valid email.');
    if (password.length < 6) return showError('signup-error', 'Password must be at least 6 characters.');

    const handle = rawHandle.startsWith('@') ? rawHandle : `@${rawHandle}`;
    const users = store.get(USERS_KEY, []);
    if (users.some((u) => u.email === email || u.handle.toLowerCase() === handle.toLowerCase())) {
      return showError('signup-error', 'Email or username already registered. Try logging in.');
    }

    byId('signup-error')?.classList.add('is-hidden');
    const newUser = {
      id: `client-${Date.now()}`,
      name,
      handle,
      email,
      password,
      role: 'client',
      goal: state.signupGoal,
      bio: 'New client coached by Personal Trainer Aliff Amjad.',
      avatarUrl: '',
    };
    users.push(newUser);
    store.set(USERS_KEY, users);
    showAuthSuccess(newUser, true);
  });

  byId('login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const idEl = byId('login-identifier');
    const passEl = byId('login-password');
    if (!(idEl instanceof HTMLInputElement) || !(passEl instanceof HTMLInputElement)) return;

    const identifier = idEl.value.trim().toLowerCase();
    const password = passEl.value;
    if (!identifier || !password) return showError('login-error', 'Please enter your email/username and password.');

    const users = store.get(USERS_KEY, []);
    const matched = users.find(
      (u) => (u.email.toLowerCase() === identifier || u.handle.toLowerCase() === identifier) && u.password === password
    );

    if (!matched) {
      return showError('login-error', 'Invalid credentials. Check your email/username and password.');
    }

    byId('login-error')?.classList.add('is-hidden');
    showAuthSuccess(matched, false);
  });
}

document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();