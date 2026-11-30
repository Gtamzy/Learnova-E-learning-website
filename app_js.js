/* ==========================================================================
   STORAGE MANAGER (LOCALSTORAGE PERSISTENCE)
   ========================================================================== */
const StorageManager = {
  KEYS: {
    COURSES: 'learnova_courses',
    CURRENT_USER: 'learnova_current_user',
    ENROLLMENTS: 'learnova_enrollments',
    CERTIFICATES: 'learnova_certificates',
    TRANSACTIONS: 'learnova_transactions',
    NOTES: 'learnova_notes',
    WISHLIST: 'learnova_wishlist',
    QUIZ_ATTEMPTS: 'learnova_quiz_attempts',
    NOTIFICATIONS: 'learnova_notifications',
    CATEGORIES: 'learnova_categories',
    SETTINGS: 'learnova_settings',
    PENDING_COURSE: 'learnova_pending_course',
    ONBOARDING_DONE: 'learnova_onboarding_done'
  },

  init() {
    // Migration: remove legacy instructor/admin session & role state cleanly
    try {
      const legacyRole = localStorage.getItem('learnova_active_role');
      const rawUser = localStorage.getItem(this.KEYS.CURRENT_USER);
      if (legacyRole === 'instructor' || legacyRole === 'admin') {
        localStorage.removeItem(this.KEYS.CURRENT_USER);
      } else if (rawUser) {
        const parsedUser = JSON.parse(rawUser);
        if (parsedUser && (parsedUser.role === 'instructor' || parsedUser.role === 'admin' ||
            parsedUser.email === 'instructor@learnova.com' || parsedUser.email === 'admin@learnova.com')) {
          localStorage.removeItem(this.KEYS.CURRENT_USER);
        } else if (parsedUser && parsedUser.role) {
          delete parsedUser.role;
          localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(parsedUser));
        }
      }
      if (legacyRole !== null) {
        localStorage.removeItem('learnova_active_role');
      }
      if (localStorage.getItem('learnova_users') !== null) {
        localStorage.removeItem('learnova_users');
      }
    } catch (e) {
      localStorage.removeItem(this.KEYS.CURRENT_USER);
      localStorage.removeItem('learnova_active_role');
    }

    if (!localStorage.getItem(this.KEYS.COURSES)) {
      localStorage.setItem(this.KEYS.COURSES, JSON.stringify(INITIAL_DATA.courses));
    } else {
      // Migration: ensure all courses are published (no pending/approval statuses)
      try {
        const storedCourses = JSON.parse(localStorage.getItem(this.KEYS.COURSES));
        if (Array.isArray(storedCourses)) {
          let changed = false;
          storedCourses.forEach(c => {
            if (c.status !== 'published') {
              c.status = 'published';
              changed = true;
            }
          });
          if (changed) localStorage.setItem(this.KEYS.COURSES, JSON.stringify(storedCourses));
        }
      } catch (e) {
        localStorage.setItem(this.KEYS.COURSES, JSON.stringify(INITIAL_DATA.courses));
      }
    }

    if (!localStorage.getItem(this.KEYS.ENROLLMENTS)) {
      localStorage.setItem(this.KEYS.ENROLLMENTS, JSON.stringify(INITIAL_DATA.demoUsers.student.enrollments));
    }
    if (!localStorage.getItem(this.KEYS.CERTIFICATES)) {
      localStorage.setItem(this.KEYS.CERTIFICATES, JSON.stringify(INITIAL_DATA.demoUsers.student.certificates));
    }
    if (!localStorage.getItem(this.KEYS.TRANSACTIONS)) {
      localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(INITIAL_DATA.demoUsers.student.transactions));
    }
    if (!localStorage.getItem(this.KEYS.NOTES)) {
      localStorage.setItem(this.KEYS.NOTES, JSON.stringify(INITIAL_DATA.demoUsers.student.notes));
    }
    if (!localStorage.getItem(this.KEYS.WISHLIST)) {
      localStorage.setItem(this.KEYS.WISHLIST, JSON.stringify(INITIAL_DATA.demoUsers.student.wishlist));
    }
    if (!localStorage.getItem(this.KEYS.QUIZ_ATTEMPTS)) {
      localStorage.setItem(this.KEYS.QUIZ_ATTEMPTS, JSON.stringify({ 1: { score: 100, passed: true, date: '2026-11-10' } }));
    }
    if (!localStorage.getItem(this.KEYS.NOTIFICATIONS)) {
      const initialNotifs = (INITIAL_DATA.demoUsers && INITIAL_DATA.demoUsers.student && INITIAL_DATA.demoUsers.student.notifications) || [
        { id: 'notif-1', type: 'certificate', title: 'Certificate Unlocked! 🎓', message: 'Congratulations on completing Introduction to UI/UX Design!', read: false, createdAt: '2026-11-10T14:30:00Z' },
        { id: 'notif-2', type: 'course', title: 'New Curriculum Added', message: 'Module 2 of HTML & CSS Fundamentals is now ready.', read: false, createdAt: '2026-11-08T09:15:00Z' },
        { id: 'notif-3', type: 'payment', title: 'Invoice #TXN-90214 Confirmed', message: 'Your payment for JavaScript for Beginners was successful.', read: true, createdAt: '2026-11-05T16:20:00Z' }
      ];
      localStorage.setItem(this.KEYS.NOTIFICATIONS, JSON.stringify(initialNotifs));
    }
    const storedCats = localStorage.getItem(this.KEYS.CATEGORIES);
    if (!storedCats) {
      localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(INITIAL_DATA.categories));
    } else {
      try {
        const parsed = JSON.parse(storedCats);
        if (!Array.isArray(parsed) || parsed.length < INITIAL_DATA.categories.length) {
          localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(INITIAL_DATA.categories));
        }
      } catch (e) {
        localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(INITIAL_DATA.categories));
      }
    }
    if (!localStorage.getItem(this.KEYS.SETTINGS)) {
      localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(INITIAL_DATA.platformSettings || {
        brandName: 'Learnova',
        currency: 'USD ($)',
        maintenanceMode: false
      }));
    }
  },

  getCourses() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.COURSES)) || INITIAL_DATA.courses;
    } catch (e) {
      return INITIAL_DATA.courses;
    }
  },

  saveCourses(courses) {
    localStorage.setItem(this.KEYS.COURSES, JSON.stringify(courses));
  },

  getCourseById(id) {
    const courses = this.getCourses();
    return courses.find(c => c.id === parseInt(id) || c.id === id);
  },

  getCurrentUser() {
    try {
      const user = JSON.parse(localStorage.getItem(this.KEYS.CURRENT_USER));
      if (user && (user.role === 'instructor' || user.role === 'admin')) {
        localStorage.removeItem(this.KEYS.CURRENT_USER);
        return null;
      }
      return user;
    } catch (e) {
      return null;
    }
  },

  setCurrentUser(user) {
    if (user) {
      const cleanUser = { ...user };
      delete cleanUser.role;
      localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(cleanUser));
    } else {
      localStorage.removeItem(this.KEYS.CURRENT_USER);
    }
  },

  setPendingCourse(courseId) {
    if (courseId) {
      localStorage.setItem(this.KEYS.PENDING_COURSE, String(courseId));
    }
  },

  getPendingCourse() {
    const val = localStorage.getItem(this.KEYS.PENDING_COURSE);
    return val ? parseInt(val, 10) : null;
  },

  clearPendingCourse() {
    localStorage.removeItem(this.KEYS.PENDING_COURSE);
  },

  isOnboardingDismissed() {
    const user = this.getCurrentUser();
    if (user && user.onboardingCompleted) return true;
    return localStorage.getItem(this.KEYS.ONBOARDING_DONE) === 'true';
  },

  dismissOnboarding() {
    localStorage.setItem(this.KEYS.ONBOARDING_DONE, 'true');
  },

  getEnrollments() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.ENROLLMENTS)) || [];
    } catch (e) {
      return [];
    }
  },

  saveEnrollments(enrollments) {
    localStorage.setItem(this.KEYS.ENROLLMENTS, JSON.stringify(enrollments));
  },

  isEnrolled(courseId) {
    const enrollments = this.getEnrollments();
    return enrollments.some(e => e.courseId === parseInt(courseId));
  },

  enrollCourse(courseId) {
    const enrollments = this.getEnrollments();
    const id = parseInt(courseId);
    if (!this.isEnrolled(id)) {
      const course = this.getCourseById(id);
      enrollments.push({
        courseId: id,
        enrolledAt: new Date().toISOString().split('T')[0],
        progress: 0,
        completedLessons: [],
        lastAccessedLesson: course && course.modules[0] ? course.modules[0].lessons[0].id : null,
        completed: false
      });
      this.saveEnrollments(enrollments);

      // Update course enrolled count
      const courses = this.getCourses();
      const c = courses.find(item => item.id === id);
      if (c) {
        c.enrolledCount = (c.enrolledCount || 0) + 1;
        this.saveCourses(courses);
      }
      return true;
    }
    return false;
  },

  getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.WISHLIST)) || [];
    } catch (e) {
      return [];
    }
  },

  toggleWishlist(courseId) {
    let wishlist = this.getWishlist();
    const id = parseInt(courseId);
    const index = wishlist.indexOf(id);
    let added = false;
    if (index > -1) {
      wishlist.splice(index, 1);
    } else {
      wishlist.push(id);
      added = true;
    }
    localStorage.setItem(this.KEYS.WISHLIST, JSON.stringify(wishlist));
    return added;
  },

  isInWishlist(courseId) {
    return this.getWishlist().includes(parseInt(courseId));
  },

  getCertificates() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.CERTIFICATES)) || [];
    } catch (e) {
      return [];
    }
  },

  addCertificate(cert) {
    const certs = this.getCertificates();
    certs.push(cert);
    localStorage.setItem(this.KEYS.CERTIFICATES, JSON.stringify(certs));
  },

  getTransactions() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.TRANSACTIONS)) || [];
    } catch (e) {
      return [];
    }
  },

  addTransaction(txn) {
    const txns = this.getTransactions();
    txns.unshift(txn);
    localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(txns));
  },

  getNotes() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.NOTES)) || {};
    } catch (e) {
      return {};
    }
  },

  saveNote(lessonId, noteText) {
    const notes = this.getNotes();
    notes[lessonId] = noteText;
    localStorage.setItem(this.KEYS.NOTES, JSON.stringify(notes));
  },

  getQuizAttempts() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.QUIZ_ATTEMPTS)) || {};
    } catch (e) {
      return {};
    }
  },

  saveQuizAttempt(courseId, score, passed) {
    const attempts = this.getQuizAttempts();
    attempts[courseId] = {
      score,
      passed,
      date: new Date().toLocaleDateString()
    };
    localStorage.setItem(this.KEYS.QUIZ_ATTEMPTS, JSON.stringify(attempts));
  },

  resetDemo() {
    localStorage.clear();
    this.init();
  },

  getNotifications() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.NOTIFICATIONS)) || [];
    } catch(e) { return []; }
  },

  saveNotifications(notifs) {
    localStorage.setItem(this.KEYS.NOTIFICATIONS, JSON.stringify(notifs));
  },

  addNotification(typeOrObj, title, message) {
    const notifs = this.getNotifications();
    const payload = typeof typeOrObj === 'object' && typeOrObj !== null
      ? typeOrObj
      : { type: typeOrObj, title, message };
    notifs.unshift({
      id: 'notif-' + Date.now(),
      type: payload.type || 'info',
      title: payload.title || 'Notification',
      message: payload.message || '',
      read: false,
      createdAt: new Date().toISOString(),
      timestamp: payload.timestamp || 'Just now'
    });
    this.saveNotifications(notifs.slice(0, 50));
  },

  markNotificationRead(id) {
    const notifs = this.getNotifications();
    const n = notifs.find(x => x.id === id);
    if (n) n.read = true;
    this.saveNotifications(notifs);
  },

  markAllNotificationsRead() {
    const notifs = this.getNotifications().map(n => ({ ...n, read: true }));
    this.saveNotifications(notifs);
  },

  getUnreadCount() {
    return this.getNotifications().filter(n => !n.read).length;
  },

  getCategories() {
    try {
      const stored = JSON.parse(localStorage.getItem(this.KEYS.CATEGORIES));
      if (Array.isArray(stored) && stored.length >= INITIAL_DATA.categories.length) {
        return stored;
      }
      return INITIAL_DATA.categories;
    } catch (e) {
      return INITIAL_DATA.categories;
    }
  },

  saveCategories(cats) {
    localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(cats));
  },

  getSettings() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.SETTINGS)) || {
        brandName: 'Learnova',
        currency: 'USD ($)',
        maintenanceMode: false
      };
    } catch (e) {
      return { brandName: 'Learnova', currency: 'USD ($)', maintenanceMode: false };
    }
  },

  saveSettings(settings) {
    localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(settings));
  },

  getEnrollment(courseId) {
    const enrollments = this.getEnrollments();
    return enrollments.find(e => e.courseId === parseInt(courseId)) || null;
  },

  getRecommendedCourses(limit = 3) {
    const user = this.getCurrentUser();
    const allCourses = this.getCourses();
    const enrolledIds = new Set(this.getEnrollments().map(e => e.courseId));
    const candidates = allCourses.filter(c => !enrolledIds.has(c.id));
    const pool = candidates.length > 0 ? candidates : allCourses;

    const interests = (user && Array.isArray(user.interests) ? user.interests : []).map(i => i.toLowerCase());
    const userLevel = user && user.level ? user.level.toLowerCase() : '';

    return [...pool]
      .sort((a, b) => {
        const aScore = (interests.some(int => a.category.toLowerCase().includes(int) || a.title.toLowerCase().includes(int) || int.includes(a.category.toLowerCase())) ? 10 : 0)
          + (userLevel && a.level.toLowerCase().includes(userLevel) ? 4 : 0)
          + (a.rating || 0);
        const bScore = (interests.some(int => b.category.toLowerCase().includes(int) || b.title.toLowerCase().includes(int) || int.includes(b.category.toLowerCase())) ? 10 : 0)
          + (userLevel && b.level.toLowerCase().includes(userLevel) ? 4 : 0)
          + (b.rating || 0);
        return bScore - aScore;
      })
      .slice(0, limit);
  }
};

/* ==========================================================================
   HELPER UTILITIES
   ========================================================================== */
function getLessonsCount(course) {
  if (!course || !course.modules) return course ? (course.lessonsCount || 0) : 0;
  return course.modules.reduce((acc, m) => acc + (m.lessons ? m.lessons.length : 0), 0);
}

function getCourseDurationHours(course) {
  if (!course) return 0;
  if (course.durationHours) return course.durationHours;
  let totalMin = 0;
  if (course.modules) {
    course.modules.forEach(m => {
      if (m.lessons) {
        m.lessons.forEach(l => {
          const match = (l.duration || '').match(/(\d+)m/);
          if (match) totalMin += parseInt(match[1]);
        });
      }
    });
  }
  return totalMin > 0 ? Math.ceil(totalMin / 60) : 8;
}

const IMG_FALLBACK = "this.onerror=null;this.src='data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'><rect width='400' height='250' fill='%232563EB' opacity='0.15'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%232563EB'>Learnova Asset</text></svg>';";

/* ==========================================================================
   APP STATE MANAGEMENT
   ========================================================================== */
const AppState = {
  currentView: 'home',    // 'home', 'courses', 'course-details', 'course-player', 'quiz', 'student-dashboard', 'login', 'register', 'forgot-password', 'certificate'
  currentParams: {},
  notificationOpen: false,
  filters: {
    category: 'all',
    level: 'all',
    price: 'all',
    duration: 'all',
    search: '',
    sort: 'popular',
    viewMode: 'grid',
    page: 1,
    perPage: 6
  },
  player: {
    activeCourseId: 1,
    activeLessonId: 'l1-1',
    isPlaying: false,
    speed: 1.0,
    activeTab: 'overview'
  }
};

/* ==========================================================================
   ROUTER & NAVIGATION
   ========================================================================== */
const Router = {
  getHashForRoute(view, params = {}) {
    if (view === 'home') return '#/';
    if (view === 'courses') return '#/courses';
    if (view === 'course-details') return '#/course/' + (params.courseId || 1);
    if (view === 'course-player') {
      return '#/player/' + (params.courseId || 1) + (params.lessonId ? '/' + params.lessonId : '');
    }
    if (view === 'quiz') return '#/quiz/' + (params.courseId || 1);
    if (view === 'certificate') return '#/certificate/' + (params.certId || 'CERT-1001');
    if (view === 'login') return '#/login';
    if (view === 'register') return '#/register';
    if (view === 'forgot-password') return '#/forgot-password';
    if (view === 'student-dashboard') {
      const sub = params.subView || 'overview';
      if (sub === 'course' && params.courseId) {
        return '#/student/course/' + params.courseId;
      }
      return '#/student/' + sub;
    }
    const hashParams = Object.keys(params).length ? '?' + encodeURIComponent(JSON.stringify(params)) : '';
    return '#/' + view + hashParams;
  },

  parseHash(hash) {
    if (!hash || hash === '#' || hash === '#/' || hash === '#/home') {
      return { view: 'home', params: {} };
    }
    try {
      const withoutHash = hash.startsWith('#/') ? hash.slice(2) : hash.slice(1);
      const qIdx = withoutHash.indexOf('?');
      const pathPart = (qIdx === -1 ? withoutHash : withoutHash.slice(0, qIdx)).replace(/\/+$/, '');
      let queryParams = {};
      if (qIdx !== -1) {
        try {
          queryParams = JSON.parse(decodeURIComponent(withoutHash.slice(qIdx + 1)));
        } catch (err) {}
      }

      const parts = pathPart.split('/').filter(Boolean);
      if (parts.length === 0 || parts[0] === 'home') return { view: 'home', params: {} };

      if (parts[0] === 'student') {
        if (parts[1] === 'course' && parts[2]) {
          return { view: 'student-dashboard', params: { subView: 'course', courseId: parseInt(parts[2], 10) || parts[2] } };
        }
        return { view: 'student-dashboard', params: { subView: parts[1] || 'overview' } };
      }

      if (parts[0] === 'course' && parts[1]) {
        return { view: 'course-details', params: { courseId: parseInt(parts[1], 10) || parts[1] } };
      }

      if (parts[0] === 'player' && parts[1]) {
        const params = { courseId: parseInt(parts[1], 10) || parts[1] };
        if (parts[2]) params.lessonId = parts[2];
        return { view: 'course-player', params };
      }

      if (parts[0] === 'quiz' && parts[1]) {
        return { view: 'quiz', params: { courseId: parseInt(parts[1], 10) || parts[1] } };
      }

      if (parts[0] === 'certificate' && parts[1]) {
        return { view: 'certificate', params: { certId: parts[1] } };
      }

      return { view: parts[0], params: queryParams };
    } catch (e) {
      return { view: 'home', params: {} };
    }
  },

  enforceGuards(view, params = {}, showWarning = true) {
    const currentUser = StorageManager.getCurrentUser();

    // Redirect deprecated multi-role routes cleanly
    if (view === 'instructor-dashboard' || view === 'admin-dashboard') {
      if (currentUser) {
        return { view: 'student-dashboard', params: { subView: 'overview' }, redirected: true };
      }
      return { view: 'login', params: {}, redirected: true };
    }
    if (view === 'onboarding') {
      if (currentUser) {
        return { view: 'student-dashboard', params: { subView: 'overview' }, redirected: true };
      }
      return { view: 'register', params: {}, redirected: true };
    }

    // Protected student-only views: blocked for logged-out visitors -> Sign In
    const protectedViews = ['student-dashboard', 'course-player', 'quiz', 'certificate'];
    if (protectedViews.includes(view) && !currentUser) {
      if (showWarning) {
        showToast('Sign In Required', 'Please sign in to access your courses and student dashboard.', 'warning');
      }
      return { view: 'login', params: {}, redirected: true };
    }

    return { view, params, redirected: false };
  },

  navigate(view, params = {}) {
    closeModal();
    if (typeof closeMobileNav === 'function') closeMobileNav();

    const guarded = this.enforceGuards(view, params, true);
    AppState.currentView = guarded.view;
    AppState.currentParams = guarded.params;

    const newHash = this.getHashForRoute(guarded.view, guarded.params);
    if (typeof window !== 'undefined' && window.location && window.history) {
      if (window.location.hash !== newHash) {
        window.history.pushState(null, '', newHash);
      }
    }

    if (typeof window !== 'undefined' && window.scrollTo) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    renderApp();
  },

  restoreFromHash() {
    if (typeof window === 'undefined' || !window.location) return;
    const parsed = this.parseHash(window.location.hash);
    const guarded = this.enforceGuards(parsed.view, parsed.params, false);
    AppState.currentView = guarded.view;
    AppState.currentParams = guarded.params;

    if (guarded.redirected && window.history && window.history.replaceState) {
      const guardedHash = this.getHashForRoute(guarded.view, guarded.params);
      if (window.location.hash !== guardedHash) {
        window.history.replaceState(null, '', guardedHash);
      }
    }
  }
};

/* ==========================================================================
   UI HELPERS & NOTIFICATIONS
   ========================================================================== */
function showToast(title, message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-item';
  
  let iconName = 'info';
  let iconColor = 'var(--primary)';
  if (type === 'success') { iconName = 'check-circle'; iconColor = 'var(--success)'; }
  if (type === 'error') { iconName = 'alert-triangle'; iconColor = 'var(--error)'; }
  if (type === 'warning') { iconName = 'alert-circle'; iconColor = 'var(--warning)'; }

  toast.innerHTML = `
    <div style="color: ${iconColor}; flex-shrink: 0;">
      <i data-lucide="${iconName}" style="width: 20px; height: 20px;"></i>
    </div>
    <div style="flex: 1;">
      <div style="font-weight: 600; font-size: 0.875rem; color: var(--text-main);">${title}</div>
      <div style="font-size: 0.8125rem; color: var(--text-muted); margin-top: 2px;">${message}</div>
    </div>
  `;

  container.appendChild(toast);
  if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
    lucide.createIcons({ root: toast });
  } else {
    renderAllIcons();
  }

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

function openModal(title, bodyHtml, footerHtml = '') {
  const overlay = document.getElementById('modal-overlay');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalFooter = document.getElementById('modal-footer');

  if (!overlay) return;
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modalFooter.innerHTML = footerHtml;

  overlay.classList.add('active');
  if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
    lucide.createIcons({ root: overlay });
  } else {
    renderAllIcons();
  }
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

function formatPrice(price) {
  if (price === 0 || price === '0') return 'Free';
  return `$${price}`;
}

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  let html = '';
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      html += '<i data-lucide="star" style="width: 14px; height: 14px; fill: #F59E0B; color: #F59E0B;"></i>';
    } else {
      html += '<i data-lucide="star" style="width: 14px; height: 14px; color: #CBD5E1;"></i>';
    }
  }
  return html;
}

/* ==========================================================================
   VIEW RENDERERS: PUBLIC MARKETING WEBSITE
   ========================================================================== */
function renderPublicNav() {
  const currentUser = StorageManager.getCurrentUser();
  const settings = StorageManager.getSettings();
  const brandName = settings.brandName || 'Learnova';
  const maintenanceBanner = settings.maintenanceMode ? `
    <div style="background: #FEF3C7; color: #92400E; text-align: center; padding: 10px 16px; font-size: 0.8125rem; font-weight: 600; border-bottom: 1px solid #FDE68A;">
      ⚠️ Platform Notice: Scheduled system maintenance in progress. All demo modifications persist in your local session.
    </div>
  ` : '';

  let authBtnHtml = `
    <button class="btn btn-ghost btn-sm" onclick="Router.navigate('login')">Sign In</button>
    <button class="btn btn-primary btn-sm" onclick="Router.navigate('register')">Get Started</button>
  `;

  let mobileAuthHtml = `
    <button class="btn btn-secondary btn-md w-full" onclick="closeMobileNav(); Router.navigate('login')">
      <i data-lucide="log-in" style="width: 16px; height: 16px;"></i>
      Sign In
    </button>
    <button class="btn btn-primary btn-md w-full" onclick="closeMobileNav(); Router.navigate('register')">
      <i data-lucide="user-plus" style="width: 16px; height: 16px;"></i>
      Get Started
    </button>
  `;

  if (currentUser) {
    authBtnHtml = `
      <button class="btn btn-secondary btn-sm" onclick="Router.navigate('student-dashboard', { subView: 'overview' })">
        <i data-lucide="layout-dashboard" style="width: 16px; height: 16px;"></i>
        Go to Dashboard
      </button>
      <div class="user-profile-badge" onclick="Router.navigate('student-dashboard', { subView: 'profile' })">
        <img src="${currentUser.avatar}" alt="${currentUser.name}" onerror="${IMG_FALLBACK}">
        <span style="font-size: 0.875rem; font-weight: 600;">${currentUser.name.split(' ')[0]}</span>
      </div>
    `;

    mobileAuthHtml = `
      <button class="btn btn-primary btn-md w-full" onclick="closeMobileNav(); Router.navigate('student-dashboard', { subView: 'overview' })">
        <i data-lucide="layout-dashboard" style="width: 16px; height: 16px;"></i>
        Go to Dashboard
      </button>
      <div class="user-profile-badge" style="width: 100%; justify-content: center; padding: 10px 14px; cursor: pointer;" onclick="closeMobileNav(); Router.navigate('student-dashboard', { subView: 'profile' })">
        <img src="${currentUser.avatar}" alt="${currentUser.name}" onerror="${IMG_FALLBACK}">
        <span style="font-size: 0.875rem; font-weight: 600;">${currentUser.name}</span>
      </div>
      <button class="btn btn-ghost btn-md w-full" onclick="closeMobileNav(); logoutStudent()">
        <i data-lucide="log-out" style="width: 16px; height: 16px;"></i>
        Log Out
      </button>
    `;
  }

  return `
    ${maintenanceBanner}
    <nav class="public-nav">
      <div class="container nav-container">
        <a href="javascript:void(0)" class="brand-logo" onclick="Router.navigate('home')">
          <div class="brand-icon"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></div>
          ${brandName}
        </a>

        <div class="nav-links">
          <a href="javascript:void(0)" class="nav-link ${AppState.currentView === 'home' ? 'active' : ''}" onclick="Router.navigate('home')">Home</a>
          <a href="javascript:void(0)" class="nav-link ${AppState.currentView === 'courses' ? 'active' : ''}" onclick="Router.navigate('courses')">Explore Courses</a>
          <a href="javascript:void(0)" class="nav-link" onclick="scrollToSection('categories-section')">Categories</a>
        </div>

        <div class="nav-actions">
          <div class="nav-auth-desktop">
            ${authBtnHtml}
          </div>
          <button class="btn btn-ghost btn-icon mobile-menu-btn" id="mobileMenuBtn" onclick="toggleMobileNav()" aria-label="Open navigation menu" aria-expanded="false">
            <i data-lucide="menu" style="width: 22px; height: 22px;"></i>
          </button>
        </div>
      </div>
    </nav>
    <div id="mobileNavMenu" class="mobile-nav-drawer" aria-hidden="true">
      <div class="mobile-nav-content">
        <a href="javascript:void(0)" class="mobile-nav-link ${AppState.currentView === 'home' ? 'active' : ''}" onclick="closeMobileNav(); Router.navigate('home')">
          <i data-lucide="home" style="width: 18px; height: 18px;"></i>
          <span>Home</span>
        </a>
        <a href="javascript:void(0)" class="mobile-nav-link ${AppState.currentView === 'courses' ? 'active' : ''}" onclick="closeMobileNav(); Router.navigate('courses')">
          <i data-lucide="compass" style="width: 18px; height: 18px;"></i>
          <span>Explore Courses</span>
        </a>
        <a href="javascript:void(0)" class="mobile-nav-link" onclick="closeMobileNav(); scrollToSection('categories-section')">
          <i data-lucide="layout-grid" style="width: 18px; height: 18px;"></i>
          <span>Categories</span>
        </a>
        <div class="mobile-nav-auth">
          ${mobileAuthHtml}
        </div>
      </div>
    </div>
  `;
}

function renderPublicFooter() {
  return `
    <footer class="public-footer">
      <div class="container">
        <!-- Top Call-to-Action Row (Reference B: Let's Connect with us) -->
        <div class="footer-cta-row">
          <div class="footer-cta-left">
            <h2 class="footer-cta-title">Let's Connect with us</h2>
            <p class="footer-cta-desc">
              We're here to support your learning journey every step of the way. Let's build your future, one lesson at a time.
            </p>
          </div>
          <div class="footer-cta-actions">
            <button class="btn-footer-contact" onclick="openContactModal()">
              Contact Us
            </button>
            <button class="btn-footer-cta" onclick="Router.navigate('register')">
              <span>Get Started</span>
              <span class="btn-badge-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
              </span>
            </button>
          </div>
        </div>

        <div class="footer-divider"></div>

        <!-- Main Footer Grid (Brand + 4 Link Columns) -->
        <div class="footer-main-grid">
          <!-- Col 1: Brand & Joined Newsletter -->
          <div class="footer-brand-col">
            <div class="brand-logo" style="color: #FFFFFF; margin-bottom: 14px;">
              <div class="brand-icon"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></div>
              Learnova
            </div>
            <p style="font-size: 0.875rem; color: #94A3B8; line-height: 1.6; margin-bottom: 22px;">
              Next-generation technology learning platform. Build real-world engineering, design, and AI skills taught by experienced industry leaders.
            </p>
            <form class="footer-newsletter-wrap" onsubmit="handleFooterNewsletter(event)">
              <div class="footer-newsletter-label">Subscribe our newsletter for updates</div>
              <div class="footer-newsletter-pill">
                <input type="email" id="footerNewsletterEmail" class="footer-newsletter-input" placeholder="Enter your email..." required aria-label="Newsletter email address">
                <button type="submit" class="footer-newsletter-btn">Subscribe Now</button>
              </div>
            </form>
          </div>

          <!-- Col 2: Quick Links -->
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="javascript:void(0)" onclick="scrollToSection('hero-section')">Home</a></li>
              <li><a href="javascript:void(0)" onclick="Router.navigate('courses')">Explore Courses</a></li>
              <li><a href="javascript:void(0)" onclick="Router.navigate('courses', { filter: 'certified' })">Learning Paths</a></li>
              <li><a href="javascript:void(0)" onclick="scrollToSection('testimonials-section')">Testimonials</a></li>
              <li><a href="javascript:void(0)" onclick="scrollToSection('faq-section')">FAQ</a></li>
            </ul>
          </div>

          <!-- Col 3: Popular Categories (All 8 from spec) -->
          <div class="footer-col">
            <h4>Popular Categories</h4>
            <ul>
              <li><a href="javascript:void(0)" onclick="filterCategoryFromNav('design')">UI/UX Design</a></li>
              <li><a href="javascript:void(0)" onclick="filterCategoryFromNav('web-dev')">Web Development</a></li>
              <li><a href="javascript:void(0)" onclick="filterCategoryFromNav('data')">Data Analytics</a></li>
              <li><a href="javascript:void(0)" onclick="filterCategoryFromNav('ai-ml')">AI & Automation</a></li>
              <li><a href="javascript:void(0)" onclick="filterCategoryFromNav('security')">Cybersecurity</a></li>
              <li><a href="javascript:void(0)" onclick="filterCategoryFromNav('project')">Product Management</a></li>
              <li><a href="javascript:void(0)" onclick="filterCategoryFromNav('mobile')">Mobile App Development</a></li>
              <li><a href="javascript:void(0)" onclick="filterCategoryFromNav('cloud')">Cloud Computing</a></li>
            </ul>
          </div>

          <!-- Col 4: Support -->
          <div class="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="javascript:void(0)" onclick="openHelpCenterModal()">Help Center</a></li>
              <li><a href="javascript:void(0)" onclick="openContactModal()">Contact Support</a></li>
              <li><a href="javascript:void(0)" onclick="scrollToSection('faq-section')">Student FAQ</a></li>
              <li><a href="javascript:void(0)" onclick="Router.navigate('login')">Student Sign In</a></li>
            </ul>
          </div>

          <!-- Col 5: Contact Information -->
          <div class="footer-col footer-contact-col">
            <h4>Contact Information</h4>
            <div class="footer-contact-list">
              <div class="footer-contact-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span>+1 423 456 7890</span>
              </div>
              <div class="footer-contact-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <a href="javascript:void(0)" onclick="openContactModal()">hello@learnova.demo</a>
              </div>
              <div class="footer-contact-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>1901 Thornridge Cir. Shiloh, Hawaii 81063</span>
              </div>
              <div>
                <span class="demo-tag-pill">Demo data</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Bar: Legal Links + Round Social SVG Buttons -->
        <div class="footer-bottom-bar">
          <div class="footer-legal-links">
            <span>© 2026 Learnova</span>
            <span style="opacity: 0.4;">|</span>
            <a href="javascript:void(0)" onclick="openLegalModal('privacy')">Privacy Policy</a>
            <span style="opacity: 0.4;">|</span>
            <a href="javascript:void(0)" onclick="openLegalModal('terms')">Terms & Conditions</a>
            <span style="opacity: 0.4;">|</span>
            <a href="javascript:void(0)" onclick="openLegalModal('accessibility')">Accessibility</a>
          </div>

          <div class="footer-social-icons">
            <a href="javascript:void(0)" class="footer-social-btn" onclick="handleDemoSocialClick('Facebook')" aria-label="Learnova on Facebook" title="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="javascript:void(0)" class="footer-social-btn" onclick="handleDemoSocialClick('X / Twitter')" aria-label="Learnova on X / Twitter" title="X / Twitter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="javascript:void(0)" class="footer-social-btn" onclick="handleDemoSocialClick('LinkedIn')" aria-label="Learnova on LinkedIn" title="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="javascript:void(0)" class="footer-social-btn" onclick="handleDemoSocialClick('YouTube')" aria-label="Learnova on YouTube" title="YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function renderPublicHome() {
  const courses = StorageManager.getCourses();
  const featuredCourses = courses.slice(0, 6);
  const categories = INITIAL_DATA.categories;
  const testimonials = INITIAL_DATA.testimonials;
  const faqs = INITIAL_DATA.faqs;

  return `
    ${renderPublicNav()}

    <!-- HERO SECTION (BRAND BLUE HERO) -->
    <section class="hero-section" id="hero-section">
      <div class="container">
        <div class="hero-split-grid">
          <!-- Left Column (60% Content & Actions) -->
          <div class="hero-left-col" style="text-align: left;">
            <div class="hero-pill-badge">
              <i data-lucide="sparkles" style="width: 14px; height: 14px;"></i>
              eLearning Platform • Next-Gen Tech Skills
            </div>

            <h1 class="hero-title">
              Build Skills That <span class="text-accent">Move Your Future</span> Forward.
            </h1>

            <p class="hero-subtitle">
              Discover practical tech courses, learn from experienced industry leaders, and build the technology skills you need to thrive in a digital world.
            </p>

            <div class="hero-cta-group">
              <button class="btn hero-btn-primary btn-lg" onclick="Router.navigate('courses')">
                Explore Courses
                <i data-lucide="arrow-right" style="width: 18px; height: 18px;"></i>
              </button>
              <button class="btn hero-btn-outline btn-lg" onclick="handleHeroStartLearning()">
                <div class="hero-play-badge">
                  <i data-lucide="play" style="width: 12px; height: 12px; fill: currentColor; margin-left: 2px;"></i>
                </div>
                Start Learning
              </button>
            </div>

            <!-- Search Bar with Category Dropdown -->
            <div class="hero-search-box">
              <select class="hero-search-select" id="heroCategorySelect" aria-label="Course Category">
                <option value="all">All Categories</option>
                ${categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
              </select>
              <input type="text" id="heroSearchQuery" class="hero-search-input" placeholder="What skill do you want to learn today?" onkeypress="handleHeroSearch(event)">
              <button class="hero-search-btn" onclick="executeHeroSearch()" aria-label="Search">
                <i data-lucide="search" style="width: 20px; height: 20px;"></i>
                <span class="hero-search-btn-text">Search</span>
              </button>
            </div>
          </div>

          <!-- Right Column (40% Visual with Lighter Blue Backdrop & 3 Floating Chips) -->
          <div class="hero-visual-col">
            <div class="hero-visual-bg-shape" aria-hidden="true"></div>
            <div class="hero-cutout-card">
              <img src="https://i.pinimg.com/736x/6f/6e/e5/6f6ee5a9adeee735b08c6c302f7c0d7c.jpg" alt="Student actively learning with laptop" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800&h=800&fit=crop';">
            </div>

            <!-- Chip 1: Progress Card -->
            <div class="hero-floating-chip chip-progress">
              <div style="width: 36px; height: 36px; border-radius: 8px; background: #EFF6FF; color: var(--primary); display: flex; align-items: center; justify-content: center;">
                <i data-lucide="book-open" style="width: 18px; height: 18px;"></i>
              </div>
              <div>
                <div style="font-size: 0.8125rem; font-weight: 700; color: var(--text-main);">Intro to UX Design</div>
                <div style="font-size: 0.75rem; color: var(--primary); font-weight: 600;">65% Completed • Active</div>
              </div>
            </div>

            <!-- Chip 2: Recognized Certificate -->
            <div class="hero-floating-chip chip-badge">
              <div style="width: 36px; height: 36px; border-radius: 8px; background: #DCFCE7; color: var(--success); display: flex; align-items: center; justify-content: center;">
                <i data-lucide="award" style="width: 18px; height: 18px;"></i>
              </div>
              <div>
                <div style="font-size: 0.8125rem; font-weight: 700; color: var(--text-main);">Verified Certificate</div>
                <div style="font-size: 0.75rem; color: var(--success); font-weight: 600;">98% Pass Rate</div>
              </div>
            </div>

            <!-- Chip 3: Course Completed Notification -->
            <div class="hero-floating-chip chip-completed">
              <div style="width: 32px; height: 32px; border-radius: 50%; background: #EDE9FE; color: var(--secondary); display: flex; align-items: center; justify-content: center;">
                <i data-lucide="check" style="width: 16px; height: 16px;"></i>
              </div>
              <div style="font-size: 0.8125rem; font-weight: 700; color: var(--text-main);">
                Course Completed! 🎉
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FULL-BLEED WHITE STATS BAND -->
    <section class="stats-band" id="stats-band">
      <div class="container">
        <div class="stats-strip">
          <div class="stat-item">
            <div class="stat-number" data-stat-target="12" data-stat-suffix="+">12+</div>
            <div class="stat-label">Production Courses</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-stat-target="24000" data-stat-suffix="+" data-stat-format="comma">24,000+</div>
            <div class="stat-label">Active Learners</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-stat-target="98" data-stat-suffix="%">98%</div>
            <div class="stat-label">Course Satisfaction</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-stat-target="4.9" data-stat-decimals="1">
              <span class="stat-num-val">4.9</span>
              <svg class="stat-star-icon" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <div class="stat-label">Average Instructor Rating</div>
          </div>
        </div>
      </div>
    </section>

    <!-- POPULAR CATEGORIES -->
    <section class="categories-section" id="categories-section">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Explore Fields</div>
          <h2 class="section-title">Popular Categories</h2>
          <p class="section-desc">Choose from high-impact domains designed around the modern software and digital product ecosystem.</p>
        </div>

        <div class="category-grid">
          ${categories.map(cat => `
            <div class="category-card" onclick="filterCategoryFromNav('${cat.id}')">
              <div>
                <div class="cat-icon-box">
                  <i data-lucide="${cat.icon}" style="width: 24px; height: 24px;"></i>
                </div>
                <h3 class="cat-title">${cat.name}</h3>
                <p class="cat-desc">${cat.description}</p>
              </div>
              <div class="cat-footer">
                <span class="badge badge-gray">${cat.count} Courses</span>
                <span style="font-size: 0.8125rem; font-weight: 600; color: var(--primary); display: flex; align-items: center; gap: 4px;">
                  Explore <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i>
                </span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- FEATURED COURSES (REFERENCE 2 FILLLO CARD STYLE) -->
    <section class="features-section" style="background: #FFFFFF;">
      <div class="container">
        <div class="section-header featured-courses-header flex justify-between items-center" style="text-align: left; margin-bottom: 36px;">
          <div>
            <div class="section-subtitle">Curated Curriculum</div>
            <h2 class="section-title">Featured Tech Courses</h2>
          </div>
          <button class="btn btn-secondary" onclick="Router.navigate('courses')">
            View All Courses
            <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>
          </button>
        </div>

        <div class="course-grid">
          ${featuredCourses.map(course => renderCourseCardHtml(course)).join('')}
        </div>
      </div>
    </section>

    <!-- WHY LEARN WITH US -->
    <section class="features-section" style="background: var(--bg-page);">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Platform Advantages</div>
          <h2 class="section-title">Why Learn With Learnova?</h2>
          <p class="section-desc">Engineered from the ground up for practical retention, engagement, and measurable skill acquisition.</p>
        </div>

        <div class="feature-grid">
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i data-lucide="clock" style="width: 24px; height: 24px;"></i></div>
            <h3 style="font-size: 1.1875rem; margin-bottom: 8px;">Flexible Self-Paced Learning</h3>
            <p style="font-size: 0.875rem; line-height: 1.6;">Learn around your personal schedule with lifetime access across desktop, tablet, and mobile devices.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i data-lucide="terminal" style="width: 24px; height: 24px;"></i></div>
            <h3 style="font-size: 1.1875rem; margin-bottom: 8px;">Industry-Relevant Skills</h3>
            <p style="font-size: 0.875rem; line-height: 1.6;">Every lesson focuses on modern tooling: Figma Variables, React 19, SQL window functions, and autonomous n8n workflows.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i data-lucide="layers" style="width: 24px; height: 24px;"></i></div>
            <h3 style="font-size: 1.1875rem; margin-bottom: 8px;">Practical Capstone Projects</h3>
            <p style="font-size: 0.875rem; line-height: 1.6;">Build portfolio-ready case studies and applications that prove your competence to hiring managers.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i data-lucide="users" style="width: 24px; height: 24px;"></i></div>
            <h3 style="font-size: 1.1875rem; margin-bottom: 8px;">Experienced Practitioners</h3>
            <p style="font-size: 0.875rem; line-height: 1.6;">Taught exclusively by verified design leads, senior engineers, and AI researchers actively working in tech.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i data-lucide="tag" style="width: 24px; height: 24px;"></i></div>
            <h3 style="font-size: 1.1875rem; margin-bottom: 8px;">Accessible & Transparent</h3>
            <p style="font-size: 0.875rem; line-height: 1.6;">Free fundamental starter courses and affordable transparent one-time pricing for deep-dive masterclasses.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i data-lucide="award" style="width: 24px; height: 24px;"></i></div>
            <h3 style="font-size: 1.1875rem; margin-bottom: 8px;">Verified Completion Credentials</h3>
            <p style="font-size: 0.875rem; line-height: 1.6;">Earn digitally signed certificates with cryptographic verification codes ready to showcase on your LinkedIn profile.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- MISSION STATEMENT -->
    <section class="mission-section">
      <div class="container">
        <p class="mission-quote">
          "We believe anyone can achieve career mobility when practical technology skills are <span>approachable, structured, and mentored</span> by genuine experts."
        </p>
      </div>
    </section>

    <!-- HOW LEARNOVA WORKS (REFERENCE A DIRECTION) -->
    <section class="hlw-section" id="how-it-works-section">
      <div class="container">
        <div class="hlw-header">
          <div class="section-subtitle" style="color: var(--primary); font-weight: 700; margin-bottom: 8px;">Seamless Learning, Anywhere, Anytime</div>
          <h2 class="hlw-title">How Learnova Works</h2>
          <p class="hlw-subtitle">From your first sign-up to earning a verified industry certificate, here is your clear four-step roadmap to technical mastery.</p>
        </div>

        <div class="hlw-grid">
          <!-- Left Column: Large rounded photo -->
          <div class="hlw-photo-wrap">
            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&h=1100&fit=crop" 
                 alt="Mentor and learner collaborating with laptop" 
                 class="hlw-photo"
                 onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&h=1100&fit=crop';">
          </div>

          <!-- Right Column: 4 soft-tinted cards vertical stack -->
          <div class="hlw-steps-stack">
            <div class="hlw-step-card">
              <div class="hlw-icon-badge">
                <i data-lucide="user-plus" style="width: 20px; height: 20px; color: #FFFFFF;"></i>
              </div>
              <div class="hlw-step-body">
                <div class="hlw-step-tag">Step 01</div>
                <h3 class="hlw-step-title">Create Your Account</h3>
                <p class="hlw-step-desc">Sign up in seconds, configure your personalized tech interests, and instantly access your student dashboard.</p>
              </div>
            </div>

            <div class="hlw-step-card">
              <div class="hlw-icon-badge">
                <i data-lucide="compass" style="width: 20px; height: 20px; color: #FFFFFF;"></i>
              </div>
              <div class="hlw-step-body">
                <div class="hlw-step-tag">Step 02</div>
                <h3 class="hlw-step-title">Discover Your Learning Path</h3>
                <p class="hlw-step-desc">Explore curated technical tracks from UI/UX design to AI engineering, tailored directly to current industry hiring needs.</p>
              </div>
            </div>

            <div class="hlw-step-card">
              <div class="hlw-icon-badge">
                <i data-lucide="play-circle" style="width: 20px; height: 20px; color: #FFFFFF;"></i>
              </div>
              <div class="hlw-step-body">
                <div class="hlw-step-tag">Step 03</div>
                <h3 class="hlw-step-title">Enroll and Start Learning</h3>
                <p class="hlw-step-desc">Dive into modular video lessons, download project source files, and validate your understanding with hands-on quizzes.</p>
              </div>
            </div>

            <div class="hlw-step-card">
              <div class="hlw-icon-badge">
                <i data-lucide="award" style="width: 20px; height: 20px; color: #FFFFFF;"></i>
              </div>
              <div class="hlw-step-body">
                <div class="hlw-step-tag">Step 04</div>
                <h3 class="hlw-step-title">Build Skills and Earn Certificates</h3>
                <p class="hlw-step-desc">Complete practical capstone projects and earn verifiable digital certificates with unique credentials to showcase on your profile.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS (REFERENCE 1) -->
    <section class="features-section" id="testimonials-section" style="background: var(--bg-page);">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Learner Stories</div>
          <h2 class="section-title">Loved by Thousands of Tech Learners</h2>
          <p class="section-desc">Authentic demo feedback from students who transformed their technical careers.</p>
        </div>

        <div class="testimonials-grid">
          ${testimonials.map(item => `
            <div class="testimonial-card">
              <div>
                <div class="flex gap-1" style="margin-bottom: 16px;">
                  ${renderStars(item.rating)}
                </div>
                <p class="testimonial-quote">"${item.quote}"</p>
              </div>
              <div>
                <div class="flex items-center gap-3">
                  <img src="${item.avatar}" alt="${item.name}" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover;">
                  <div>
                    <div style="font-weight: 700; font-size: 0.9375rem; color: var(--text-main);">${item.name}</div>
                    <div style="font-size: 0.8125rem; color: var(--text-muted);">${item.role}</div>
                  </div>
                </div>
                <div style="margin-top: 12px; font-size: 0.75rem; color: var(--primary); font-weight: 600;">
                  Took: ${item.courseTaken}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- FAQ ACCORDION -->
    <section class="features-section" id="faq-section" style="background: #FFFFFF;">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Got Questions?</div>
          <h2 class="section-title">Frequently Asked Questions</h2>
          <p class="section-desc">Everything you need to know about enrollments, certificates, and demo accounts.</p>
        </div>

        <div class="faq-container">
          ${faqs.map((faq, index) => `
            <div class="faq-item ${index === 0 ? 'open' : ''}" id="faq-${index}">
              <div class="faq-header" onclick="toggleFaq(${index})">
                <span>${faq.q}</span>
                <i data-lucide="chevron-down" class="faq-chevron" style="width: 18px; height: 18px; transition: transform 0.2s ease;"></i>
              </div>
              <div class="faq-body">
                ${faq.a}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- CLOSING CTA BANNER -->
    <section class="closing-cta-section container">
      <div class="cta-box-blue">
        <span class="cta-pill">Start Today</span>
        <h2>Ready to Level Up Your Career?</h2>
        <p>Join over 24,000 active learners mastering Figma, React, Python, Data Analytics, and AI. Start with our free starter courses today.</p>
        <div class="cta-btn-group">
          <button type="button" class="btn btn-cta-primary" onclick="handleHeroStartLearning()">
            Start Learning Today
            <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>
          </button>
          <button type="button" class="btn btn-cta-outline" onclick="Router.navigate('courses')">
            Explore All Courses
          </button>
        </div>
      </div>
    </section>

    ${renderPublicFooter()}
  `;
}

/* ==========================================================================
   COURSE CARD HTML BUILDER (REFERENCE 2 FILLLO DESIGN)
   ========================================================================== */
function renderCourseCardHtml(course, options = {}) {
  const inDashboard = !!options.inDashboard;
  const currentUser = StorageManager.getCurrentUser();
  const isLoggedIn = inDashboard || !!currentUser;
  const enrollment = isLoggedIn ? StorageManager.getEnrollment(course.id) : null;
  const isEnrolled = !!enrollment;
  const isCompleted = !!(enrollment && (enrollment.progress === 100 || enrollment.completed));
  const inWishlist = isLoggedIn ? StorageManager.isInWishlist(course.id) : false;

  const detailAction = inDashboard
    ? `Router.navigate('student-dashboard', { subView: 'course', courseId: ${course.id} })`
    : `Router.navigate('course-details', { courseId: ${course.id} })`;

  let actionBtnText = 'View Details';
  let actionOnClick = detailAction;
  let certBtnHtml = '';

  if (inDashboard) {
    if (isCompleted) {
      actionBtnText = 'Review Course';
      actionOnClick = `Router.navigate('course-player', { courseId: ${course.id} })`;
      certBtnHtml = `<button class="btn btn-ghost btn-sm" onclick="Router.navigate('certificate', { certId: '${course.id}' })" title="View Certificate"><i data-lucide="award" style="width: 14px; height: 14px; color: var(--primary);"></i> Certificate</button>`;
    } else if (isEnrolled) {
      actionBtnText = 'Continue Learning';
      actionOnClick = `Router.navigate('course-player', { courseId: ${course.id} })`;
    }
  } else if (isLoggedIn) {
    actionOnClick = `Router.navigate('student-dashboard', { subView: 'course', courseId: ${course.id} })`;
    if (isCompleted) {
      actionBtnText = 'Review in Dashboard';
      certBtnHtml = `<button class="btn btn-ghost btn-sm" onclick="Router.navigate('certificate', { certId: '${course.id}' })" title="View Certificate"><i data-lucide="award" style="width: 14px; height: 14px; color: var(--primary);"></i> Certificate</button>`;
    } else if (isEnrolled) {
      actionBtnText = 'Continue in Dashboard';
    } else {
      actionBtnText = 'Open in Dashboard';
    }
  }

  const lessonsCount = getLessonsCount(course);

  return `
    <div class="course-card" id="course-card-${course.id}">
      <div class="course-thumb-wrap" onclick="${detailAction}" style="cursor: pointer;">
        <img class="course-thumb" src="${course.thumbnail}" alt="${course.title}" loading="lazy" onerror="${IMG_FALLBACK}">
        <div class="course-badge-overlay">
          ${isCompleted
            ? '<span class="badge badge-purple">Completed 🎓</span>'
            : course.isFree
              ? '<span class="badge badge-green">Free Course</span>'
              : `<span class="badge badge-blue">${course.badge || 'Premium'}</span>`}
        </div>
        <button class="course-wishlist-btn ${inWishlist ? 'active' : ''}" onclick="handleWishlistToggle(event, ${course.id})" aria-label="Save to wishlist" title="Save to wishlist">
          <i data-lucide="heart" style="width: 16px; height: 16px; ${inWishlist ? 'fill: #EF4444; color: #EF4444;' : ''}"></i>
        </button>
      </div>

      <div class="course-content">
        <div class="course-meta-top">
          <span class="course-category-tag">${course.category}</span>
          <div class="course-rating">
            <i data-lucide="star" style="width: 13px; height: 13px; fill: #F59E0B; color: #F59E0B;"></i>
            <span>${course.rating}</span>
            <span style="color: var(--text-subtle); font-size: 0.75rem;">(${course.reviewCount})</span>
          </div>
        </div>

        <h3 class="course-title" onclick="${detailAction}" style="cursor: pointer;">${course.title}</h3>
        <p class="course-desc">${course.description}</p>

        <div class="course-instructor-row">
          <img class="instructor-avatar" src="${course.instructorAvatar}" alt="${course.instructorName}" onerror="${IMG_FALLBACK}">
          <span class="instructor-name">${course.instructorName}</span>
          <span style="color: var(--text-subtle); margin-left: auto; font-size: 0.75rem;">${lessonsCount} lessons • ${course.duration}</span>
        </div>

        <div class="course-footer">
          <div class="price-container">
            <span class="price-main">${formatPrice(course.price)}</span>
            ${course.originalPrice > course.price ? `<span class="price-original">\$${course.originalPrice}</span>` : ''}
          </div>
          <div class="flex gap-2">
            ${certBtnHtml}
            <button class="btn ${isEnrolled ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="${actionOnClick}">
              ${actionBtnText}
              <i data-lucide="${isCompleted ? 'rotate-ccw' : isEnrolled ? 'play' : 'arrow-right'}" style="width: 14px; height: 14px;"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   COURSE DISCOVERY VIEW (SHARED BY PUBLIC & STUDENT DASHBOARD)
   ========================================================================== */
function getFilteredCourses() {
  const allCourses = StorageManager.getCourses();
  const filters = AppState.filters;

  let filtered = allCourses.filter(course => {
    if (filters.category !== 'all') {
      if (filters.category === 'project' || filters.category === 'product') {
        if (course.categoryId !== 'project' && course.categoryId !== 'product' && !course.category.toLowerCase().includes('project') && !course.category.toLowerCase().includes('product')) return false;
      } else if (filters.category === 'software-eng') {
        if (course.categoryId !== 'software-eng' && course.categoryId !== 'web-dev' && course.id !== 5 && course.id !== 6 && course.id !== 7) return false;
      } else if (filters.category === 'ai-ml') {
        if (course.categoryId !== 'ai-ml' && course.categoryId !== 'ai') return false;
      } else if (course.categoryId !== filters.category) {
        return false;
      }
    }
    if (filters.level !== 'all' && !course.level.toLowerCase().includes(filters.level.toLowerCase())) return false;
    if (filters.price === 'free' && !course.isFree) return false;
    if (filters.price === 'paid' && course.isFree) return false;
    if (filters.duration && filters.duration !== 'all') {
      const hrs = Number(course.durationHours || 0);
      if (filters.duration === 'short' && hrs > 6) return false;
      if (filters.duration === 'medium' && (hrs < 7 || hrs > 8)) return false;
      if (filters.duration === 'long' && hrs <= 8) return false;
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchTitle = course.title.toLowerCase().includes(q);
      const matchDesc = course.description.toLowerCase().includes(q);
      const matchInstructor = course.instructorName.toLowerCase().includes(q);
      const matchCat = (course.category || '').toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchInstructor && !matchCat) return false;
    }
    return true;
  });

  if (filters.sort === 'popular') {
    filtered.sort((a, b) => (b.enrolledCount || 0) - (a.enrolledCount || 0));
  } else if (filters.sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (filters.sort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (filters.sort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  }

  return { allCourses, filtered };
}

function renderCourseDiscoveryContent(inDashboard = false) {
  const { filtered } = getFilteredCourses();
  const filters = AppState.filters;
  const viewMode = AppState.viewMode || 'grid';

  const totalResults = filtered.length;
  const startIndex = (filters.page - 1) * filters.perPage;
  const pagedCourses = filtered.slice(startIndex, startIndex + filters.perPage);
  const totalPages = Math.ceil(totalResults / filters.perPage) || 1;
  const hasActiveFilters = filters.category !== 'all' || filters.level !== 'all' || filters.price !== 'all' || (filters.duration && filters.duration !== 'all') || !!filters.search;

  const durationLabels = { short: 'Short (<= 6 hrs)', medium: 'Medium (7-8 hrs)', long: 'Long (9+ hrs)' };

  return `
      <!-- Filter Row (Search, Categories, Level, Price, Duration, Sort, View Toggle) -->
      <div class="filter-row">
        <div class="search-filter-input">
          <i data-lucide="search" style="width: 16px; height: 16px; color: var(--text-muted);"></i>
          <input type="text" id="discoverySearchInput" placeholder="Search title, skill, or instructor..." value="${filters.search}" oninput="handleDiscoverySearch(this.value)">
        </div>

        <div class="filter-controls-group">
          <select class="form-select" style="padding: 7px 12px; font-size: 0.8125rem; width: auto;" onchange="handleCategoryFilter(this.value)" aria-label="Filter by category">
            <option value="all" ${filters.category === 'all' ? 'selected' : ''}>All Categories</option>
            ${StorageManager.getCategories().map(cat => `
              <option value="${cat.id}" ${filters.category === cat.id ? 'selected' : ''}>${cat.name}</option>
            `).join('')}
          </select>

          <select class="form-select" style="padding: 7px 12px; font-size: 0.8125rem; width: auto;" onchange="handleLevelFilter(this.value)" aria-label="Filter by level">
            <option value="all" ${filters.level === 'all' ? 'selected' : ''}>All Levels</option>
            <option value="beginner" ${filters.level === 'beginner' ? 'selected' : ''}>Beginner</option>
            <option value="intermediate" ${filters.level === 'intermediate' ? 'selected' : ''}>Intermediate</option>
            <option value="advanced" ${filters.level === 'advanced' ? 'selected' : ''}>Advanced</option>
          </select>

          <select class="form-select" style="padding: 7px 12px; font-size: 0.8125rem; width: auto;" onchange="handlePriceFilter(this.value)" aria-label="Filter by price">
            <option value="all" ${filters.price === 'all' ? 'selected' : ''}>All Pricing</option>
            <option value="free" ${filters.price === 'free' ? 'selected' : ''}>Free Only</option>
            <option value="paid" ${filters.price === 'paid' ? 'selected' : ''}>Paid Only</option>
          </select>

          <select class="form-select" style="padding: 7px 12px; font-size: 0.8125rem; width: auto;" onchange="handleDurationFilter(this.value)" aria-label="Filter by duration">
            <option value="all" ${!filters.duration || filters.duration === 'all' ? 'selected' : ''}>All Durations</option>
            <option value="short" ${filters.duration === 'short' ? 'selected' : ''}>Short (<= 6 hrs)</option>
            <option value="medium" ${filters.duration === 'medium' ? 'selected' : ''}>Medium (7–8 hrs)</option>
            <option value="long" ${filters.duration === 'long' ? 'selected' : ''}>Long (9+ hrs)</option>
          </select>

          <select class="form-select" style="padding: 7px 12px; font-size: 0.8125rem; width: auto;" onchange="handleSortFilter(this.value)" aria-label="Sort courses">
            <option value="popular" ${filters.sort === 'popular' ? 'selected' : ''}>Most Popular</option>
            <option value="rating" ${filters.sort === 'rating' ? 'selected' : ''}>Highest Rated</option>
            <option value="price-low" ${filters.sort === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
            <option value="price-high" ${filters.sort === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
          </select>

          <div class="view-toggle-group" role="group" aria-label="View mode">
            <button type="button" class="view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}" onclick="setDiscoveryViewMode('grid')" title="Grid View" aria-label="Grid View">
              <i data-lucide="grid" style="width: 15px; height: 15px;"></i>
            </button>
            <button type="button" class="view-toggle-btn ${viewMode === 'list' ? 'active' : ''}" onclick="setDiscoveryViewMode('list')" title="List View" aria-label="List View">
              <i data-lucide="list" style="width: 15px; height: 15px;"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Active Filters Tag Strip -->
      <div class="flex items-center justify-between" style="margin-bottom: 24px; flex-wrap: wrap; gap: 12px;">
        <div class="flex items-center gap-2" style="flex-wrap: wrap;">
          <span style="font-size: 0.875rem; color: var(--text-muted); font-weight: 600;">${totalResults} ${totalResults === 1 ? 'Course' : 'Courses'} found</span>
          ${filters.category !== 'all' ? `<span class="badge badge-blue">Category: ${filters.category} <i data-lucide="x" style="width: 12px; height: 12px; cursor: pointer;" onclick="handleCategoryFilter('all')"></i></span>` : ''}
          ${filters.level !== 'all' ? `<span class="badge badge-purple">Level: ${filters.level} <i data-lucide="x" style="width: 12px; height: 12px; cursor: pointer;" onclick="handleLevelFilter('all')"></i></span>` : ''}
          ${filters.price !== 'all' ? `<span class="badge badge-teal">Price: ${filters.price} <i data-lucide="x" style="width: 12px; height: 12px; cursor: pointer;" onclick="handlePriceFilter('all')"></i></span>` : ''}
          ${filters.duration && filters.duration !== 'all' ? `<span class="badge badge-blue">Duration: ${durationLabels[filters.duration] || filters.duration} <i data-lucide="x" style="width: 12px; height: 12px; cursor: pointer;" onclick="handleDurationFilter('all')"></i></span>` : ''}
          ${filters.search ? `<span class="badge badge-yellow">Search: "${filters.search}" <i data-lucide="x" style="width: 12px; height: 12px; cursor: pointer;" onclick="handleDiscoverySearch('')"></i></span>` : ''}
        </div>

        ${hasActiveFilters ? `
          <button class="btn btn-ghost btn-sm" onclick="clearAllFilters()">Clear All Filters</button>
        ` : ''}
      </div>

      <!-- Course Results Grid / List / Empty State -->
      ${pagedCourses.length > 0 ? `
        <div class="${viewMode === 'list' ? 'course-list-view' : 'course-grid'}">
          ${pagedCourses.map(course => renderCourseCardHtml(course, { inDashboard, viewMode })).join('')}
        </div>

        <!-- Numeric Rounded Pagination -->
        <div class="flex items-center justify-between" style="margin-top: 40px; padding-top: 24px; border-top: 1px solid var(--border); flex-wrap: wrap; gap: 16px;">
          <div style="font-size: 0.875rem; color: var(--text-muted);">
            Showing ${startIndex + 1} to ${Math.min(startIndex + filters.perPage, totalResults)} of ${totalResults} courses
          </div>

          <div class="flex items-center gap-2">
            <button class="btn btn-ghost btn-sm" ${filters.page <= 1 ? 'disabled style="opacity: 0.5;"' : ''} onclick="changeDiscoveryPage(${filters.page - 1})">
              <i data-lucide="chevron-left" style="width: 14px; height: 14px;"></i> Prev
            </button>
            ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p => `
              <button class="btn ${p === filters.page ? 'btn-primary' : 'btn-ghost'} btn-sm" style="width: 34px; height: 34px; padding: 0;" onclick="changeDiscoveryPage(${p})">
                ${p}
              </button>
            `).join('')}
            <button class="btn btn-ghost btn-sm" ${filters.page >= totalPages ? 'disabled style="opacity: 0.5;"' : ''} onclick="changeDiscoveryPage(${filters.page + 1})">
              Next <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
            </button>
          </div>
        </div>
      ` : `
        <div style="text-align: center; padding: 64px 20px; background: #FFFFFF; border: 1px solid var(--border); border-radius: var(--radius-xl);">
          <div style="width: 64px; height: 64px; border-radius: 50%; background: var(--primary-50); color: var(--primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
            <i data-lucide="search-x" style="width: 32px; height: 32px;"></i>
          </div>
          <h3 style="font-size: 1.375rem; margin-bottom: 8px;">No matching courses found</h3>
          <p style="color: var(--text-muted); max-width: 440px; margin: 0 auto 20px;">Try adjusting your search terms or clearing active filters to see all available tech courses.</p>
          <button class="btn btn-primary" onclick="clearAllFilters()">Reset Filters</button>
        </div>
      `}
  `;
}

function renderCourseDiscovery() {
  const allCourses = StorageManager.getCourses();

  return `
    ${renderPublicNav()}

    <div class="container" style="padding-top: 40px; padding-bottom: 80px;">
      <!-- Discovery Header -->
      <div style="margin-bottom: 32px;">
        <div class="breadcrumbs" style="margin-bottom: 12px;">
          <a href="javascript:void(0)" onclick="Router.navigate('home')">Home</a>
          <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
          <span class="crumb-current">Explore Courses</span>
        </div>
        <h1 style="font-size: 2.25rem; font-weight: 800; margin-bottom: 6px;">Explore Tech Courses</h1>
        <p style="color: var(--text-muted);">Discover ${allCourses.length} production-grade courses across engineering, design, and artificial intelligence.</p>
      </div>

      ${renderCourseDiscoveryContent(false)}
    </div>

    ${renderPublicFooter()}
  `;
}

function renderDashboardExplore() {
  const allCourses = StorageManager.getCourses();

  return `
    <div style="margin-bottom: 24px;">
      <div class="breadcrumbs" style="margin-bottom: 10px;">
        <a href="javascript:void(0)" onclick="Router.navigate('student-dashboard', { subView: 'overview' })">Dashboard</a>
        <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
        <span class="crumb-current">Explore Courses</span>
      </div>
      <h2 style="font-size: 1.75rem; font-weight: 800; margin-bottom: 6px;">Explore Tech Courses</h2>
      <p style="color: var(--text-muted);">Discover ${allCourses.length} production-grade courses across engineering, design, and artificial intelligence. Enroll directly inside your dashboard.</p>
    </div>

    ${renderCourseDiscoveryContent(true)}
  `;
}

/* ==========================================================================
   COURSE DETAILS VIEW (SHARED BY PUBLIC & STUDENT DASHBOARD)
   ========================================================================== */
function renderCourseDetailsContent(course, inDashboard = false) {
  const currentUser = StorageManager.getCurrentUser();
  const isLoggedIn = inDashboard || !!currentUser;
  const enrollment = isLoggedIn ? StorageManager.getEnrollment(course.id) : null;
  const isEnrolled = !!enrollment;
  const isCompleted = !!(enrollment && (enrollment.progress === 100 || enrollment.completed));
  const inWishlist = isLoggedIn ? StorageManager.isInWishlist(course.id) : false;
  const allCourses = StorageManager.getCourses();
  const relatedCourses = allCourses.filter(c => c.categoryId === course.categoryId && c.id !== course.id).slice(0, 3);

  let stickyActionHtml = '';
  if (inDashboard) {
    if (isCompleted) {
      stickyActionHtml = `
        <button class="btn btn-primary btn-lg w-full" style="margin-bottom: 10px;" onclick="Router.navigate('course-player', { courseId: ${course.id} })">
          <i data-lucide="play" style="width: 18px; height: 18px;"></i>
          Review Course
        </button>
        <button class="btn btn-outline w-full" onclick="Router.navigate('certificate', { certId: '${course.id}' })">
          <i data-lucide="award" style="width: 16px; height: 16px;"></i>
          View Certificate
        </button>
      `;
    } else if (isEnrolled) {
      stickyActionHtml = `
        <button class="btn btn-primary btn-lg w-full" onclick="Router.navigate('course-player', { courseId: ${course.id} })">
          <i data-lucide="play" style="width: 18px; height: 18px;"></i>
          Continue Learning
        </button>
      `;
    } else if (course.isFree) {
      stickyActionHtml = `
        <button class="btn btn-primary btn-lg w-full" onclick="handleFreeEnrollment(${course.id})">
          Enroll for Free
          <i data-lucide="arrow-right" style="width: 18px; height: 18px;"></i>
        </button>
      `;
    } else {
      stickyActionHtml = `
        <button class="btn btn-primary btn-lg w-full" onclick="openCheckoutModal(${course.id})">
          Buy Course Now
          <i data-lucide="credit-card" style="width: 18px; height: 18px;"></i>
        </button>
      `;
    }
  } else {
    // Public details page: visitors are sent to Register (remembering course); logged-in users enter their Dashboard
    let publicBtnLabel = course.isFree ? 'Enroll for Free' : 'Buy Course Now';
    let publicIcon = course.isFree ? 'arrow-right' : 'credit-card';
    if (currentUser) {
      publicBtnLabel = isEnrolled ? 'Continue in Dashboard' : (course.isFree ? 'Open in Dashboard to Enroll' : 'Open in Dashboard to Buy');
      publicIcon = 'arrow-right';
    }
    stickyActionHtml = `
      <button class="btn btn-primary btn-lg w-full" onclick="handlePublicCourseAction(${course.id})">
        ${publicBtnLabel}
        <i data-lucide="${publicIcon}" style="width: 18px; height: 18px;"></i>
      </button>
    `;
  }

  return `
      <!-- Breadcrumb Bar -->
      <div class="breadcrumbs" style="margin-bottom: 20px;">
        ${inDashboard ? `
          <a href="javascript:void(0)" onclick="Router.navigate('student-dashboard', { subView: 'overview' })">Dashboard</a>
          <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
          <a href="javascript:void(0)" onclick="Router.navigate('student-dashboard', { subView: 'explore' })">Explore Courses</a>
        ` : `
          <a href="javascript:void(0)" onclick="Router.navigate('home')">Home</a>
          <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
          <a href="javascript:void(0)" onclick="Router.navigate('courses')">Courses</a>
        `}
        <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
        <span class="crumb-current">${course.title}</span>
      </div>

      <!-- Course Header -->
      <div class="flex items-center justify-between" style="margin-bottom: 24px; flex-wrap: wrap; gap: 16px;">
        <div>
          <span class="badge badge-blue" style="margin-bottom: 8px;">${course.category}</span>
          <h1 style="font-size: ${inDashboard ? '1.875rem' : '2.25rem'}; font-weight: 800; line-height: 1.25; max-width: 800px;">${course.title}</h1>
          <p style="font-size: 1.0625rem; color: var(--text-muted); margin-top: 8px; max-width: 780px;">${course.description}</p>
          
          <div class="flex items-center gap-6" style="margin-top: 14px; font-size: 0.875rem; flex-wrap: wrap;">
            <div class="course-rating">
              <i data-lucide="star" style="width: 16px; height: 16px; fill: #F59E0B; color: #F59E0B;"></i>
              <span style="font-weight: 700; color: #D97706;">${course.rating}</span>
              <span style="color: var(--text-muted);">(${course.reviewCount} reviews)</span>
            </div>
            <span class="flex items-center gap-1 text-muted"><i data-lucide="users" style="width: 15px; height: 15px;"></i> ${course.enrolledCount.toLocaleString()} Students</span>
            <span class="flex items-center gap-1 text-muted"><i data-lucide="clock" style="width: 15px; height: 15px;"></i> ${course.duration}</span>
            <span class="flex items-center gap-1 text-muted"><i data-lucide="bar-chart" style="width: 15px; height: 15px;"></i> ${course.level}</span>
            <span class="flex items-center gap-1 text-muted"><i data-lucide="globe" style="width: 15px; height: 15px;"></i> English</span>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button class="btn btn-ghost" onclick="shareCourse('${course.title}')">
            <i data-lucide="share-2" style="width: 16px; height: 16px;"></i>
            Share
          </button>
          <button class="btn btn-ghost" onclick="handleWishlistToggle(event, ${course.id})">
            <i data-lucide="heart" style="width: 16px; height: 16px; ${inWishlist ? 'fill: #EF4444; color: #EF4444;' : ''}"></i>
            ${inWishlist ? 'Saved' : 'Wishlist'}
          </button>
        </div>
      </div>

      <!-- Main Layout: 2 Columns (Details vs Sticky Purchase Card) -->
      <div class="course-details-layout">
        <div>
          <!-- Large Video Preview Area -->
          <div class="video-player-container">
            <img src="${course.thumbnail}" alt="${course.title}" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.75;">
            <div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(15, 23, 42, 0.4);">
              <div onclick="openVideoPreviewModal('${course.title}', '${course.modules[0].lessons[0].videoUrl}')" style="width: 68px; height: 68px; border-radius: 50%; background: var(--primary); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 10px 25px rgba(37, 99, 235, 0.5); transition: transform 0.2s ease;">
                <i data-lucide="play" style="width: 28px; height: 28px; fill: #fff; margin-left: 4px;"></i>
              </div>
              <span style="color: #FFFFFF; font-weight: 600; margin-top: 14px; font-size: 0.9375rem;">Preview Course Introduction (2m 45s)</span>
            </div>
          </div>

          <!-- Pill Tabs Bar -->
          <div class="pill-tabs-bar">
            <button class="pill-tab active" onclick="switchDetailTab('overview', this)">Overview</button>
            <button class="pill-tab" onclick="switchDetailTab('curriculum', this)">Curriculum (${course.modules.reduce((acc, m) => acc + m.lessons.length, 0)} Lessons)</button>
            <button class="pill-tab" onclick="switchDetailTab('instructor', this)">Instructor</button>
            <button class="pill-tab" onclick="switchDetailTab('reviews', this)">Reviews</button>
          </div>

          <!-- Tab Content: Overview -->
          <div id="tab-overview" class="detail-tab-pane">
            <!-- What You'll Learn (Two Column Checklist with Green Checks) -->
            <div class="card" style="padding: 28px; margin-bottom: 28px;">
              <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 12px;">What You'll Learn</h3>
              <div class="learn-checklist-grid">
                ${course.whatYouWillLearn.map(item => `
                  <div class="checklist-item">
                    <div class="check-icon-circle">
                      <i data-lucide="check" style="width: 12px; height: 12px;"></i>
                    </div>
                    <span>${item}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Course Requirements -->
            <div class="card" style="padding: 28px; margin-bottom: 28px;">
              <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 12px;">Requirements</h3>
              <ul style="list-style: disc; padding-left: 20px; color: var(--text-muted); font-size: 0.9375rem; line-height: 1.7;">
                ${course.requirements.map(req => `<li>${req}</li>`).join('')}
              </ul>
            </div>

            <!-- Target Audience -->
            <div class="card" style="padding: 28px;">
              <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 12px;">Who is this course for?</h3>
              <p style="color: var(--text-muted); font-size: 0.9375rem; line-height: 1.7;">${course.whoFor}</p>
            </div>
          </div>

          <!-- Tab Content: Curriculum -->
          <div id="tab-curriculum" class="detail-tab-pane" style="display: none;">
            <div class="card" style="padding: 24px;">
              <div class="flex items-center justify-between" style="margin-bottom: 18px;">
                <h3 style="font-size: 1.25rem; font-weight: 800;">Course Curriculum</h3>
                <span style="font-size: 0.8125rem; color: var(--text-muted);">${course.modules.length} Modules • ${course.duration} Total Length</span>
              </div>

              ${course.modules.map((module, mIndex) => `
                <div class="curriculum-module" style="border: 1px solid var(--border); border-radius: var(--radius-md); margin-bottom: 12px; overflow: hidden;">
                  <div class="module-header" onclick="toggleCurriculumAccordion('detail-module-${mIndex}')">
                    <div class="flex items-center gap-2">
                      <i data-lucide="folder" style="width: 16px; height: 16px; color: var(--primary);"></i>
                      <span>${module.title}</span>
                    </div>
                    <div class="flex items-center gap-3">
                      <span style="font-size: 0.75rem; color: var(--text-muted);">${module.lessons.length} lessons • ${module.duration}</span>
                      <i data-lucide="chevron-down" style="width: 16px; height: 16px;"></i>
                    </div>
                  </div>
                  <div class="lesson-list" id="detail-module-${mIndex}">
                    ${module.lessons.map(lesson => `
                      <div class="lesson-row">
                        <div class="flex items-center gap-2">
                          <i data-lucide="${lesson.type === 'quiz' ? 'help-circle' : 'play-circle'}" style="width: 16px; height: 16px; color: var(--primary);"></i>
                          <span>${lesson.title}</span>
                        </div>
                        <span style="font-size: 0.75rem; color: var(--text-subtle);">${lesson.duration}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Tab Content: Instructor (Display-Only Course Metadata) -->
          <div id="tab-instructor" class="detail-tab-pane" style="display: none;">
            <div class="card" style="padding: 28px;">
              <div class="flex items-center gap-4" style="margin-bottom: 20px;">
                <img src="${course.instructorAvatar}" alt="${course.instructorName}" style="width: 72px; height: 72px; border-radius: 50%; object-fit: cover;">
                <div>
                  <div class="flex items-center gap-2">
                    <h3 style="font-size: 1.25rem; font-weight: 800;">${course.instructorName}</h3>
                    <i data-lucide="check-circle" style="width: 16px; height: 16px; color: var(--primary); fill: var(--primary-50);"></i>
                  </div>
                  <p style="font-size: 0.875rem; color: var(--text-muted);">Lead Course Author • ${course.category}</p>
                  <div class="flex items-center gap-4" style="margin-top: 6px; font-size: 0.8125rem;">
                    <span class="flex items-center gap-1"><i data-lucide="star" style="width: 14px; height: 14px; fill: #F59E0B; color: #F59E0B;"></i> ${course.rating} Course Rating</span>
                    <span class="flex items-center gap-1"><i data-lucide="users" style="width: 14px; height: 14px;"></i> ${course.enrolledCount.toLocaleString()} Students</span>
                  </div>
                </div>
              </div>
              <p style="color: var(--text-muted); font-size: 0.9375rem; line-height: 1.7;">
                ${course.instructorName} brings practical industry experience in ${course.category} with hands-on curriculum design focused on building job-ready portfolios.
              </p>
            </div>
          </div>

          <!-- Tab Content: Reviews -->
          <div id="tab-reviews" class="detail-tab-pane" style="display: none;">
            <div class="card" style="padding: 28px;">
              <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 20px;">Student Reviews</h3>
              <div class="flex items-center gap-8" style="padding-bottom: 24px; border-bottom: 1px solid var(--border); margin-bottom: 24px;">
                <div style="text-align: center;">
                  <div style="font-size: 3rem; font-weight: 800; color: var(--text-main); line-height: 1;">${course.rating}</div>
                  <div class="flex justify-center gap-1" style="margin: 8px 0 4px;">${renderStars(course.rating)}</div>
                  <span style="font-size: 0.8125rem; color: var(--text-muted);">Course Rating</span>
                </div>
                <div style="flex: 1;">
                  <div class="flex items-center gap-3" style="font-size: 0.8125rem; margin-bottom: 4px;">
                    <span>5 stars</span>
                    <div style="flex: 1; height: 6px; background: #F1F5F9; border-radius: 3px; overflow: hidden;">
                      <div style="width: 85%; height: 100%; background: #F59E0B;"></div>
                    </div>
                    <span>85%</span>
                  </div>
                  <div class="flex items-center gap-3" style="font-size: 0.8125rem;">
                    <span>4 stars</span>
                    <div style="flex: 1; height: 6px; background: #F1F5F9; border-radius: 3px; overflow: hidden;">
                      <div style="width: 12%; height: 100%; background: #F59E0B;"></div>
                    </div>
                    <span>12%</span>
                  </div>
                </div>
              </div>

              <!-- Reviews List -->
              <div style="display: flex; flex-direction: column; gap: 16px;">
                <div style="padding-bottom: 16px; border-bottom: 1px solid var(--border-light);">
                  <div class="flex items-center justify-between" style="margin-bottom: 6px;">
                    <span style="font-weight: 700; font-size: 0.9375rem;">Marcus Vance</span>
                    <span style="font-size: 0.75rem; color: var(--text-subtle);">2 weeks ago</span>
                  </div>
                  <div class="flex gap-1" style="margin-bottom: 6px;">${renderStars(5)}</div>
                  <p style="font-size: 0.875rem; color: var(--text-muted);">Incredible breakdown of complex concepts. The hands-on walkthroughs saved me hours on real projects.</p>
                </div>
                <div>
                  <div class="flex items-center justify-between" style="margin-bottom: 6px;">
                    <span style="font-weight: 700; font-size: 0.9375rem;">Samantha Cole</span>
                    <span style="font-size: 0.75rem; color: var(--text-subtle);">1 month ago</span>
                  </div>
                  <div class="flex gap-1" style="margin-bottom: 6px;">${renderStars(5)}</div>
                  <p style="font-size: 0.875rem; color: var(--text-muted);">Clean explanations, zero fluff, and great exercise files. Highly recommended for anyone looking to level up.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sticky Purchase Card (Right Column) -->
        <div>
          <div class="sticky-enroll-card">
            <div class="price-container" style="margin-bottom: 16px;">
              <span class="price-main" style="font-size: 2rem;">${formatPrice(course.price)}</span>
              ${course.originalPrice > course.price ? `<span class="price-original" style="font-size: 1.125rem;">\$${course.originalPrice}</span>` : ''}
              ${course.isFree ? '<span class="badge badge-green" style="margin-left: 8px;">100% Free</span>' : '<span class="badge badge-purple" style="margin-left: 8px;">Save 40%</span>'}
            </div>

            <div style="margin-bottom: 20px;">
              ${stickyActionHtml}
            </div>

            <p style="text-align: center; font-size: 0.8125rem; color: var(--text-muted); margin-bottom: 24px;">
              ${course.isFree ? 'Instant access with free student account' : '30-Day Money-Back Guarantee • Lifetime Access'}
            </p>

            <div style="border-top: 1px solid var(--border); padding-top: 20px;">
              <h4 style="font-size: 0.9375rem; font-weight: 700; margin-bottom: 12px;">This course includes:</h4>
              <ul style="display: flex; flex-direction: column; gap: 10px; font-size: 0.875rem; color: var(--text-muted);">
                <li class="flex items-center gap-2"><i data-lucide="video" style="width: 16px; height: 16px; color: var(--primary);"></i> ${course.duration} on-demand video</li>
                <li class="flex items-center gap-2"><i data-lucide="file-text" style="width: 16px; height: 16px; color: var(--primary);"></i> Downloadable resources & notes</li>
                <li class="flex items-center gap-2"><i data-lucide="award" style="width: 16px; height: 16px; color: var(--primary);"></i> Certificate of Completion</li>
                <li class="flex items-center gap-2"><i data-lucide="smartphone" style="width: 16px; height: 16px; color: var(--primary);"></i> Access on mobile and desktop</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Related Courses -->
      ${relatedCourses.length > 0 ? `
        <div style="margin-top: 48px;">
          <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 24px;">Related Courses in ${course.category}</h2>
          <div class="course-grid">
            ${relatedCourses.map(c => renderCourseCardHtml(c, { inDashboard })).join('')}
          </div>
        </div>
      ` : ''}
  `;
}

function renderCourseDetails(courseId) {
  const course = StorageManager.getCourseById(courseId) || StorageManager.getCourses()[0];
  return `
    ${renderPublicNav()}
    <div class="container" style="padding-top: 32px; padding-bottom: 80px;">
      ${renderCourseDetailsContent(course, false)}
    </div>
    ${renderPublicFooter()}
  `;
}

function renderDashboardCourseDetails(courseId) {
  const course = StorageManager.getCourseById(courseId) || StorageManager.getCourses()[0];
  return renderCourseDetailsContent(course, true);
}

/* ==========================================================================
   COURSE LEARNING ENVIRONMENT / PLAYER (REFERENCE 3 CODELINGO DIRECTION)
   ========================================================================== */
function renderCoursePlayer(courseId, lessonId) {
  const course = StorageManager.getCourseById(courseId) || StorageManager.getCourses()[0];
  const enrollments = StorageManager.getEnrollments();
  const enrollment = enrollments.find(e => e.courseId === course.id) || {
    progress: 0,
    completedLessons: []
  };

  // Find active lesson
  let activeLesson = null;
  let activeModuleIndex = 0;
  for (let m = 0; m < course.modules.length; m++) {
    for (let l = 0; l < course.modules[m].lessons.length; l++) {
      if (!lessonId || course.modules[m].lessons[l].id === lessonId) {
        activeLesson = course.modules[m].lessons[l];
        activeModuleIndex = m;
        break;
      }
    }
    if (activeLesson) break;
  }
  if (!activeLesson) activeLesson = course.modules[0].lessons[0];

  const notes = StorageManager.getNotes();
  const currentNote = notes[activeLesson.id] || '';

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = enrollment.completedLessons ? enrollment.completedLessons.length : 0;
  const progressPercent = Math.min(100, Math.round((completedCount / totalLessons) * 100));

  return `
    <div class="player-viewport">
      <!-- Top Minimal Player Header -->
      <header class="player-header">
        <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
          <button class="btn btn-ghost btn-sm" style="color: #FFFFFF; border-color: #334155; flex-shrink: 0;" onclick="Router.navigate('student-dashboard', { subView: 'course', courseId: ${course.id} })">
            <i data-lucide="arrow-left" style="width: 16px; height: 16px;"></i> Back to Course
          </button>
          <span class="player-header-title">${course.title}</span>
        </div>

        <div class="flex items-center gap-4" style="flex-shrink: 0;">
          <div class="player-progress-bar flex items-center gap-2" style="font-size: 0.8125rem; color: #94A3B8;">
            <span>Progress: ${progressPercent}%</span>
            <div style="width: 120px; height: 6px; background: #334155; border-radius: 3px; overflow: hidden;">
              <div style="width: ${progressPercent}%; height: 100%; background: var(--primary);"></div>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="Router.navigate('student-dashboard')">Dashboard</button>
        </div>
      </header>

      <!-- Two-Column Learning Environment -->
      <div class="course-player-layout">
        <!-- Main Content Scroll Area -->
        <div class="player-main-scroll">
          <!-- Interactive Video Area -->
          <div class="video-player-container" style="margin-bottom: 24px;">
            <video id="mainCourseVideo" class="video-element" poster="${course.thumbnail}" src="${activeLesson.videoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'}"></video>

            <!-- Custom Player Controls Bar -->
            <div class="player-controls-bar">
              <div class="player-scrubber-track" onclick="handleVideoScrub(event)">
                <div class="player-scrubber-fill" id="videoScrubberFill"></div>
              </div>

              <div class="player-actions-row">
                <div class="flex items-center gap-3">
                  <button class="btn btn-ghost btn-icon" style="color: #fff; width: 32px; height: 32px;" onclick="togglePlayPauseVideo()">
                    <i data-lucide="play" id="playPauseIcon" style="width: 18px; height: 18px;"></i>
                  </button>
                  <span id="videoTimeDisplay" style="font-size: 0.8125rem; color: #E2E8F0;">00:00 / ${activeLesson.duration}</span>
                </div>

                <div class="flex items-center gap-3">
                  <button class="btn btn-ghost btn-sm" style="color: #fff; border-color: rgba(255,255,255,0.2);" onclick="changePlaybackSpeed()">1.0x</button>
                  <button class="btn btn-ghost btn-icon" style="color: #fff; width: 32px; height: 32px;" onclick="toggleFullscreenVideo()">
                    <i data-lucide="maximize" style="width: 16px; height: 16px;"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Lesson Meta Header & Controls -->
          <div class="flex items-center justify-between" style="margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid var(--border); flex-wrap: wrap; gap: 12px;">
            <div>
              <span class="badge badge-blue" style="margin-bottom: 6px;">${course.modules[activeModuleIndex].title}</span>
              <h2 style="font-size: 1.5rem; font-weight: 800;">${activeLesson.title}</h2>
            </div>

            <div class="flex items-center gap-3">
              <button class="btn btn-ghost btn-sm" onclick="navigatePrevLesson(${course.id}, '${activeLesson.id}')">
                <i data-lucide="chevron-left" style="width: 16px; height: 16px;"></i> Previous
              </button>
              <button class="btn btn-primary btn-sm" onclick="markLessonCompletedAndNext(${course.id}, '${activeLesson.id}')">
                <i data-lucide="check" style="width: 16px; height: 16px;"></i> Complete & Next
              </button>
            </div>
          </div>

          <!-- Lesson Notes & Resources Tabs -->
          <div class="notes-container">
            <div class="flex items-center justify-between" style="margin-bottom: 12px;">
              <div class="flex items-center gap-2">
                <i data-lucide="edit-3" style="width: 16px; height: 16px; color: var(--primary);"></i>
                <span style="font-weight: 700; font-size: 0.9375rem;">Lesson Personal Notes</span>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="saveActiveLessonNote('${activeLesson.id}')">Save Notes</button>
            </div>
            <textarea id="lessonNotesInput" class="form-textarea" placeholder="Type key takeaways, code snippets, or thoughts for this lesson..." style="background: #FFFFFF;">${currentNote}</textarea>
          </div>

          <!-- Downloadable Resources Card -->
          <div class="card" style="padding: 20px; margin-top: 20px;">
            <h4 style="font-weight: 700; font-size: 0.9375rem; margin-bottom: 12px;">Downloadable Lesson Assets</h4>
            <div class="flex items-center justify-between" style="padding: 10px 14px; background: var(--surface-alt); border-radius: var(--radius-md); flex-wrap: wrap; gap: 10px;">
              <div class="flex items-center gap-2 font-medium" style="font-size: 0.875rem;">
                <i data-lucide="file-code" style="width: 18px; height: 18px; color: var(--primary);"></i>
                starter-exercises-template.zip (4.2 MB)
              </div>
              <button class="btn btn-ghost btn-sm" onclick="showToast('Downloaded Asset', 'Sample exercise zip saved to downloads.', 'success')">
                <i data-lucide="download" style="width: 14px; height: 14px;"></i> Download
              </button>
            </div>
          </div>
        </div>

        <!-- Right Curriculum Sidebar -->
        <div class="player-curriculum-panel">
          <div style="padding: 20px; border-bottom: 1px solid var(--border); background: #FFFFFF;">
            <h3 style="font-size: 1.0625rem; font-weight: 800; margin-bottom: 4px;">Course Content</h3>
            <p style="font-size: 0.8125rem; color: var(--text-muted);">${completedCount} of ${totalLessons} lessons completed</p>
          </div>

          <div style="flex: 1; overflow-y: auto;">
            ${course.modules.map((module, mIdx) => `
              <div class="curriculum-module">
                <div class="module-header" onclick="toggleCurriculumAccordion('player-mod-${mIdx}')">
                  <span style="font-size: 0.8125rem; font-weight: 700;">${module.title}</span>
                  <i data-lucide="chevron-down" style="width: 14px; height: 14px;"></i>
                </div>
                <div class="lesson-list" id="player-mod-${mIdx}">
                  ${module.lessons.map(lesson => {
                    const isCurrent = lesson.id === activeLesson.id;
                    const isDone = enrollment.completedLessons && enrollment.completedLessons.includes(lesson.id);
                    return `
                      <div class="lesson-row ${isCurrent ? 'active' : ''} ${isDone ? 'completed' : ''}" onclick="Router.navigate('course-player', { courseId: ${course.id}, lessonId: '${lesson.id}' })">
                        <div class="flex items-center gap-2" style="overflow: hidden;">
                          <i data-lucide="${isDone ? 'check-circle' : isCurrent ? 'play-circle' : 'circle'}" style="width: 14px; height: 14px; flex-shrink: 0; color: ${isDone ? 'var(--success)' : isCurrent ? 'var(--primary)' : 'var(--text-subtle)'};"></i>
                          <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${lesson.title}</span>
                        </div>
                        <span style="font-size: 0.6875rem; color: var(--text-subtle);">${lesson.duration}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Assessment Trigger Card -->
          <div style="padding: 16px; border-top: 1px solid var(--border); background: #FFFFFF;">
            <button class="btn btn-primary w-full btn-sm" onclick="Router.navigate('quiz', { courseId: ${course.id} })">
              <i data-lucide="clipboard-check" style="width: 14px; height: 14px;"></i>
              Take Course Assessment
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   QUIZ & ASSESSMENT SYSTEM
   ========================================================================== */
function renderQuiz(courseId) {
  const course = StorageManager.getCourseById(courseId) || StorageManager.getCourses()[0];
  const quizQuestions = course.quiz || INITIAL_DATA.courses[0].quiz;
  const attempts = StorageManager.getQuizAttempts();
  const pastAttempt = attempts[course.id];

  return `
    ${renderPublicNav()}

    <div class="container" style="padding-top: 40px; padding-bottom: 80px;">
      <div class="breadcrumbs" style="margin-bottom: 20px;">
        <a href="javascript:void(0)" onclick="Router.navigate('course-player', { courseId: ${course.id} })">${course.title}</a>
        <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
        <span class="crumb-current">Assessment Quiz</span>
      </div>

      <div class="quiz-card" id="quizContainer">
        <div class="flex items-center justify-between" style="margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid var(--border);">
          <div>
            <span class="badge badge-purple" style="margin-bottom: 6px;">Graded Assessment</span>
            <h2 style="font-size: 1.5rem; font-weight: 800;">${course.title} - Final Exam</h2>
          </div>
          <span style="font-size: 0.875rem; color: var(--text-muted); font-weight: 600;">${quizQuestions.length} Questions</span>
        </div>

        ${pastAttempt ? `
          <div style="text-align: center; padding: 30px; background: var(--surface-alt); border-radius: var(--radius-lg); margin-bottom: 24px;">
            <div style="width: 56px; height: 56px; border-radius: 50%; background: ${pastAttempt.passed ? 'var(--success-bg)' : 'var(--error-bg)'}; color: ${pastAttempt.passed ? 'var(--success)' : 'var(--error)'}; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;">
              <i data-lucide="${pastAttempt.passed ? 'award' : 'alert-circle'}" style="width: 28px; height: 28px;"></i>
            </div>
            <h3 style="font-size: 1.25rem; font-weight: 800;">Previous Attempt: ${pastAttempt.score}%</h3>
            <p style="font-size: 0.875rem; color: var(--text-muted); margin-top: 4px;">Status: ${pastAttempt.passed ? 'Passed (Certificate Eligible)' : 'Needs Improvement'}</p>
          </div>
        ` : ''}

        <form id="quizForm" onsubmit="handleQuizSubmit(event, ${course.id})">
          ${quizQuestions.map((q, qIdx) => `
            <div class="quiz-question-block" style="margin-bottom: 28px;">
              <div style="font-weight: 700; font-size: 1rem; color: var(--text-main); margin-bottom: 14px;">
                Question ${qIdx + 1}: ${q.question}
              </div>

              ${q.options.map((opt, oIdx) => `
                <label class="quiz-option-card" id="opt-label-${qIdx}-${oIdx}">
                  <input type="radio" name="q_${qIdx}" value="${oIdx}" required style="accent-color: var(--primary);">
                  <span>${opt}</span>
                </label>
              `).join('')}

              <div id="explanation-${qIdx}" style="display: none; padding: 12px 16px; background: var(--primary-50); border-radius: var(--radius-md); font-size: 0.8125rem; color: var(--primary-700); margin-top: 8px;">
                <strong>Explanation:</strong> ${q.explanation}
              </div>
            </div>
          `).join('')}

          <div class="flex items-center justify-between" style="border-top: 1px solid var(--border); padding-top: 20px;">
            <button type="button" class="btn btn-ghost" onclick="Router.navigate('course-player', { courseId: ${course.id} })">Back to Player</button>
            <button type="submit" class="btn btn-primary btn-lg">Submit Assessment</button>
          </div>
        </form>
      </div>
    </div>

    ${renderPublicFooter()}
  `;
}

/* ==========================================================================
   STUDENT DASHBOARD (REFERENCE 2 FILLLO SHELL & DOUBLE NAV)
   ========================================================================== */
function renderStudentDashboard(subView = 'overview', params = {}) {
  const currentUser = StorageManager.getCurrentUser() || INITIAL_DATA.demoUsers.student;
  const enrollments = StorageManager.getEnrollments();
  const allCourses = StorageManager.getCourses();
  const certificates = StorageManager.getCertificates();
  const transactions = StorageManager.getTransactions();
  const wishlist = StorageManager.getWishlist();
  const notifications = StorageManager.getNotifications();
  const attempts = StorageManager.getQuizAttempts() || {};
  const onboardingDismissed = StorageManager.isOnboardingDismissed();

  // Map enrolled course data
  const enrolledCourses = enrollments.map(e => {
    const c = allCourses.find(course => course.id === e.courseId);
    return c ? { ...c, enrollmentData: e } : null;
  }).filter(Boolean);

  let bodyHtml = '';
  let breadcrumbLabel = '';

  if (subView === 'overview') {
    const recommendedCourses = StorageManager.getRecommendedCourses(3);
    const savedInterests = currentUser.interests || [];
    const totalEnrolled = enrolledCourses.length;
    const inProgressCount = enrolledCourses.filter(c => (c.enrollmentData.progress || 0) < 100 && !c.enrollmentData.completed).length;
    const completedCoursesCount = totalEnrolled - inProgressCount;
    const finishedLessonsCount = enrolledCourses.reduce((sum, c) => sum + ((c.enrollmentData.completedLessons || []).length), 0);

    let welcomeSubtext = 'Start your first course today and track your lessons, quizzes, and certificates in one place.';
    if (totalEnrolled > 0) {
      if (inProgressCount > 0 && completedCoursesCount > 0) {
        welcomeSubtext = `You have <strong>${inProgressCount}</strong> active ${inProgressCount === 1 ? 'course' : 'courses'} and <strong>${completedCoursesCount}</strong> completed across <strong>${finishedLessonsCount}</strong> finished ${finishedLessonsCount === 1 ? 'lesson' : 'lessons'}.`;
      } else if (inProgressCount > 0) {
        welcomeSubtext = `You have <strong>${inProgressCount}</strong> active ${inProgressCount === 1 ? 'course' : 'courses'} in progress${finishedLessonsCount > 0 ? ` with <strong>${finishedLessonsCount}</strong> ${finishedLessonsCount === 1 ? 'lesson' : 'lessons'} completed` : ''}.`;
      } else {
        welcomeSubtext = `You have completed <strong>${completedCoursesCount}</strong> ${completedCoursesCount === 1 ? 'course' : 'courses'}${certificates.length > 0 ? ` and earned <strong>${certificates.length}</strong> ${certificates.length === 1 ? 'certificate' : 'certificates'}` : ''}. Ready for your next skill?`;
      }
    }

    const welcomeCharacterSvg = `
      <svg class="welcome-banner-svg" viewBox="0 0 220 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Smiling student character waving hello">
        <!-- Soft blue & teal backdrop accents -->
        <circle cx="124" cy="112" r="70" fill="#3B82F6" opacity="0.5"/>
        <circle cx="174" cy="54" r="22" fill="#2DD4BF" opacity="0.22"/>
        <circle cx="52" cy="48" r="6" fill="#99F6E4" opacity="0.7"/>
        <circle cx="188" cy="108" r="4" fill="#DBEAFE" opacity="0.75"/>
        <path d="M168 32L171 39L178 42L171 45L168 52L165 45L158 42L165 39Z" fill="#99F6E4" opacity="0.9"/>

        <!-- Floating mini progress card -->
        <rect x="150" y="66" width="52" height="32" rx="10" fill="#EFF6FF" opacity="0.95"/>
        <circle cx="163" cy="82" r="6" fill="#14B8A6"/>
        <rect x="174" y="77" width="20" height="4" rx="2" fill="#60A5FA"/>
        <rect x="174" y="84" width="14" height="4" rx="2" fill="#93C5FD"/>

        <!-- Waving Left Arm & Hand -->
        <g class="welcome-wave-arm">
          <path d="M84 148C66 142 54 126 48 104C45 93 58 88 64 98C69 112 77 124 90 130Z" fill="#14B8A6"/>
          <rect x="44" y="95" width="20" height="9" rx="4.5" transform="rotate(-18 44 95)" fill="#2DD4BF"/>
          <!-- Open waving hand -->
          <ellipse cx="48" cy="83" rx="10" ry="12" transform="rotate(-14 48 83)" fill="#FFFFFF"/>
          <rect x="36" y="75" width="7" height="12" rx="3.5" transform="rotate(-48 36 75)" fill="#DBEAFE"/>
          <rect x="40" y="62" width="5" height="14" rx="2.5" transform="rotate(-22 40 62)" fill="#FFFFFF"/>
          <rect x="46" y="60" width="5" height="15" rx="2.5" transform="rotate(-8 46 60)" fill="#FFFFFF"/>
          <rect x="52" y="62" width="5" height="13" rx="2.5" transform="rotate(8 52 62)" fill="#FFFFFF"/>
          <rect x="56" y="67" width="4.5" height="11" rx="2.2" transform="rotate(20 56 67)" fill="#DBEAFE"/>
        </g>

        <!-- Back Hair Silhouette -->
        <circle cx="118" cy="78" r="34" fill="#0F766E"/>
        <ellipse cx="144" cy="92" rx="11" ry="16" fill="#0F766E"/>

        <!-- Torso / Teal Sweater -->
        <path d="M72 200C72 152 90 128 118 128C146 128 164 152 164 200Z" fill="#14B8A6"/>
        <path d="M100 130C106 141 130 141 136 130C128 126 108 126 100 130Z" fill="#2DD4BF"/>

        <!-- Right Shoulder & Arm resting on desk -->
        <path d="M150 134C166 142 174 162 172 184L154 184C154 168 148 154 140 146Z" fill="#0D9488"/>

        <!-- Neck & Head -->
        <rect x="108" y="112" width="20" height="22" rx="10" fill="#DBEAFE"/>
        <circle cx="91" cy="92" r="6.5" fill="#DBEAFE"/>
        <circle cx="145" cy="92" r="6.5" fill="#DBEAFE"/>
        <rect x="92" y="62" width="52" height="58" rx="26" fill="#FFFFFF"/>

        <!-- Hair Swoop / Bangs -->
        <path d="M90 84C91 63 105 52 124 54C139 55 147 68 146 84C139 74 128 70 116 74C106 77 97 80 90 84Z" fill="#0F766E"/>

        <!-- Smiling Eyes, Teal Cheeks & Smile (No Outline) -->
        <circle cx="107" cy="91" r="3.8" fill="#1E3A8A"/>
        <circle cx="108.4" cy="89.6" r="1.3" fill="#FFFFFF"/>
        <circle cx="129" cy="91" r="3.8" fill="#1E3A8A"/>
        <circle cx="130.4" cy="89.6" r="1.3" fill="#FFFFFF"/>
        <ellipse cx="100" cy="99" rx="5.5" ry="3" fill="#99F6E4"/>
        <ellipse cx="136" cy="99" rx="5.5" ry="3" fill="#99F6E4"/>
        <path d="M108 102C111 112 125 112 128 102Z" fill="#1E3A8A"/>
        <ellipse cx="118" cy="108" rx="5.5" ry="2.5" fill="#2DD4BF"/>

        <!-- Open Laptop & Surface at Bottom -->
        <rect x="106" y="160" width="90" height="40" rx="8" fill="#EFF6FF"/>
        <rect x="114" y="166" width="74" height="28" rx="4" fill="#60A5FA"/>
        <rect x="122" y="173" width="38" height="4" rx="2" fill="#FFFFFF" opacity="0.9"/>
        <rect x="122" y="181" width="52" height="4" rx="2" fill="#99F6E4"/>
        <rect x="82" y="192" width="128" height="8" rx="4" fill="#DBEAFE"/>
      </svg>
    `;

    bodyHtml = `
      ${!onboardingDismissed ? `
        <div id="onboardingBanner" style="background: #FFFFFF; border: 1px solid #BFDBFE; border-left: 4px solid var(--primary); border-radius: var(--radius-lg); padding: 16px 20px; margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;">
          <div class="flex items-center gap-3">
            <div style="width: 38px; height: 38px; border-radius: 50%; background: var(--primary-50); color: var(--primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
              <i data-lucide="sparkles" style="width: 18px; height: 18px;"></i>
            </div>
            <div>
              <div style="font-weight: 700; font-size: 0.9375rem; color: var(--text-main);">Personalize your recommendations</div>
              <div style="font-size: 0.8125rem; color: var(--text-muted);">
                ${savedInterests.length > 0
                  ? `Tailored to: ${savedInterests.slice(0, 3).join(', ')}${currentUser.experienceLevel ? ' • ' + currentUser.experienceLevel : ''}`
                  : 'Tell us your learning goals and experience level to customize your course feed.'}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="btn btn-primary btn-sm" onclick="openOnboardingModal()">Personalize</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="dismissOnboardingBanner()" aria-label="Dismiss personalization banner" title="Dismiss">
              <i data-lucide="x" style="width: 15px; height: 15px;"></i>
            </button>
          </div>
        </div>
      ` : ''}

      <!-- Top Welcome Banner -->
      <section class="welcome-banner" aria-label="Student welcome banner">
        <div class="welcome-banner-content">
          <span class="welcome-banner-pill">Learning Dashboard</span>
          <h2 class="welcome-banner-title">Welcome back, ${currentUser.name}!</h2>
          <p class="welcome-banner-sub">${welcomeSubtext}</p>
          <button type="button" class="btn welcome-banner-btn" onclick="Router.navigate('student-dashboard', { subView: 'explore' })">
            Explore Courses
            <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>
          </button>
        </div>

        <div class="welcome-banner-art">
          ${welcomeCharacterSvg}
        </div>
      </section>

      <!-- 4 Stat Metrics -->
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon-box" style="background: var(--primary-50); color: var(--primary);"><i data-lucide="book-open"></i></div>
          <div>
            <div style="font-size: 1.5rem; font-weight: 800;">${enrolledCourses.length}</div>
            <div style="font-size: 0.8125rem; color: var(--text-muted);">Enrolled Courses</div>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-icon-box" style="background: var(--success-bg); color: var(--success);"><i data-lucide="award"></i></div>
          <div>
            <div style="font-size: 1.5rem; font-weight: 800;">${certificates.length}</div>
            <div style="font-size: 0.8125rem; color: var(--text-muted);">Certificates Earned</div>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-icon-box" style="background: var(--secondary-light); color: var(--secondary);"><i data-lucide="clock"></i></div>
          <div>
            <div style="font-size: 1.5rem; font-weight: 800;">34h</div>
            <div style="font-size: 0.8125rem; color: var(--text-muted);">Hours Completed</div>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-icon-box" style="background: var(--warning-bg); color: #B45309;"><i data-lucide="flame"></i></div>
          <div>
            <div style="font-size: 1.5rem; font-weight: 800;">7 Days</div>
            <div style="font-size: 0.8125rem; color: var(--text-muted);">Current Streak</div>
          </div>
        </div>
      </div>

      <!-- Continue Learning Section -->
      <div style="margin-bottom: 36px;">
        <div class="flex items-center justify-between" style="margin-bottom: 18px;">
          <h3 style="font-size: 1.25rem; font-weight: 800;">Continue Learning</h3>
          <a href="javascript:void(0)" class="text-sm font-semibold text-primary" onclick="Router.navigate('student-dashboard', { subView: 'mylearning' })">View All</a>
        </div>

        ${enrolledCourses.length > 0 ? `
          <div class="course-grid">
            ${enrolledCourses.slice(0, 3).map(c => {
              const isFinished = c.enrollmentData.progress === 100 || c.enrollmentData.completed;
              const certId = c.enrollmentData.certificateId || (certificates.find(item => item.courseId === c.id) || {}).id || 'CERT-1001';
              return `
                <div class="course-card">
                  <div class="course-thumb-wrap" onclick="Router.navigate('student-dashboard', { subView: 'course', courseId: ${c.id} })" style="cursor: pointer;">
                    <img class="course-thumb" src="${c.thumbnail}" alt="${c.title}" onerror="${IMG_FALLBACK}">
                    <div class="course-badge-overlay"><span class="badge badge-blue">${c.category}</span></div>
                  </div>
                  <div class="course-content">
                    <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 8px; cursor: pointer;" onclick="Router.navigate('student-dashboard', { subView: 'course', courseId: ${c.id} })">${c.title}</h4>
                    <div style="margin-bottom: 12px;">
                      <div class="flex justify-between text-xs font-semibold" style="margin-bottom: 4px;">
                        <span>Progress</span>
                        <span>${c.enrollmentData.progress}%</span>
                      </div>
                      <div style="height: 6px; background: #F1F5F9; border-radius: 3px; overflow: hidden;">
                        <div style="width: ${c.enrollmentData.progress}%; height: 100%; background: ${isFinished ? 'var(--success)' : 'var(--primary)'};"></div>
                      </div>
                    </div>
                    ${isFinished ? `
                      <div class="flex gap-2">
                        <button class="btn btn-secondary btn-sm flex-1" onclick="Router.navigate('course-player', { courseId: ${c.id} })">
                          Review Course
                        </button>
                        <button class="btn btn-primary btn-sm flex-1" onclick="Router.navigate('certificate', { certId: '${certId}' })">
                          <i data-lucide="award" style="width: 14px; height: 14px;"></i> Certificate
                        </button>
                      </div>
                    ` : `
                      <button class="btn btn-primary btn-sm w-full" onclick="Router.navigate('course-player', { courseId: ${c.id} })">
                        Resume Lesson
                      </button>
                    `}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="card" style="padding: 40px; text-align: center;">
            <p style="color: var(--text-muted); margin-bottom: 16px;">You haven't enrolled in any courses yet.</p>
            <button class="btn btn-primary" onclick="Router.navigate('student-dashboard', { subView: 'explore' })">Explore Courses</button>
          </div>
        `}
      </div>

      <!-- Recommended Courses Section -->
      ${recommendedCourses.length > 0 ? `
        <div style="margin-bottom: 24px;">
          <div class="flex items-center justify-between" style="margin-bottom: 18px;">
            <h3 style="font-size: 1.25rem; font-weight: 800;">Recommended Courses</h3>
            <a href="javascript:void(0)" class="text-sm font-semibold text-primary" onclick="Router.navigate('student-dashboard', { subView: 'explore' })">View All</a>
          </div>

          <div class="course-grid">
            ${recommendedCourses.map(c => renderCourseCardHtml(c, { inDashboard: true })).join('')}
          </div>
        </div>
      ` : ''}
    `;
  } else if (subView === 'explore') {
    bodyHtml = renderDashboardExplore();
  } else if (subView === 'course') {
    const courseId = Number(params.courseId) || (allCourses[0] && allCourses[0].id) || 1;
    const targetCourse = StorageManager.getCourseById(courseId) || allCourses[0];
    breadcrumbLabel = targetCourse ? targetCourse.title : 'Course Details';
    bodyHtml = renderDashboardCourseDetails(targetCourse ? targetCourse.id : courseId);
  } else if (subView === 'mylearning') {
    bodyHtml = `
      <div class="page-header-row">
        <div>
          <h2 class="page-title">My Learning</h2>
          <p class="page-subtitle">All your active and completed technology courses.</p>
        </div>
        <button class="btn btn-primary" onclick="Router.navigate('student-dashboard', { subView: 'explore' })">
          <i data-lucide="plus" style="width: 16px; height: 16px;"></i> Browse More
        </button>
      </div>

      ${enrolledCourses.length > 0 ? `
        <div class="course-grid">
          ${enrolledCourses.map(c => renderCourseCardHtml(c, { inDashboard: true })).join('')}
        </div>
      ` : `
        <div class="card" style="padding: 60px; text-align: center;">
          <i data-lucide="book-open" style="width: 48px; height: 48px; color: var(--text-muted); margin: 0 auto 16px auto;"></i>
          <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 8px;">No enrolled courses yet</h3>
          <p style="color: var(--text-muted); margin-bottom: 20px;">Explore our catalog of 12 industry-standard tech masterclasses.</p>
          <button class="btn btn-primary" onclick="Router.navigate('student-dashboard', { subView: 'explore' })">Explore Courses</button>
        </div>
      `}
    `;
  } else if (subView === 'wishlist') {
    const wishlistCourses = allCourses.filter(c => wishlist.includes(c.id));
    bodyHtml = `
      <div class="page-header-row">
        <div>
          <h2 class="page-title">Wishlist</h2>
          <p class="page-subtitle">Courses you have saved for later study.</p>
        </div>
      </div>

      ${wishlistCourses.length > 0 ? `
        <div class="course-grid">
          ${wishlistCourses.map(c => renderCourseCardHtml(c, { inDashboard: true })).join('')}
        </div>
      ` : `
        <div class="card" style="padding: 60px; text-align: center;">
          <i data-lucide="heart" style="width: 48px; height: 48px; color: var(--text-muted); margin: 0 auto 16px auto;"></i>
          <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 8px;">Your wishlist is empty</h3>
          <p style="color: var(--text-muted); margin-bottom: 20px;">Click the heart icon on any course to save it here for later.</p>
          <button class="btn btn-primary" onclick="Router.navigate('student-dashboard', { subView: 'explore' })">Explore Courses</button>
        </div>
      `}
    `;
  } else if (subView === 'assessments') {
    bodyHtml = `
      <div class="page-header-row">
        <div>
          <h2 class="page-title">Assessments & Quizzes</h2>
          <p class="page-subtitle">Test your knowledge across your enrolled curriculum to unlock certificates.</p>
        </div>
      </div>

      <div class="card table-responsive" style="overflow-x: auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Assessment Title</th>
              <th>Course</th>
              <th>Questions</th>
              <th>Passing Threshold</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${enrolledCourses.map(c => {
              const attempt = attempts[c.id];
              const isPassed = attempt && attempt.passed;
              const hasTaken = Boolean(attempt);
              return `
                <tr>
                  <td><strong>${c.title} Assessment</strong></td>
                  <td><span class="badge badge-blue">${c.category}</span></td>
                  <td>${(c.quiz && c.quiz.length) || 5} Questions</td>
                  <td>70% Score Required</td>
                  <td>
                    ${isPassed ? `
                      <span class="badge badge-green">Passed (${attempt.score}%)</span>
                    ` : hasTaken ? `
                      <span class="badge badge-yellow">Needs Retake (${attempt.score}%)</span>
                    ` : `
                      <span class="badge" style="background: #F1F5F9; color: #64748B;">Not Started</span>
                    `}
                  </td>
                  <td>
                    <button class="btn ${isPassed ? 'btn-secondary' : 'btn-primary'} btn-sm" onclick="Router.navigate('quiz', { courseId: ${c.id} })">
                      ${isPassed ? 'Review / Retake' : 'Start Assessment'}
                    </button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (subView === 'certificates') {
    bodyHtml = `
      <div class="page-header-row">
        <div>
          <h2 class="page-title">Verified Certificates</h2>
          <p class="page-subtitle">Official verifiable credentials earned through completed masterclasses.</p>
        </div>
      </div>

      ${certificates.length > 0 ? `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px;">
          ${certificates.map(cert => `
            <div class="card" style="padding: 24px; border: 1px solid #BFDBFE; background: #FFFFFF; position: relative;">
              <div class="flex items-center justify-between" style="margin-bottom: 16px;">
                <span class="badge badge-blue">Verified Credential</span>
                <span style="font-size: 0.75rem; font-family: monospace; font-weight: 700; color: var(--primary);">${cert.verificationCode || cert.id}</span>
              </div>
              <h3 style="font-size: 1.125rem; font-weight: 800; color: var(--text-main); margin-bottom: 8px;">${cert.courseTitle}</h3>
              <p style="font-size: 0.8125rem; color: var(--text-muted); margin-bottom: 16px;">Instructor: <strong>${cert.instructor || 'Verified Educator'}</strong> • Issued ${cert.issueDate}</p>
              
              <div class="flex gap-2">
                <button class="btn btn-primary btn-sm flex-1" onclick="Router.navigate('certificate', { certId: '${cert.id}' })">
                  <i data-lucide="eye" style="width: 14px; height: 14px;"></i> View & Print
                </button>
                <button class="btn btn-secondary btn-sm" onclick="copyCertificateLink('${cert.id}')" title="Copy Link">
                  <i data-lucide="share-2" style="width: 14px; height: 14px;"></i>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="card" style="padding: 60px; text-align: center;">
          <i data-lucide="award" style="width: 48px; height: 48px; color: var(--text-muted); margin: 0 auto 16px auto;"></i>
          <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 8px;">No certificates yet</h3>
          <p style="color: var(--text-muted); margin-bottom: 20px;">Finish 100% of course lessons and pass the final assessment with >= 70% to unlock your certificate.</p>
          <button class="btn btn-primary" onclick="Router.navigate('student-dashboard', { subView: 'mylearning' })">Go to My Courses</button>
        </div>
      `}
    `;
  } else if (subView === 'payments') {
    bodyHtml = `
      <div class="page-header-row">
        <div>
          <h2 class="page-title">Payment History</h2>
          <p class="page-subtitle">View and download official PDF tax invoices for your course enrollments.</p>
        </div>
      </div>

      <div class="card table-responsive" style="overflow-x: auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Course / Item</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Payment Method</th>
              <th>Status</th>
              <th>Receipt</th>
            </tr>
          </thead>
          <tbody>
            ${transactions.map(t => `
              <tr>
                <td><strong style="font-family: monospace;">${t.id}</strong></td>
                <td>${t.courseTitle}</td>
                <td>${t.date}</td>
                <td><strong>${formatPrice(t.amount)}</strong></td>
                <td>${t.paymentMethod || 'Credit Card'}</td>
                <td><span class="badge badge-green">Paid</span></td>
                <td>
                  <button class="btn btn-ghost btn-sm" onclick="downloadInvoice('${t.id}')">
                    <i data-lucide="download" style="width: 14px; height: 14px;"></i> Invoice
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (subView === 'notifications') {
    bodyHtml = `
      <div class="page-header-row">
        <div>
          <h2 class="page-title">Notifications Center</h2>
          <p class="page-subtitle">Real-time alerts, course announcements, and certificate updates.</p>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="StorageManager.markAllNotificationsRead(); Router.navigate('student-dashboard', { subView: 'notifications' });">
          <i data-lucide="check" style="width: 16px; height: 16px;"></i> Mark All as Read
        </button>
      </div>

      ${notifications.length > 0 ? `
        <div class="card" style="padding: 0; overflow: hidden;">
          ${notifications.map(n => `
            <div style="padding: 18px 24px; border-bottom: 1px solid var(--border); display: flex; align-items: flex-start; justify-content: space-between; background: ${n.read ? '#FFFFFF' : 'rgba(239, 246, 255, 0.5)'};">
              <div class="flex items-start gap-3">
                <div style="width: 40px; height: 40px; border-radius: 50%; background: ${n.read ? '#F1F5F9' : 'var(--primary-50)'}; color: ${n.read ? '#64748B' : 'var(--primary)'}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px;">
                  <i data-lucide="${n.type === 'certificate' ? 'award' : n.type === 'payment' ? 'credit-card' : 'bell'}" style="width: 20px; height: 20px;"></i>
                </div>
                <div>
                  <div style="font-weight: 700; font-size: 0.9375rem; color: var(--text-main); margin-bottom: 4px;">
                    ${n.title}
                    ${!n.read ? '<span class="badge badge-blue" style="margin-left: 8px; font-size: 0.6875rem;">New</span>' : ''}
                  </div>
                  <div style="font-size: 0.84375rem; color: var(--text-muted); line-height: 1.4; margin-bottom: 6px;">
                    ${n.message}
                  </div>
                  <div style="font-size: 0.75rem; color: #94A3B8;">${n.timestamp || (n.createdAt ? new Date(n.createdAt).toLocaleDateString() : 'Just now')}</div>
                </div>
              </div>
              <div>
                ${!n.read ? `
                  <button class="btn btn-ghost btn-sm" onclick="StorageManager.markNotificationRead('${n.id}'); Router.navigate('student-dashboard', { subView: 'notifications' });">
                    Mark Read
                  </button>
                ` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="card" style="padding: 60px; text-align: center;">
          <i data-lucide="bell" style="width: 48px; height: 48px; color: var(--text-muted); margin: 0 auto 16px auto;"></i>
          <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 8px;">No notifications</h3>
          <p style="color: var(--text-muted);">You're all caught up on course updates and certificates.</p>
        </div>
      `}
    `;
  } else if (subView === 'profile') {
    bodyHtml = `
      <div class="page-header-row">
        <div>
          <h2 class="page-title">Profile & Settings</h2>
          <p class="page-subtitle">Manage your personal learning account details and preferences.</p>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
        <div class="card" style="padding: 28px;">
          <h3 style="font-size: 1.125rem; font-weight: 800; margin-bottom: 20px;">Personal Information</h3>
          <form onsubmit="handleProfileSave(event)">
            <div class="form-group" style="margin-bottom: 16px;">
              <label class="form-label" for="profileName">Full Name</label>
              <input type="text" id="profileName" class="form-input" value="${currentUser.name}" required>
            </div>
            <div class="form-group" style="margin-bottom: 16px;">
              <label class="form-label" for="profileEmail">Email Address</label>
              <input type="email" id="profileEmail" class="form-input" value="${currentUser.email}" required>
            </div>
            <div class="form-group" style="margin-bottom: 24px;">
              <label class="form-label" for="profileBio">Bio & Learning Objectives</label>
              <textarea id="profileBio" class="form-input" rows="4">${currentUser.bio || 'Passionate software engineer building resilient web and cloud architectures.'}</textarea>
            </div>
            <button type="submit" class="btn btn-primary">Save Profile Changes</button>
          </form>
        </div>

        <div class="card" style="padding: 28px; text-align: center;">
          <img src="${currentUser.avatar}" alt="${currentUser.name}" style="width: 96px; height: 96px; border-radius: 50%; margin: 0 auto 16px auto; object-fit: cover; border: 3px solid #BFDBFE;">
          <h4 style="font-size: 1.125rem; font-weight: 700;">${currentUser.name}</h4>
          <span class="badge badge-blue" style="margin-top: 6px;">Verified Learner</span>
          <p style="font-size: 0.8125rem; color: var(--text-muted); margin-top: 12px;">Member since 2026 • Active Account</p>
          <button type="button" class="btn btn-secondary btn-sm w-full" style="margin-top: 20px;" onclick="openOnboardingModal()">
            <i data-lucide="sparkles" style="width: 14px; height: 14px;"></i> Edit Learning Interests
          </button>
        </div>
      </div>
    `;
  } else {
    bodyHtml = renderDashboardExplore();
  }

  return renderDashboardShell(subView, bodyHtml, breadcrumbLabel);
}

/* ==========================================================================
   DASHBOARD SHELL RENDERER (DOUBLE NAVIGATION: RAIL + SIDEBAR)
   ========================================================================== */
function renderDashboardShell(subView, contentHtml, breadcrumbLabel = '') {
  const currentUser = StorageManager.getCurrentUser() || INITIAL_DATA.demoUsers.student;
  const unreadCount = StorageManager.getUnreadCount();
  const recentNotifications = StorageManager.getNotifications().slice(0, 5);

  const sidebarNavItems = [
    { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
    { id: 'mylearning', label: 'My Learning', icon: 'book-open' },
    { id: 'explore', label: 'Explore Courses', icon: 'compass' },
    { id: 'wishlist', label: 'Wishlist', icon: 'heart' },
    { id: 'assessments', label: 'Assessments', icon: 'check-circle' },
    { id: 'certificates', label: 'Certificates', icon: 'award' },
    { id: 'payments', label: 'Payment History', icon: 'credit-card' },
    { id: 'notifications', label: 'Notifications', icon: 'bell', badge: unreadCount > 0 ? unreadCount : null },
    { id: 'profile', label: 'Profile & Settings', icon: 'settings' }
  ];

  const bottomNavItems = [
    { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
    { id: 'mylearning', label: 'Learning', icon: 'book-open' },
    { id: 'explore', label: 'Explore', icon: 'compass' },
    { id: 'profile', label: 'Profile', icon: 'user' }
  ];

  const viewLabels = {
    overview: 'Overview',
    mylearning: 'My Learning',
    explore: 'Explore Courses',
    course: breadcrumbLabel || 'Course Details',
    wishlist: 'Wishlist',
    assessments: 'Assessments',
    certificates: 'Certificates',
    payments: 'Payment History',
    notifications: 'Notifications',
    profile: 'Profile & Settings'
  };

  return `
    <div class="dashboard-viewport">
      <div class="dashboard-shell">
        <!-- Mobile Drawer Backdrop -->
        <div id="dashboardDrawerBackdrop" class="dashboard-drawer-backdrop" onclick="closeDashboardDrawer()"></div>

        <!-- 1. SLIM ICON RAIL (68px Fixed Full-Height) -->
        <div class="icon-rail">
          <div class="rail-logo" onclick="Router.navigate('student-dashboard', { subView: 'overview' })" title="Student Dashboard Overview"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></div>

          <div class="rail-icons-group">
            <button class="rail-btn ${subView === 'overview' ? 'active' : ''}" onclick="Router.navigate('student-dashboard', { subView: 'overview' })" title="Dashboard Overview">
              <i data-lucide="layout-grid" style="width: 20px; height: 20px;"></i>
            </button>
            <button class="rail-btn ${(subView === 'explore' || subView === 'course') ? 'active' : ''}" onclick="Router.navigate('student-dashboard', { subView: 'explore' })" title="Explore Courses">
              <i data-lucide="compass" style="width: 20px; height: 20px;"></i>
            </button>
            <button class="rail-btn ${subView === 'mylearning' ? 'active' : ''}" onclick="Router.navigate('student-dashboard', { subView: 'mylearning' })" title="My Learning">
              <i data-lucide="book-open" style="width: 20px; height: 20px;"></i>
            </button>
          </div>

          <div style="margin-top: auto; display: flex; flex-direction: column; gap: 12px; align-items: center;">
            <button class="rail-btn" onclick="logoutStudent()" title="Log Out">
              <i data-lucide="log-out" style="width: 20px; height: 20px;"></i>
            </button>
          </div>
        </div>

        <!-- 2. SECONDARY LABELED SIDEBAR (Full Height on Desktop; Slide-Over Drawer on Mobile) -->
        <aside id="dashboardSubSidebar" class="sub-sidebar" aria-label="Student workspace navigation">
          <div class="sidebar-drawer-header">
            <div class="flex items-center gap-2" style="font-family: var(--font-heading); font-weight: 800; font-size: 1.0625rem; cursor: pointer;" onclick="closeDashboardDrawer(); Router.navigate('student-dashboard', { subView: 'overview' })">
              <div class="brand-icon" style="width: 30px; height: 30px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </div>
              <span>Learnova</span>
            </div>
            <button type="button" class="btn btn-ghost btn-icon" style="width: 34px; height: 34px;" onclick="closeDashboardDrawer()" aria-label="Close menu">
              <i data-lucide="x" style="width: 18px; height: 18px;"></i>
            </button>
          </div>

          <div class="sidebar-section-title" style="cursor: pointer;" onclick="closeDashboardDrawer(); Router.navigate('student-dashboard', { subView: 'overview' })">STUDENT WORKSPACE</div>

          <div class="sidebar-nav-scroll">
            ${sidebarNavItems.map(item => {
              const isActive = subView === item.id || (subView === 'course' && item.id === 'explore');
              return `
                <div class="sidebar-nav-item ${isActive ? 'active' : ''}" onclick="closeDashboardDrawer(); Router.navigate('student-dashboard', { subView: '${item.id}' })" tabindex="0" role="button" aria-label="${item.label}">
                  <i data-lucide="${item.icon}" style="width: 18px; height: 18px;"></i>
                  <span>${item.label}</span>
                  ${item.badge ? `<span class="badge badge-blue" style="margin-left: auto; font-size: 0.6875rem; padding: 1px 6px;">${item.badge}</span>` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <!-- Pinned Bottom Upgrade Card + Log Out -->
          <div class="sidebar-bottom-pinned">
            <div class="sidebar-promo-card">
              <div style="font-weight: 700; margin-bottom: 4px;">Learnova Pro Access</div>
              <div style="font-size: 0.75rem; opacity: 0.85; line-height: 1.4; margin-bottom: 10px;">Unlimited access to all 12 tech masterclasses and verified certificates.</div>
              <button class="btn btn-primary btn-sm w-full" style="background: var(--primary);" onclick="showToast('Learnova Pro', 'Unlimited masterclass pass is unlocked in demo mode.', 'success')">
                Upgrade Now
              </button>
            </div>
            <div class="sidebar-nav-item sidebar-logout-item" onclick="closeDashboardDrawer(); logoutStudent()" tabindex="0" role="button" aria-label="Log Out">
              <i data-lucide="log-out" style="width: 18px; height: 18px;"></i>
              <span>Log Out</span>
            </div>
          </div>
        </aside>

        <!-- 3. MAIN DASHBOARD CONTENT (Fixed Topbar + Scrollable Body) -->
        <div class="dashboard-main-area">
          <!-- Fixed Topbar -->
          <div class="dashboard-topbar">
            <div class="flex items-center gap-3" style="min-width: 0;">
              <button type="button" id="dashboardDrawerBtn" class="dashboard-drawer-btn" onclick="toggleDashboardDrawer()" aria-label="Open navigation menu" aria-expanded="false">
                <i data-lucide="menu" style="width: 18px; height: 18px;"></i>
              </button>

              <div class="dashboard-mobile-brand" onclick="Router.navigate('student-dashboard', { subView: 'overview' })" title="Student Dashboard Overview">
                <div class="brand-icon" style="width: 30px; height: 30px; font-size: 0.875rem;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                </div>
                <span>Learnova</span>
              </div>

              <div class="breadcrumbs dashboard-breadcrumbs-wrap" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                <a href="javascript:void(0)" onclick="Router.navigate('student-dashboard', { subView: 'overview' })">Student</a>
                ${subView === 'course' ? `
                  <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
                  <a href="javascript:void(0)" onclick="Router.navigate('student-dashboard', { subView: 'explore' })">Explore</a>
                ` : ''}
                <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
                <span class="crumb-current">${viewLabels[subView] || subView}</span>
              </div>
            </div>

            <div class="topbar-actions">
              <div style="position: relative;">
                <div class="notification-bell" onclick="toggleNotificationDropdown(event)" title="Notifications" tabindex="0" role="button" aria-label="Notifications">
                  <i data-lucide="bell" style="width: 18px; height: 18px;"></i>
                  ${unreadCount > 0 ? `<div class="notification-badge-count">${unreadCount}</div>` : ''}
                </div>

                <!-- Notification Dropdown Menu -->
                <div id="notificationDropdown" class="notification-dropdown">
                  <div class="notification-dropdown-header">
                    <span style="font-weight: 700; font-size: 0.875rem;">Notifications</span>
                    ${unreadCount > 0 ? `
                      <button class="btn btn-ghost btn-sm" style="font-size: 0.75rem; padding: 2px 8px;" onclick="StorageManager.markAllNotificationsRead(); renderApp();">
                        Mark all read
                      </button>
                    ` : ''}
                  </div>
                  <div class="notification-dropdown-body">
                    ${recentNotifications.length > 0 ? recentNotifications.map(n => `
                      <div class="notification-item ${n.read ? 'read' : 'unread'}" onclick="StorageManager.markNotificationRead('${n.id}'); Router.navigate('student-dashboard', { subView: 'notifications' });">
                        <div style="font-weight: ${n.read ? '500' : '700'}; font-size: 0.8125rem; color: var(--text-main); margin-bottom: 2px;">
                          ${n.title}
                        </div>
                        <div style="font-size: 0.75rem; color: var(--text-muted); line-height: 1.3;">
                          ${n.message}
                        </div>
                        <div style="font-size: 0.6875rem; color: var(--primary); margin-top: 4px;">
                          ${n.timestamp || (n.createdAt ? new Date(n.createdAt).toLocaleDateString() : 'Just now')}
                        </div>
                      </div>
                    `).join('') : `
                      <div style="padding: 24px; text-align: center; color: var(--text-muted); font-size: 0.8125rem;">
                        No new notifications
                      </div>
                    `}
                  </div>
                  <div class="notification-dropdown-footer">
                    <a href="javascript:void(0)" onclick="toggleNotificationDropdown(); Router.navigate('student-dashboard', { subView: 'notifications' });" style="font-size: 0.75rem; font-weight: 700; color: var(--primary);">
                      View all notifications →
                    </a>
                  </div>
                </div>
              </div>

              <div class="user-profile-badge" onclick="Router.navigate('student-dashboard', { subView: 'profile' })" title="Profile & Settings">
                <img src="${currentUser.avatar}" alt="${currentUser.name}">
                <div style="text-align: left; line-height: 1.2;">
                  <div class="user-profile-badge-name" style="font-size: 0.8125rem; font-weight: 700;">${currentUser.name}</div>
                  <div style="font-size: 0.6875rem; color: var(--text-muted);">Student</div>
                </div>
              </div>

              <button class="btn btn-ghost btn-sm topbar-logout-btn" onclick="logoutStudent()" title="Log Out">
                <i data-lucide="log-out" style="width: 15px; height: 15px;"></i>
                <span class="desktop-only">Log Out</span>
              </button>
            </div>
          </div>

          <!-- Dynamic Sub-view Content (Only Scrollable Pane) -->
          <div class="dashboard-content-body">
            ${contentHtml}
          </div>

          <!-- Responsive Bottom Navigation (Mobile/Tablet <= 900px) -->
          <nav class="dashboard-bottom-nav" aria-label="Mobile dashboard navigation">
            ${bottomNavItems.map(item => {
              const isActive = subView === item.id || (subView === 'course' && item.id === 'explore');
              return `
                <button type="button" class="dashboard-bottom-btn ${isActive ? 'active' : ''}" onclick="Router.navigate('student-dashboard', { subView: '${item.id}' })">
                  <i data-lucide="${item.icon}" style="width: 18px; height: 18px;"></i>
                  <span>${item.label}</span>
                </button>
              `;
            }).join('')}
            <button type="button" class="dashboard-bottom-btn" onclick="toggleDashboardDrawer()">
              <i data-lucide="menu" style="width: 18px; height: 18px;"></i>
              <span>Menu</span>
            </button>
          </nav>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   AUTHENTICATION VIEWS
   ========================================================================== */
function renderGoogleSvg() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.05 21.22 7.21 24 12 24Z"/><path fill="#FBBC05" d="M5.02 14.03c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.17H1.01C.37 7.45 0 8.88 0 10.33c0 1.45.37 2.88 1.01 4.16l4.01-3.13Z" transform="translate(0 1.34)"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.29 0 12 0 7.21 0 3.05 2.78 1.01 6.83l4.01 3.14C6 7.02 8.75 4.8 12 4.8Z"/></svg>`;
}

function renderGithubSvg() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`;
}

function renderAuth(mode = 'login') {
  const isLogin = mode === 'login';
  const googleLabel = isLogin ? 'Sign in with Google' : 'Sign up with Google';
  const githubLabel = isLogin ? 'Sign in with GitHub' : 'Sign up with GitHub';

  return `
    ${renderPublicNav()}

    <div class="auth-wrapper">
      <div class="auth-card-split">
        <!-- Left Branded Side -->
        <div class="auth-side-brand">
          <div>
            <div class="brand-logo" style="color: #FFFFFF; margin-bottom: 24px;">
              <div class="brand-icon" style="background: #FFFFFF; color: var(--primary);">
                <i data-lucide="graduation-cap" style="width: 22px; height: 22px;"></i>
              </div>
              Learnova
            </div>
            <h2 style="color: #FFFFFF; font-size: 2rem; font-weight: 800; line-height: 1.2; margin-bottom: 12px;">
              Master In-Demand Technology Skills.
            </h2>
            <p style="color: rgba(255, 255, 255, 0.88); font-size: 0.9375rem; line-height: 1.6;">
              Join thousands of engineers, designers, and tech leaders building the future with hands-on courses.
            </p>
          </div>

          <div class="auth-quote-box">
            "Learnova is the best structured platform I have used to learn modern tech." — Daniel Osei
          </div>
        </div>

        <!-- Right Form Side -->
        <div class="auth-form-side">
          <div style="margin-bottom: 24px;">
            <h3 style="font-size: 1.625rem; font-weight: 800; margin-bottom: 6px;">
              ${isLogin ? 'Welcome Back' : 'Create Your Student Account'}
            </h3>
            <p style="color: var(--text-muted); font-size: 0.875rem;">
              ${isLogin ? 'Enter your credentials to access your courses.' : 'Start your tech learning journey for free.'}
            </p>
          </div>

          <div class="auth-social-row">
            <button type="button" id="googleAuthBtn" class="auth-social-btn" onclick="handleGoogleAuth('${mode}')">
              ${renderGoogleSvg()}
              <span>${googleLabel}</span>
            </button>
            <button type="button" id="githubAuthBtn" class="auth-social-btn" onclick="handleGithubAuth('${mode}')">
              ${renderGithubSvg()}
              <span>${githubLabel}</span>
            </button>
          </div>

          <div class="auth-divider"><span>or continue with email</span></div>

          ${isLogin ? `
            <form onsubmit="handleAuthSubmit(event, 'login')">
              <div class="form-group">
                <label class="form-label" for="authEmail">Email Address</label>
                <input type="email" id="authEmail" class="form-input" placeholder="you@domain.com" required>
              </div>
              <div class="form-group" style="margin-bottom: 14px;">
                <label class="form-label" for="authPassword">Password</label>
                <input type="password" id="authPassword" class="form-input" placeholder="••••••••" required>
              </div>
              <div class="auth-utility-row">
                <label class="auth-remember-label" for="authRememberMe">
                  <input type="checkbox" id="authRememberMe" checked>
                  <span>Remember me</span>
                </label>
                <a href="javascript:void(0)" class="text-primary font-semibold" onclick="Router.navigate('forgot-password')">Forgot password?</a>
              </div>
              <button type="submit" class="btn btn-primary w-full btn-lg">Sign In</button>
            </form>
            <div style="text-align: center; margin-top: 20px; font-size: 0.875rem; color: var(--text-muted);">
              Don't have an account? <a href="javascript:void(0)" class="text-primary font-semibold" onclick="Router.navigate('register')">Sign Up</a>
            </div>
          ` : `
            <form onsubmit="handleAuthSubmit(event, 'register')">
              <div class="form-group">
                <label class="form-label" for="regName">Full Name</label>
                <input type="text" id="regName" class="form-input" placeholder="Alex Johnson" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="regEmail">Email Address</label>
                <input type="email" id="regEmail" class="form-input" placeholder="alex@domain.com" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="regPassword">Password</label>
                <input type="password" id="regPassword" class="form-input" placeholder="At least 8 characters" minlength="8" required>
              </div>
              <button type="submit" class="btn btn-primary w-full btn-lg" style="margin-top: 6px;">Create Student Account</button>
            </form>
            <div style="text-align: center; margin-top: 20px; font-size: 0.875rem; color: var(--text-muted);">
              Already have an account? <a href="javascript:void(0)" class="text-primary font-semibold" onclick="Router.navigate('login')">Sign In</a>
            </div>
          `}

          <p class="auth-sim-note">Social sign-in is simulated in this demo.</p>
        </div>
      </div>
    </div>

    ${renderPublicFooter()}
  `;
}

/* ==========================================================================
   APP BOOTSTRAP & MAIN RENDER DISPATCHER
   ========================================================================== */
function renderApp() {
  const root = document.getElementById('app');
  if (!root) return;

  const guarded = Router.enforceGuards(AppState.currentView, AppState.currentParams);
  AppState.currentView = guarded.view;
  AppState.currentParams = guarded.params;

  const view = AppState.currentView;
  const params = AppState.currentParams;

  if (typeof document !== 'undefined' && document.body && document.body.classList) {
    document.body.classList.toggle('app-fullscreen-lock', view === 'student-dashboard' || view === 'course-player');
  }

  let html = '';

  if (view === 'home') {
    html = renderPublicHome();
  } else if (view === 'courses') {
    html = renderCourseDiscovery();
  } else if (view === 'course-details') {
    html = renderCourseDetails(params.courseId);
  } else if (view === 'course-player') {
    html = renderCoursePlayer(params.courseId, params.lessonId);
  } else if (view === 'quiz') {
    html = renderQuiz(params.courseId);
  } else if (view === 'student-dashboard') {
    html = renderStudentDashboard(params.subView || 'overview', params);
  } else if (view === 'login') {
    html = renderAuth('login');
  } else if (view === 'register') {
    html = renderAuth('register');
  } else if (view === 'forgot-password') {
    html = renderForgotPassword();
  } else if (view === 'certificate') {
    html = renderCertificateView(params.certId);
  } else {
    // 404 fallback
    html = renderPublicNav() + `
      <div class="container" style="padding: 100px 20px; text-align: center;">
        <h1 style="font-size: 4rem; font-weight: 800; color: var(--primary);">404</h1>
        <h2 style="font-size: 1.5rem; margin-bottom: 16px;">Page not found</h2>
        <p style="color: var(--text-muted); margin-bottom: 24px;">The page you're looking for doesn't exist.</p>
        <button class="btn btn-primary" onclick="Router.navigate('home')">Go Home</button>
      </div>
    ` + renderPublicFooter();
  }

  root.innerHTML = html;
  renderAllIcons();

  // Initialize view-specific charts if present
  initViewCharts();

  // Initialize homepage animations & counters
  if (view === 'home') {
    initStatsCountUp();
    initHowItWorksAnimation();
  }
}

/* ==========================================================================
   INTERACTIVE HANDLERS
   ========================================================================== */
function initViewCharts() {}

// Global Event Handlers
function handleHeroSearch(e) {
  if (e.key === 'Enter') executeHeroSearch();
}

function executeHeroSearch() {
  const query = document.getElementById('heroSearchQuery').value;
  const cat = document.getElementById('heroCategorySelect').value;
  AppState.filters.search = query;
  AppState.filters.category = cat;
  AppState.filters.page = 1;
  Router.navigate('courses');
}

function filterCategoryFromNav(catId) {
  AppState.filters.category = catId;
  AppState.filters.page = 1;
  if (AppState.currentView === 'student-dashboard') {
    Router.navigate('student-dashboard', { subView: 'explore' });
  } else {
    Router.navigate('courses');
  }
}

function handleDiscoverySearch(val) {
  AppState.filters.search = val;
  AppState.filters.page = 1;
  renderApp();
}

function handleCategoryFilter(cat) {
  AppState.filters.category = cat;
  AppState.filters.page = 1;
  renderApp();
}

function handleLevelFilter(level) {
  AppState.filters.level = level;
  AppState.filters.page = 1;
  renderApp();
}

function handlePriceFilter(price) {
  AppState.filters.price = price;
  AppState.filters.page = 1;
  renderApp();
}

function handleDurationFilter(duration) {
  AppState.filters.duration = duration;
  AppState.filters.page = 1;
  renderApp();
}

function handleSortFilter(sort) {
  AppState.filters.sort = sort;
  renderApp();
}

function setDiscoveryViewMode(mode) {
  AppState.viewMode = mode === 'list' ? 'list' : 'grid';
  renderApp();
}

function clearAllFilters() {
  AppState.filters = {
    category: 'all',
    level: 'all',
    price: 'all',
    duration: 'all',
    search: '',
    sort: 'popular',
    page: 1,
    perPage: 6
  };
  renderApp();
}

function changeDiscoveryPage(p) {
  AppState.filters.page = p;
  renderApp();
}

function handleWishlistToggle(e, courseId) {
  e.stopPropagation();
  if (!StorageManager.getCurrentUser()) {
    StorageManager.setPendingCourse(courseId);
    showToast('Create Account to Save', 'Register to bookmark courses in your wishlist.', 'info');
    Router.navigate('register');
    return;
  }
  const added = StorageManager.toggleWishlist(courseId);
  showToast(
    added ? 'Added to Wishlist' : 'Removed from Wishlist',
    added ? 'Course saved to your wishlist.' : 'Course removed.',
    'info'
  );
  renderApp();
}

function switchDetailTab(tabName, btn) {
  document.querySelectorAll('.pill-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.detail-tab-pane').forEach(p => p.style.display = 'none');
  btn.classList.add('active');
  const target = document.getElementById('tab-' + tabName);
  if (target) target.style.display = 'block';
}

function toggleCurriculumAccordion(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function toggleFaq(index) {
  const item = document.getElementById('faq-' + index);
  if (item) item.classList.toggle('open');
}

function toggleMobileNav() {
  const m = document.getElementById('mobileNavMenu');
  const btn = document.getElementById('mobileMenuBtn') || document.querySelector('.mobile-menu-btn');
  if (m) {
    const isOpening = !m.classList.contains('open');
    if (isOpening) {
      m.classList.add('open');
      m.setAttribute('aria-hidden', 'false');
      if (btn) {
        btn.setAttribute('aria-expanded', 'true');
        btn.setAttribute('aria-label', 'Close navigation menu');
        btn.innerHTML = `<i data-lucide="x" style="width: 22px; height: 22px;"></i>`;
      }
    } else {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Open navigation menu');
        btn.innerHTML = `<i data-lucide="menu" style="width: 22px; height: 22px;"></i>`;
      }
    }
    if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
  }
}

function closeMobileNav() {
  const m = document.getElementById('mobileNavMenu');
  const btn = document.getElementById('mobileMenuBtn') || document.querySelector('.mobile-menu-btn');
  if (m && m.classList.contains('open')) {
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Open navigation menu');
      btn.innerHTML = `<i data-lucide="menu" style="width: 22px; height: 22px;"></i>`;
    }
    if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
  }
}

function scrollToSection(id) {
  if (typeof closeMobileNav === 'function') closeMobileNav();
  if (AppState.currentView !== 'home') {
    Router.navigate('home');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 120);
    return;
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function handleNewsletter(e) {
  e.preventDefault();
  showToast('Subscribed!', 'Thank you for joining our weekly curriculum updates.', 'success');
  e.target.reset();
}

function handleFooterNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById('footerNewsletterEmail');
  const email = (input ? input.value : '').trim();
  if (!email || !email.includes('@')) {
    showToast('Invalid Email', 'Please enter a valid email address.', 'error');
    return;
  }

  try {
    const raw = localStorage.getItem('learnova_newsletter_subscribers');
    const list = raw ? JSON.parse(raw) : [];
    if (!list.includes(email)) {
      list.push(email);
      localStorage.setItem('learnova_newsletter_subscribers', JSON.stringify(list));
    }
  } catch (err) {
    console.warn('LocalStorage error:', err);
  }

  if (input) input.value = '';
  showToast('Subscribed!', `Subscribed with ${email}! (Demo confirmation saved)`, 'success');
}

function handleDemoSocialClick(network) {
  showToast(`Opening ${network}`, `Opening Learnova official ${network} channel (Demo link).`, 'info');
}

function openContactModal() {
  const bodyHtml = `
    <form id="contactForm" onsubmit="handleContactSubmit(event)" style="display: flex; flex-direction: column; gap: 16px;">
      <div>
        <label class="form-label" for="contactName">Your Full Name</label>
        <input type="text" id="contactName" class="form-input" placeholder="e.g. Alex Morgan" required>
      </div>
      <div>
        <label class="form-label" for="contactEmail">Your Email Address</label>
        <input type="email" id="contactEmail" class="form-input" placeholder="e.g. alex@example.com" required>
      </div>
      <div>
        <label class="form-label" for="contactSubject">Subject</label>
        <select id="contactSubject" class="form-select">
          <option value="General Inquiry">General Platform Inquiry</option>
          <option value="Course Question">Course & Curriculum Question</option>
          <option value="Technical Support">Technical & Login Support</option>
          <option value="Enterprise Team">Team & Enterprise Training</option>
        </select>
      </div>
      <div>
        <label class="form-label" for="contactMessage">Message</label>
        <textarea id="contactMessage" class="form-textarea" rows="4" placeholder="How can our support team help you succeed today?" required></textarea>
      </div>
      <div style="background: var(--primary-50); border: 1px solid var(--primary-100); border-radius: var(--radius-md); padding: 12px 14px; font-size: 0.8125rem; color: var(--primary-800); line-height: 1.45;">
        <strong>Demo Mode Notice:</strong> In this local simulation, your message is validated and logged to browser localStorage and developer console. No real email is dispatched to external mail servers.
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 8px;">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Send Message</button>
      </div>
    </form>
  `;
  openModal("Let's Connect With Us", bodyHtml, '');
}

function handleContactSubmit(e) {
  e.preventDefault();
  const name = (document.getElementById('contactName') ? document.getElementById('contactName').value : '').trim();
  const email = (document.getElementById('contactEmail') ? document.getElementById('contactEmail').value : '').trim();
  const subject = document.getElementById('contactSubject') ? document.getElementById('contactSubject').value : 'Inquiry';
  const message = (document.getElementById('contactMessage') ? document.getElementById('contactMessage').value : '').trim();

  if (!name || !email || !message) {
    showToast('Incomplete Form', 'Please fill in all required fields.', 'error');
    return;
  }

  // Store in LocalStorage demo log
  try {
    const raw = localStorage.getItem('learnova_contact_messages');
    const messages = raw ? JSON.parse(raw) : [];
    messages.push({ name, email, subject, message, date: new Date().toISOString() });
    localStorage.setItem('learnova_contact_messages', JSON.stringify(messages));
  } catch (err) {
    console.warn('LocalStorage notice:', err);
  }

  closeModal();
  showToast('Message Received! (Demo)', `Thank you, ${name}! Your inquiry regarding "${subject}" has been recorded.`, 'success');
}

function openLegalModal(type) {
  let title = '';
  let content = '';

  if (type === 'privacy') {
    title = 'Learnova Privacy Policy';
    content = `
      <div style="max-height: 60vh; overflow-y: auto; padding-right: 8px; font-size: 0.875rem; line-height: 1.65; color: var(--text-main);">
        <p style="margin-bottom: 14px;"><strong>Effective Date:</strong> January 1, 2026 • Version 2.4 (Demo Specification)</p>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">1. Information We Store Locally</h4>
        <p style="margin-bottom: 12px;">Learnova operates in browser local simulation mode. All user preferences, enrolled courses, module progress, quiz scores, simulated wallet balances, and certificates are persisted strictly in your browser's client-side <code>localStorage</code> container. No personally identifiable telemetry is sold to third parties.</p>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">2. Cookie & Session Tokens</h4>
        <p style="margin-bottom: 12px;">This platform does not deploy tracking cookies or cross-domain ad pixels. Student session state and hash routes are managed cleanly through localStorage and standard HTML5 location hash navigation.</p>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">3. Data Retention & Clearing</h4>
        <p style="margin-bottom: 12px;">You retain 100% control over your data. You can update your student profile or clear site storage at any time via your browser developer tools.</p>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">4. Contacting Privacy Governance</h4>
        <p>If you have questions regarding client-side data security practices, reach our support team at <code>privacy@learnova.demo</code>.</p>
      </div>
    `;
  } else if (type === 'terms') {
    title = 'Terms & Conditions of Service';
    content = `
      <div style="max-height: 60vh; overflow-y: auto; padding-right: 8px; font-size: 0.875rem; line-height: 1.65; color: var(--text-main);">
        <p style="margin-bottom: 14px;"><strong>Last Updated:</strong> January 2026 • Learnova Educational Platform</p>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">1. Acceptance of Terms</h4>
        <p style="margin-bottom: 12px;">By accessing Learnova, enrolling in courses, submitting quiz assessments, or accessing downloadable lesson files, you agree to comply with all standard platform community standards.</p>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">2. Educational & Demo Purpose</h4>
        <p style="margin-bottom: 12px;">Learnova is an interactive student e-learning platform showcasing modern web architectures, personalized learning workflows, and curriculum delivery. All courses, sample transactions, and certificates are authentic simulation entities.</p>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">3. Intellectual Property Rights</h4>
        <p style="margin-bottom: 12px;">Course materials, video transcripts, downloadable source repositories, and design system tokens are licensed for personal educational enrichment and career preparation.</p>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">4. Certificate Verification</h4>
        <p>Digital certificates issued by Learnova feature unique verification hashes and issue dates suitable for inclusion in developer portfolios and professional resumes.</p>
      </div>
    `;
  } else if (type === 'accessibility') {
    title = 'Accessibility Statement (WCAG 2.1 AA)';
    content = `
      <div style="max-height: 60vh; overflow-y: auto; padding-right: 8px; font-size: 0.875rem; line-height: 1.65; color: var(--text-main);">
        <p style="margin-bottom: 14px;">Learnova is dedicated to ensuring digital learning accessibility for people of all abilities.</p>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">1. Conformance Standards</h4>
        <p style="margin-bottom: 12px;">We target full conformance with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards across all public views, course players, and student learning dashboards.</p>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">2. Accessibility Features</h4>
        <ul style="padding-left: 20px; margin-bottom: 12px;">
          <li style="margin-bottom: 6px;"><strong>High Color Contrast:</strong> Text and interactive icons maintain minimum 4.5:1 contrast against light and dark backgrounds.</li>
          <li style="margin-bottom: 6px;"><strong>Keyboard Navigation:</strong> All navigation menus, course filters, quiz options, and modal windows are fully operable via Tab and Enter/Space keys.</li>
          <li style="margin-bottom: 6px;"><strong>Screen Reader Support:</strong> Semantic HTML landmarks (<code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;footer&gt;</code>) and explicit ARIA labels.</li>
          <li style="margin-bottom: 6px;"><strong>Reduced Motion:</strong> CSS media query <code>prefers-reduced-motion: reduce</code> eliminates transitions and count-up animations when requested by system settings.</li>
        </ul>
        <h4 style="font-size: 1rem; font-weight: 700; margin: 16px 0 8px;">3. Feedback & Assistance</h4>
        <p>If you encounter any accessibility barrier on Learnova, please contact our team via the <a href="javascript:void(0)" onclick="closeModal(); openContactModal();" style="color: var(--primary); font-weight: 600;">Contact Modal</a>.</p>
      </div>
    `;
  }

  const footerHtml = `<div style="text-align: right;"><button class="btn btn-primary" onclick="closeModal()">Close</button></div>`;
  openModal(title, content, footerHtml);
}

function openHelpCenterModal() {
  const content = `
    <div style="max-height: 60vh; overflow-y: auto; padding-right: 8px; font-size: 0.875rem; line-height: 1.6; color: var(--text-main);">
      <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 8px;">How can we help you?</h4>
      <p style="margin-bottom: 16px;">Browse common support topics or get in touch with our student assistance team:</p>
      <div style="display: grid; grid-template-columns: 1fr; gap: 12px; margin-bottom: 20px;">
        <div style="background: var(--bg-page); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 14px;">
          <div style="font-weight: 700; margin-bottom: 4px;">🎓 Accessing Courses & Certificates</div>
          <div style="font-size: 0.8125rem; color: var(--text-muted);">Enrolled courses appear instantly in your Student Dashboard under "My Learning". Certificates unlock automatically when you achieve 100% course completion.</div>
        </div>
        <div style="background: var(--bg-page); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 14px;">
          <div style="font-weight: 700; margin-bottom: 4px;">💳 Payments & Invoices</div>
          <div style="font-size: 0.8125rem; color: var(--text-muted);">Learnova provides simulated one-click checkout. You can download and print itemized receipts directly from your Student Payments tab.</div>
        </div>
        <div style="background: var(--bg-page); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 14px;">
          <div style="font-weight: 700; margin-bottom: 4px;">🧭 Exploring & Enrolling</div>
          <div style="font-size: 0.8125rem; color: var(--text-muted);">Sign in or create a free student account, then browse and enroll in all courses inside your Student Dashboard under Explore Courses.</div>
        </div>
      </div>
      <div style="display: flex; gap: 10px;">
        <button class="btn btn-primary" onclick="closeModal(); openContactModal();">Open Support Ticket</button>
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
      </div>
    </div>
  `;
  openModal('Learnova Help & Support Center', content, '');
}

let _statsAnimated = false;
function initStatsCountUp() {
  if (typeof document === 'undefined') return;
  const statsBand = document.getElementById('stats-band');
  if (!statsBand) return;

  const isReducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function runCountUp() {
    if (_statsAnimated) return;
    _statsAnimated = true;

    const statElements = typeof statsBand.querySelectorAll === 'function' 
      ? statsBand.querySelectorAll('.stat-number[data-stat-target]') 
      : (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function' ? document.querySelectorAll('.stat-number[data-stat-target]') : []);
    if (!statElements || !statElements.forEach) return;

    statElements.forEach(el => {
      const target = parseFloat(el.getAttribute ? el.getAttribute('data-stat-target') : 0);
      const prefix = (el.getAttribute ? el.getAttribute('data-stat-prefix') : null) || '';
      const suffix = (el.getAttribute ? el.getAttribute('data-stat-suffix') : null) || '';
      const isComma = el.getAttribute ? el.getAttribute('data-stat-format') === 'comma' : false;
      const decimals = parseInt((el.getAttribute ? el.getAttribute('data-stat-decimals') : null) || '0', 10);
      const hasStar = typeof el.querySelector === 'function' ? el.querySelector('.stat-star-icon') : null;

      if (isReducedMotion) {
        let formatted = decimals > 0 ? target.toFixed(decimals) : (isComma ? target.toLocaleString('en-US') : target);
        if (hasStar) {
          el.innerHTML = `<span class="stat-num-val">${prefix}${formatted}${suffix}</span><svg class="stat-star-icon" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
        } else {
          el.textContent = `${prefix}${formatted}${suffix}`;
        }
        return;
      }

      const duration = 1600; // ms
      const startTime = performance.now();

      function updateNumber(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = target * easeOut;

        let formatted = decimals > 0 ? currentVal.toFixed(decimals) : (isComma ? Math.floor(currentVal).toLocaleString('en-US') : Math.floor(currentVal));

        if (hasStar) {
          el.innerHTML = `<span class="stat-num-val">${prefix}${formatted}${suffix}</span><svg class="stat-star-icon" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
        } else {
          el.textContent = `${prefix}${formatted}${suffix}`;
        }

        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          let finalFormatted = decimals > 0 ? target.toFixed(decimals) : (isComma ? target.toLocaleString('en-US') : target);
          if (hasStar) {
            el.innerHTML = `<span class="stat-num-val">${prefix}${finalFormatted}${suffix}</span><svg class="stat-star-icon" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
          } else {
            el.textContent = `${prefix}${finalFormatted}${suffix}`;
          }
        }
      }
      requestAnimationFrame(updateNumber);
    });
  }

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCountUp();
          observer.disconnect();
        }
      });
    }, { threshold: 0.25 });
    observer.observe(statsBand);
  } else {
    runCountUp();
  }
}

function initHowItWorksAnimation() {
  if (typeof document === 'undefined') return;
  const hlwSection = document.getElementById('how-it-works-section');
  if (!hlwSection) return;

  const isReducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isReducedMotion) {
    hlwSection.classList.add('hlw-animated');
    return;
  }

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          hlwSection.classList.add('hlw-animated');
          observer.disconnect();
        }
      });
    }, { threshold: 0.15 });
    observer.observe(hlwSection);
  } else {
    hlwSection.classList.add('hlw-animated');
  }
}

function handleHeroStartLearning() {
  if (StorageManager.getCurrentUser()) {
    Router.navigate('student-dashboard', { subView: 'explore' });
  } else {
    Router.navigate('register');
  }
}

function handlePublicCourseAction(courseId) {
  if (StorageManager.getCurrentUser()) {
    Router.navigate('student-dashboard', { subView: 'course', courseId });
    return;
  }
  StorageManager.setPendingCourse(courseId);
  showToast('Create Student Account', 'Register for free to access and enroll in this course.', 'info');
  Router.navigate('register');
}

function completeStudentSignIn(userObj) {
  StorageManager.setCurrentUser(userObj);
  const pendingCourseId = StorageManager.getPendingCourse();
  if (pendingCourseId) {
    StorageManager.clearPendingCourse();
    Router.navigate('student-dashboard', { subView: 'course', courseId: pendingCourseId });
  } else {
    Router.navigate('student-dashboard', { subView: 'overview' });
  }
}

let _socialAuthPending = false;

function getOrCreateOAuthUser(provider) {
  const oauthKey = 'learnova_oauth_accounts';
  let store = {};
  try {
    const raw = localStorage.getItem(oauthKey);
    store = raw ? JSON.parse(raw) : {};
  } catch (e) {
    store = {};
  }

  if (store[provider] && store[provider].id) {
    return { ...store[provider] };
  }

  const labelName = provider === 'google' ? 'Google user' : 'GitHub user';
  const emailHandle = provider === 'google' ? 'google.user@learnova.demo' : 'github.user@learnova.demo';
  const newUser = {
    id: 'stu-' + provider + '-demo',
    name: labelName,
    email: emailHandle,
    provider,
    avatar: INITIAL_DATA.demoUsers.student.avatar,
    joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    bio: `Technology learner signed in via ${provider === 'google' ? 'Google' : 'GitHub'} on Learnova.`
  };

  store[provider] = newUser;
  try {
    localStorage.setItem(oauthKey, JSON.stringify(store));
  } catch (e) {}
  return { ...newUser };
}

function runSocialAuthFlow(provider, mode) {
  if (_socialAuthPending) return;
  const isLogin = mode === 'login';
  const providerTitle = provider === 'google' ? 'Google' : 'GitHub';
  const btnId = provider === 'google' ? 'googleAuthBtn' : 'githubAuthBtn';
  const otherBtnId = provider === 'google' ? 'githubAuthBtn' : 'googleAuthBtn';

  const finalize = () => {
    _socialAuthPending = false;
    const userObj = getOrCreateOAuthUser(provider);
    showToast('Signed In', `Welcome, ${userObj.name}!`, 'success');
    completeStudentSignIn(userObj);
  };

  const activeBtn = typeof document !== 'undefined' ? document.getElementById(btnId) : null;
  const otherBtn = typeof document !== 'undefined' ? document.getElementById(otherBtnId) : null;

  if (!activeBtn) {
    finalize();
    return;
  }

  _socialAuthPending = true;
  activeBtn.disabled = true;
  if (otherBtn) otherBtn.disabled = true;
  activeBtn.innerHTML = `<span class="auth-spinner" aria-hidden="true"></span><span>${isLogin ? 'Signing in' : 'Signing up'} with ${providerTitle}...</span>`;

  setTimeout(finalize, 420);
}

function handleGoogleAuth(mode = 'login') {
  runSocialAuthFlow('google', mode);
}

function handleGithubAuth(mode = 'login') {
  runSocialAuthFlow('github', mode);
}

function toggleDashboardDrawer() {
  const sidebar = document.getElementById('dashboardSubSidebar');
  const backdrop = document.getElementById('dashboardDrawerBackdrop');
  const btn = document.getElementById('dashboardDrawerBtn');
  if (!sidebar) return;
  const isOpen = sidebar.classList.toggle('drawer-open');
  if (backdrop) backdrop.classList.toggle('open', isOpen);
  if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

function closeDashboardDrawer() {
  const sidebar = document.getElementById('dashboardSubSidebar');
  const backdrop = document.getElementById('dashboardDrawerBackdrop');
  const btn = document.getElementById('dashboardDrawerBtn');
  if (sidebar) sidebar.classList.remove('drawer-open');
  if (backdrop) backdrop.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function syncOAuthProfile(user) {
  if (!user || !user.provider) return;
  try {
    const oauthKey = 'learnova_oauth_accounts';
    const raw = localStorage.getItem(oauthKey);
    const store = raw ? JSON.parse(raw) : {};
    store[user.provider] = { ...user };
    localStorage.setItem(oauthKey, JSON.stringify(store));
  } catch (e) {}
}

function logoutStudent() {
  const current = StorageManager.getCurrentUser();
  if (current) syncOAuthProfile(current);
  closeDashboardDrawer();
  StorageManager.setCurrentUser(null);
  StorageManager.clearPendingCourse();
  showToast('Signed Out', 'You have been signed out of your student account.', 'info');
  Router.navigate('home');
}

function handleAuthSubmit(e, mode) {
  e.preventDefault();
  if (mode === 'login') {
    const emailEl = document.getElementById('authEmail');
    const email = emailEl ? emailEl.value.trim() : 'student@learnova.com';
    const baseUser = { ...INITIAL_DATA.demoUsers.student };
    if (email && email.toLowerCase() !== baseUser.email.toLowerCase()) {
      const derivedName = email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      baseUser.email = email;
      baseUser.name = derivedName || baseUser.name;
    }
    showToast('Welcome Back!', `Signed in as ${baseUser.name}.`, 'success');
    completeStudentSignIn(baseUser);
  } else {
    const nameEl = document.getElementById('regName');
    const emailEl = document.getElementById('regEmail');
    const name = nameEl ? nameEl.value.trim() : 'Alex Johnson';
    const email = emailEl ? emailEl.value.trim() : 'alex@learnova.com';
    const newUser = {
      id: 'stu-' + Date.now(),
      name: name || 'Student Learner',
      email: email || 'student@learnova.com',
      avatar: INITIAL_DATA.demoUsers.student.avatar,
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      bio: 'Technology learner building job-ready skills on Learnova.'
    };
    try {
      localStorage.removeItem(StorageManager.KEYS.ONBOARDING_DONE);
    } catch (err) {}
    showToast('Account Created!', `Welcome to Learnova, ${newUser.name}.`, 'success');
    completeStudentSignIn(newUser);
  }
}

function openOnboardingModal() {
  const user = StorageManager.getCurrentUser() || INITIAL_DATA.demoUsers.student;
  const savedInterests = user.interests || [];
  const savedLevel = user.experienceLevel || 'Beginner';
  const topics = ['UI/UX Design', 'Web Development', 'React.js', 'Python Programming', 'Data Analytics', 'SQL Databases', 'AI & Automation', 'Cybersecurity', 'Product Management'];

  const bodyHtml = `
    <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 16px;">Select your primary tech interests and experience level to tailor your course recommendations.</p>
    <div class="interest-chips-grid" style="margin: 0 0 20px 0;">
      ${topics.map(chip => `
        <div class="selectable-chip ${savedInterests.includes(chip) ? 'selected' : ''}" data-interest="${chip}" onclick="this.classList.toggle('selected')">${chip}</div>
      `).join('')}
    </div>
    <div class="form-group">
      <label class="form-label" for="onboardModalLevel">What is your current experience level?</label>
      <select class="form-select" id="onboardModalLevel">
        <option value="Beginner" ${savedLevel === 'Beginner' ? 'selected' : ''}>Beginner (New to tech)</option>
        <option value="Intermediate" ${savedLevel === 'Intermediate' ? 'selected' : ''}>Intermediate (Have built a few projects)</option>
        <option value="Advanced" ${savedLevel === 'Advanced' ? 'selected' : ''}>Advanced (Working professional)</option>
      </select>
    </div>
  `;

  const footerHtml = `
    <div class="flex justify-between items-center w-full" style="gap: 12px;">
      <button type="button" class="btn btn-ghost" onclick="closeModal(); dismissOnboardingBanner();">Skip for now</button>
      <button type="button" class="btn btn-primary" onclick="saveOnboardingPreferences()">
        Save Preferences
        <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>
      </button>
    </div>
  `;

  openModal('Personalize Your Learning Path', bodyHtml, footerHtml);
  renderAllIcons();
}

function saveOnboardingPreferences() {
  const selectedChips = Array.from(document.querySelectorAll('#modalBackdrop .selectable-chip.selected'))
    .map(el => el.getAttribute('data-interest') || el.textContent.trim());
  const levelEl = document.getElementById('onboardModalLevel');
  const experienceLevel = levelEl ? levelEl.value : 'Beginner';

  const current = StorageManager.getCurrentUser();
  if (current) {
    current.interests = selectedChips;
    current.experienceLevel = experienceLevel;
    StorageManager.setCurrentUser(current);
    syncOAuthProfile(current);
  }
  StorageManager.dismissOnboarding();
  closeModal();
  showToast('Preferences Saved', 'Your dashboard course recommendations have been updated.', 'success');
  renderApp();
}

function dismissOnboardingBanner() {
  StorageManager.dismissOnboarding();
  const banner = document.getElementById('onboardingBanner');
  if (banner) {
    banner.remove();
  } else {
    renderApp();
  }
}

function handleFreeEnrollment(courseId) {
  if (!StorageManager.getCurrentUser()) {
    StorageManager.setPendingCourse(courseId);
    showToast('Sign In Required', 'Please sign in to enroll in this course.', 'info');
    Router.navigate('login');
    return;
  }
  StorageManager.enrollCourse(courseId);
  showToast('Enrolled!', 'Free enrollment successful. Opening course player...', 'success');
  Router.navigate('course-player', { courseId });
}

function openCheckoutModal(courseId) {
  if (!StorageManager.getCurrentUser()) {
    StorageManager.setPendingCourse(courseId);
    showToast('Sign In Required', 'Please sign in before completing course checkout.', 'info');
    Router.navigate('login');
    return;
  }
  const course = StorageManager.getCourseById(courseId);
  const user = StorageManager.getCurrentUser() || INITIAL_DATA.demoUsers.student;
  const html = `
    <div style="margin-bottom: 20px;">
      <div style="font-size: 0.875rem; color: var(--text-muted);">Order Summary</div>
      <div style="font-size: 1.25rem; font-weight: 800; margin: 4px 0;">${course.title}</div>
      <div style="font-size: 1.5rem; font-weight: 800; color: var(--primary);">${formatPrice(course.price)}</div>
    </div>

    <form onsubmit="handlePaymentSubmit(event, ${course.id}, ${course.price})">
      <div class="form-group">
        <label class="form-label">Name on Card</label>
        <input type="text" class="form-input" required value="${user.name}">
      </div>
      <div class="form-group">
        <label class="form-label">Card Number (Demo Simulated)</label>
        <input type="text" class="form-input" required value="4242 •••• •••• 4242">
      </div>
      <div class="flex gap-4">
        <div class="form-group" style="flex: 1;">
          <label class="form-label">Expires</label>
          <input type="text" class="form-input" required value="12/28">
        </div>
        <div class="form-group" style="flex: 1;">
          <label class="form-label">CVC</label>
          <input type="text" class="form-input" required value="912">
        </div>
      </div>
      <button type="submit" class="btn btn-primary btn-lg w-full" style="margin-top: 10px;">
        Complete Demo Payment (${formatPrice(course.price)})
      </button>
    </form>
  `;
  openModal('Secure Checkout', html);
}

function handlePaymentSubmit(e, courseId, amount) {
  e.preventDefault();
  if (!StorageManager.getCurrentUser()) {
    closeModal();
    StorageManager.setPendingCourse(courseId);
    Router.navigate('login');
    return;
  }
  closeModal();
  StorageManager.enrollCourse(courseId);
  StorageManager.addTransaction({
    id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
    courseId,
    courseTitle: StorageManager.getCourseById(courseId).title,
    amount,
    date: new Date().toISOString().split('T')[0],
    status: 'Completed',
    paymentMethod: 'Demo Card (•••• 4242)'
  });

  showToast('Payment Successful!', 'Course unlocked and added to My Learning.', 'success');
  Router.navigate('course-player', { courseId });
}

function openHeroDemoVideo() {
  openVideoPreviewModal('Learnova Platform Overview', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4');
}

function openVideoPreviewModal(title, videoUrl) {
  const html = `
    <div style="aspect-ratio: 16/9; background: #000; border-radius: var(--radius-lg); overflow: hidden;">
      <video controls autoplay style="width: 100%; height: 100%;" src="${videoUrl}"></video>
    </div>
  `;
  openModal(title, html);
}

function togglePlayPauseVideo() {
  const vid = document.getElementById('mainCourseVideo');
  const icon = document.getElementById('playPauseIcon');
  if (vid) {
    if (vid.paused) {
      vid.play();
      if (icon) icon.setAttribute('data-lucide', 'pause');
    } else {
      vid.pause();
      if (icon) icon.setAttribute('data-lucide', 'play');
    }
    renderAllIcons();
  }
}

function handleVideoScrub(e) {
  const vid = document.getElementById('mainCourseVideo');
  const fill = document.getElementById('videoScrubberFill');
  if (vid) {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    vid.currentTime = pos * vid.duration;
    if (fill) fill.style.width = (pos * 100) + '%';
  }
}

function changePlaybackSpeed() {
  const vid = document.getElementById('mainCourseVideo');
  if (vid) {
    if (vid.playbackRate === 1.0) vid.playbackRate = 1.25;
    else if (vid.playbackRate === 1.25) vid.playbackRate = 1.5;
    else if (vid.playbackRate === 1.5) vid.playbackRate = 2.0;
    else vid.playbackRate = 1.0;
    showToast('Playback Speed', `Set to ${vid.playbackRate}x`, 'info');
  }
}

function toggleFullscreenVideo() {
  const vid = document.getElementById('mainCourseVideo');
  if (vid) {
    if (vid.requestFullscreen) vid.requestFullscreen();
  }
}


function checkAndAwardCourseCompletion(courseId) {
  const enrollments = StorageManager.getEnrollments();
  let enrollment = enrollments.find(e => e.courseId === courseId);
  if (!enrollment) return;
  const course = StorageManager.getCourseById(courseId);
  if (!course) return;

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = (enrollment.completedLessons || []).length;
  enrollment.progress = Math.min(100, Math.round((completedCount / totalLessons) * 100));

  // Check quiz attempts
  const attempts = StorageManager.getQuizAttempts() || {};
  const attempt = attempts[courseId];
  const passedQuiz = attempt && attempt.passed && attempt.score >= 70;

  if (enrollment.progress === 100 && passedQuiz && !enrollment.completed) {
    enrollment.completed = true;
    enrollment.completedAt = new Date().toISOString().split('T')[0];
    const certId = 'CERT-' + Math.floor(100000 + Math.random() * 900000);
    const cert = {
      id: certId,
      courseId: course.id,
      courseTitle: course.title,
      issueDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      instructor: course.instructorName,
      studentName: (StorageManager.getCurrentUser() || INITIAL_DATA.demoUsers.student).name,
      score: attempt.score,
      verificationCode: 'LNV-' + Math.floor(100000 + Math.random() * 900000)
    };
    StorageManager.addCertificate(cert);
    enrollment.certificateId = certId;

    StorageManager.addNotification({
      type: 'certificate',
      title: 'Certificate Awarded: ' + course.title,
      message: 'Congratulations! You achieved a passing score of ' + attempt.score + '% on your assessment and unlocked your verified credential.',
      timestamp: 'Just now'
    });

    openModal('🎉 Course Mastered & Certificate Earned!', `
      <div style="text-align: center; padding: 12px 0;">
        <div style="width: 72px; height: 72px; border-radius: 50%; background: #DCFCE7; color: #16A34A; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
          <i data-lucide="award" style="width: 36px; height: 36px;"></i>
        </div>
        <h4 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 8px;">Technical Mastery Verified!</h4>
        <p style="color: var(--text-muted); font-size: 0.9375rem; margin-bottom: 20px; line-height: 1.5;">
          You watched 100% of lessons and scored <strong>${attempt.score}%</strong> on the comprehensive technical assessment.
        </p>
        <div style="background: var(--bg-main); padding: 14px 18px; border-radius: var(--radius-md); border: 1px solid var(--border); display: inline-block; text-align: left; margin-bottom: 24px;">
          <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">Credential Code</div>
          <div style="font-family: monospace; font-size: 1.0625rem; font-weight: 800; color: var(--primary);">${cert.verificationCode}</div>
        </div>
        <div class="flex gap-3 justify-center">
          <button class="btn btn-secondary" onclick="closeModal(); Router.navigate('student-dashboard', { subView: 'mylearning' });">Go to My Courses</button>
          <button class="btn btn-primary" onclick="closeModal(); Router.navigate('certificate', { certId: '${cert.id}' });">View Certificate</button>
        </div>
      </div>
    `);
  } else if (enrollment.progress === 100 && !passedQuiz) {
    showToast('All Lessons Watched!', 'Pass the final assessment with >= 70% to claim your verified certificate.', 'info');
  }

  StorageManager.saveEnrollments(enrollments);
}

function markLessonCompletedAndNext(courseId, lessonId) {
  const enrollments = StorageManager.getEnrollments();
  let enrollment = enrollments.find(e => e.courseId === courseId);
  if (!enrollment) {
    StorageManager.enrollCourse(courseId);
    enrollment = StorageManager.getEnrollments().find(e => e.courseId === courseId);
  }
  if (!enrollment.completedLessons) enrollment.completedLessons = [];
  if (!enrollment.completedLessons.includes(lessonId)) {
    enrollment.completedLessons.push(lessonId);
  }

  StorageManager.saveEnrollments(enrollments);
  checkAndAwardCourseCompletion(courseId);

  const updatedEnrollment = StorageManager.getEnrollments().find(e => e.courseId === courseId);
  showToast('Lesson Completed!', 'Progress updated to ' + updatedEnrollment.progress + '%', 'success');

  navigateNextLesson(courseId, lessonId);
}

function handleQuizSubmit(e, courseId) {
  e.preventDefault();
  const course = StorageManager.getCourseById(courseId);
  const quiz = course.quiz || INITIAL_DATA.courses[0].quiz;
  const form = e.target;
  let correctCount = 0;

  quiz.forEach((q, idx) => {
    const val = form['q_' + idx].value;
    const isCorrect = parseInt(val) === q.correct;
    if (isCorrect) correctCount++;

    const exp = document.getElementById('explanation-' + idx);
    if (exp) exp.style.display = 'block';

    const label = document.getElementById('opt-label-' + idx + '-' + val);
    if (label) {
      label.classList.add(isCorrect ? 'correct' : 'incorrect');
    }
  });

  const score = Math.round((correctCount / quiz.length) * 100);
  const passed = score >= 70;
  StorageManager.saveQuizAttempt(courseId, score, passed);

  checkAndAwardCourseCompletion(courseId);

  if (passed) {
    showToast('Assessment Passed!', 'You scored ' + score + '%. Great job!', 'success');
  } else {
    showToast('Assessment Needs Improvement', 'You scored ' + score + '%. Review explanations and try again.', 'warning');
  }
}

function handleProfileSave(e) {
  e.preventDefault();
  const name = document.getElementById('profileName').value;
  const email = document.getElementById('profileEmail').value;
  const bio = document.getElementById('profileBio').value;

  const current = StorageManager.getCurrentUser();
  if (current) {
    current.name = name;
    current.email = email;
    current.bio = bio;
    StorageManager.setCurrentUser(current);
    syncOAuthProfile(current);
    showToast('Profile Updated', 'Changes saved successfully to LocalStorage.', 'success');
    renderApp();
  }
}

function printCertificate(certId) {
  window.print();
}

function shareCourse(title) {
  if (navigator.share) {
    navigator.share({ title, url: window.location.href });
  } else {
    navigator.clipboard.writeText(window.location.href);
    showToast('Link Copied', 'Course URL copied to clipboard.', 'info');
  }
}

// Global initialization & URL hash history routing
window.addEventListener('DOMContentLoaded', () => {
  StorageManager.init();
  Router.restoreFromHash();
  renderApp();
});

window.addEventListener('popstate', () => {
  closeModal();
  closeMobileNav();
  closeDashboardDrawer();
  Router.restoreFromHash();
  renderApp();
});

window.addEventListener('hashchange', () => {
  closeModal();
  closeMobileNav();
  closeDashboardDrawer();
  Router.restoreFromHash();
  renderApp();
});


function renderForgotPassword() {
  return renderPublicNav() + `
    <div class="container" style="padding: 60px 20px; max-width: 520px; margin: 0 auto;">
      <div class="card" style="padding: 40px; border-radius: var(--radius-xl); box-shadow: var(--shadow-md);">
        <div style="text-align: center; margin-bottom: 28px;">
          <div style="width: 56px; height: 56px; border-radius: 50%; background: var(--primary-50); color: var(--primary); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
            <i data-lucide="key-round" style="width: 28px; height: 28px;"></i>
          </div>
          <h2 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main); margin-bottom: 8px;">Reset Password</h2>
          <p style="font-size: 0.875rem; color: var(--text-muted); line-height: 1.5;">
            Enter your account email and we'll simulate sending you a password reset link.
          </p>
        </div>

        <form id="forgotPasswordForm" onsubmit="handleForgotPasswordSubmit(event)">
          <div class="form-group" style="margin-bottom: 20px;">
            <label class="form-label" for="resetEmail">Email Address</label>
            <input type="email" id="resetEmail" class="form-input" placeholder="e.g. alex.chen@example.com" value="alex.chen@example.com" required>
          </div>

          <div id="resetSuccessNotice" style="display: none; background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: var(--radius-md); padding: 14px 16px; margin-bottom: 20px; color: #065F46; font-size: 0.8125rem; line-height: 1.5;">
            <div style="font-weight: 700; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
              <i data-lucide="check-circle" style="width: 16px; height: 16px;"></i> Demo Reset Link Generated
            </div>
            A simulated password reset link has been created for <strong id="resetTargetEmail"></strong>. In a live system, this sends an automated email with an expiring token. No actual email is sent in demo mode.
          </div>

          <button type="submit" id="resetSubmitBtn" class="btn btn-primary w-full" style="margin-bottom: 16px;">
            Send Password Reset Link
          </button>
        </form>

        <div style="text-align: center; font-size: 0.875rem;">
          <a href="javascript:void(0)" class="text-primary font-semibold" onclick="Router.navigate('login')">
            ← Back to Sign In
          </a>
        </div>
      </div>
    </div>
  ` + renderPublicFooter();
}

function handleForgotPasswordSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById('resetEmail');
  const email = emailInput ? emailInput.value.trim() : '';
  if (!email) return;

  const notice = document.getElementById('resetSuccessNotice');
  const targetSpan = document.getElementById('resetTargetEmail');
  const btn = document.getElementById('resetSubmitBtn');

  if (notice && targetSpan) {
    targetSpan.textContent = email;
    notice.style.display = 'block';
    if (btn) btn.textContent = 'Resend Demo Link';
    showToast('Reset Simulated', 'Demo reset link generated for ' + email, 'success');
    if (typeof lucide !== 'undefined') renderAllIcons();
  }
}


function renderCertificateView(certId) {
  const certificates = StorageManager.getCertificates();
  let cert = certificates.find(c => c.id === certId || String(c.courseId) === String(certId));
  if (!cert) {
    cert = certificates[0] || {
      id: 'CERT-1001',
      courseId: 1,
      courseTitle: 'Full-Stack React & Node Architecture',
      issueDate: 'October 15, 2026',
      instructor: 'Alex Rivera',
      studentName: 'Alex Chen',
      verificationCode: 'LNV-8921-2026'
    };
  }

  const studentName = cert.studentName || (StorageManager.getCurrentUser() || INITIAL_DATA.demoUsers.student).name;

  return renderPublicNav() + `
    <div class="certificate-view-container">
      <div class="cert-actions-bar flex items-center justify-between" style="margin-bottom: 24px;">
        <button class="btn btn-ghost" onclick="Router.navigate('student-dashboard', { subView: 'certificates' })">
          <i data-lucide="arrow-left" style="width: 16px; height: 16px;"></i> Back to Certificates
        </button>
        <div class="flex gap-3">
          <button class="btn btn-secondary" onclick="copyCertificateLink('${cert.id}')">
            <i data-lucide="share-2" style="width: 16px; height: 16px;"></i> Copy Verification Link
          </button>
          <button class="btn btn-primary" onclick="window.print()">
            <i data-lucide="printer" style="width: 16px; height: 16px;"></i> Print / Save PDF
          </button>
        </div>
      </div>

      <div class="certificate-frame">
        <div class="certificate-header-badge">
          <i data-lucide="shield-check" style="width: 16px; height: 16px;"></i>
          OFFICIALLY VERIFIED LEARNOVA CREDENTIAL
        </div>

        <div style="font-size: 0.875rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 12px; font-weight: 700;">
          Certificate of Completion
        </div>

        <h1 class="certificate-title">Learnova Masterclass</h1>

        <p style="color: var(--text-muted); font-size: 1rem; margin-top: 16px;">This acknowledges that</p>
        <div class="certificate-recipient">${studentName}</div>
        <p style="color: var(--text-muted); font-size: 1rem; max-width: 620px; margin: 0 auto;">
          has successfully fulfilled all technical curriculum requirements, passed comprehensive assessments, and mastered
        </p>

        <h2 class="certificate-course-title">${cert.courseTitle}</h2>

        <div class="certificate-footer-grid">
          <div style="text-align: left;">
            <div style="font-family: 'Brush Script MT', cursive, serif; font-size: 1.75rem; color: #1E293B; margin-bottom: 4px;">
              ${cert.instructor || 'Alex Rivera'}
            </div>
            <div style="border-top: 1px solid #CBD5E1; padding-top: 6px; font-size: 0.8125rem; color: var(--text-muted); font-weight: 600;">
              Instructor & Lead Architect
            </div>
          </div>

          <div>
            <div class="certificate-seal">
              <i data-lucide="award" style="width: 36px; height: 36px;"></i>
            </div>
            <div style="font-size: 0.6875rem; font-weight: 800; color: var(--primary); margin-top: 6px; text-transform: uppercase; letter-spacing: 0.05em;">
              Verified Grade
            </div>
          </div>

          <div style="text-align: right;">
            <div style="font-size: 0.9375rem; font-weight: 700; color: var(--text-main); margin-bottom: 4px;">
              ${cert.issueDate}
            </div>
            <div style="border-top: 1px solid #CBD5E1; padding-top: 6px; font-size: 0.8125rem; color: var(--text-muted); font-weight: 600;">
              Date of Issuance
            </div>
          </div>
        </div>

        <div style="margin-top: 36px; padding: 12px 18px; background: rgba(239, 246, 255, 0.6); border-radius: var(--radius-md); display: inline-flex; align-items: center; gap: 16px; font-size: 0.75rem; color: var(--text-muted);">
          <span>Credential ID: <strong style="font-family: monospace; color: var(--text-main);">${cert.verificationCode || cert.id}</strong></span>
          <span>•</span>
          <span>Security Hash: <code style="color: var(--primary); font-size: 0.75rem;">SHA256:${(cert.id || 'CERT').toLowerCase()}981a</code></span>
        </div>
      </div>
    </div>
  ` + renderPublicFooter();
}

function copyCertificateLink(certId) {
  const url = window.location.origin + window.location.pathname + '#/certificate/' + certId;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url);
    showToast('Credential Link Copied', 'Public verification link copied to clipboard.', 'success');
  } else {
    showToast('Credential Link', url, 'info');
  }
}


function toggleNotificationDropdown(e) {
  if (e) e.stopPropagation();
  const dropdown = document.getElementById('notificationDropdown');
  if (!dropdown) return;
  const isVisible = dropdown.style.display === 'block';
  dropdown.style.display = isVisible ? 'none' : 'block';
  if (!isVisible && typeof lucide !== 'undefined') {
    renderAllIcons();
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('click', (e) => {
    const dropdown = document.getElementById('notificationDropdown');
    const bell = document.querySelector('.notification-bell');
    if (dropdown && dropdown.style.display === 'block') {
      if (!dropdown.contains(e.target) && (!bell || !bell.contains(e.target))) {
        dropdown.style.display = 'none';
      }
    }
  });
}


function downloadInvoice(txnId) {
  const currentUser = StorageManager.getCurrentUser() || INITIAL_DATA.demoUsers.student;
  const transactions = StorageManager.getTransactions();
  const txn = transactions.find(t => t.id === txnId) || transactions[0] || {
    id: txnId,
    courseTitle: 'Full-Stack React & Node Architecture',
    amount: 89,
    date: '2026-10-12',
    paymentMethod: 'Visa ···· 4242'
  };

  openModal('Official Receipt: ' + txn.id, `
    <div class="invoice-container">
      <div class="flex items-center justify-between" style="border-bottom: 1px solid var(--border); padding-bottom: 16px; margin-bottom: 20px;">
        <div>
          <div style="font-family: var(--font-display); font-size: 1.25rem; font-weight: 800; color: var(--primary);">LEARNOVA INC.</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">548 Market St, San Francisco, CA 94104</div>
        </div>
        <div style="text-align: right;">
          <div style="font-weight: 800; font-size: 0.9375rem;">INVOICE ${txn.id}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">Issued: ${txn.date}</div>
        </div>
      </div>

      <div style="margin-bottom: 20px; font-size: 0.8125rem; color: var(--text-muted);">
        <div><strong>Billed To:</strong> ${currentUser.name} (${currentUser.email})</div>
        <div><strong>Payment Method:</strong> ${txn.paymentMethod || 'Visa ···· 4242'}</div>
        <div><strong>Status:</strong> <span style="color: #16A34A; font-weight: 700;">Paid in Full</span></div>
      </div>

      <table class="invoice-table">
        <thead>
          <tr>
            <th>Description</th>
            <th style="text-align: right;">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div style="font-weight: 700; color: var(--text-main);">${txn.courseTitle}</div>
              <div style="font-size: 0.75rem; color: var(--text-muted);">Masterclass lifetime curriculum license + verified certificate</div>
            </td>
            <td style="text-align: right; font-weight: 700;">${formatPrice(txn.amount)}</td>
          </tr>
          <tr>
            <td>Sales Tax (0%)</td>
            <td style="text-align: right;">$0.00</td>
          </tr>
          <tr style="font-weight: 800; font-size: 1rem; border-top: 2px solid var(--border);">
            <td>Total Paid</td>
            <td style="text-align: right; color: var(--primary);">${formatPrice(txn.amount)}</td>
          </tr>
        </tbody>
      </table>

      <div class="flex justify-end gap-2" style="margin-top: 24px;">
        <button class="btn btn-ghost" onclick="closeModal()">Close</button>
        <button class="btn btn-primary" onclick="window.print()">
          <i data-lucide="printer" style="width: 14px; height: 14px;"></i> Print Receipt
        </button>
      </div>
    </div>
  `);
  if (typeof lucide !== 'undefined') renderAllIcons();
}

function navigateNextLesson(courseId, currentLessonId) {
  const course = StorageManager.getCourseById(courseId);
  if (!course) return;
  let allLessons = [];
  (course.modules || []).forEach(m => (m.lessons || []).forEach(l => allLessons.push(l)));
  const idx = allLessons.findIndex(l => l.id === currentLessonId);
  if (idx > -1 && idx < allLessons.length - 1) {
    Router.navigate('course-player', { courseId, lessonId: allLessons[idx + 1].id });
  } else {
    Router.navigate('quiz', { courseId });
  }
}

function navigatePrevLesson(courseId, currentLessonId) {
  const course = StorageManager.getCourseById(courseId);
  if (!course) return;
  let allLessons = [];
  (course.modules || []).forEach(m => (m.lessons || []).forEach(l => allLessons.push(l)));
  const idx = allLessons.findIndex(l => l.id === currentLessonId);
  if (idx > 0) {
    Router.navigate('course-player', { courseId, lessonId: allLessons[idx - 1].id });
  }
}

function saveActiveLessonNote(lessonId) {
  const input = document.getElementById('lessonNotesInput');
  const txt = input ? input.value : '';
  StorageManager.saveNote(lessonId, txt);
  showToast('Notes Saved', 'Your lesson takeaways have been saved locally.', 'success');
}

/* ==========================================================================
   ROBUST ICON ENGINE & COMPREHENSIVE SVG FALLBACK
   ========================================================================== */
const ICON_SVGS = {
  'graduation-cap': '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  'sparkles': '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
  'arrow-left': '<path d="m12 19-7-7 7-7M19 12H5"/>',
  'play': '<polygon points="5 3 19 12 5 21 5 3"/>',
  'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  'award': '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
  'check': '<polyline points="20 6 9 17 4 12"/>',
  'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  'check-circle-2': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  'check-square': '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  'terminal': '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  'tag': '<path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><line x1="7" x2="7.01" y1="7" y2="7"/>',
  'bar-chart': '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
  'bar-chart-2': '<line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>',
  'star': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  'chevron-right': '<polyline points="9 18 15 12 9 6"/>',
  'chevron-left': '<polyline points="15 18 9 12 15 6"/>',
  'chevron-down': '<polyline points="6 9 12 15 18 9"/>',
  'heart': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  'plus': '<path d="M5 12h14M12 5v14"/>',
  'plus-circle': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/>',
  'credit-card': '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
  'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
  'compass': '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  'grid': '<rect width="18" height="18" x="3" y="3" rx="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="3" y2="21"/><line x1="15" x2="15" y1="3" y2="21"/>',
  'user-check': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
  'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
  'sliders': '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="1" x2="7" y1="14" y2="14"/><line x1="9" x2="15" y1="8" y2="8"/><line x1="17" x2="23" y1="16" y2="16"/>',
  'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  'calendar': '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
  'file-text': '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/>',
  'printer': '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
  'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  'share-2': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  'eye': '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  'edit-3': '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  'key-round': '<path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z"/><circle cx="16.5" cy="7.5" r=".5"/>',
  'x': '<path d="M18 6 6 18M6 6l12 12"/>',
  'flame': '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  'pie-chart': '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
  'folder': '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 8 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  'cloud': '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  'code': '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  'layout': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  'help-circle': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" x2="12.01" y1="17" y2="17"/>',
  'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  'video': '<polygon points="23 7 16 12 23 17 23 7"/><rect width="15" height="14" x="1" y="5" rx="2" ry="2"/>',
  'file-code': '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><polyline points="10 13 8 15 10 17"/><polyline points="14 13 16 15 14 17"/>',
  'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  'briefcase': '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  'cpu': '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  'bot': '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  'brain': '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-5.04z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-5.04z"/>',
  'laptop': '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
  'code-2': '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
  'folder-kanban': '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',
  'kanban': '<path d="M6 5v11"/><path d="M12 5v6"/><path d="M18 5v14"/>',
  'clipboard-list': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  'arrow-up-right': '<path d="M7 17L17 7M17 7H7M17 7V17"/>',
  'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
  'play-circle': '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
  'list': '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
  'log-in': '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/>',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  'globe': '<circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  'smartphone': '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  'search-x': '<path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  'maximize': '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  'pause': '<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',
  'home': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>'
};

function renderAllIcons() {
  if (typeof window !== 'undefined' && window.lucide && typeof window.lucide.createIcons === 'function') {
    try {
      window.lucide.createIcons();
    } catch (e) {
      console.warn('Lucide createIcons notice:', e);
    }
  }

  // Built-in fallback: replaces any unrendered i[data-lucide]
  if (typeof document !== 'undefined') {
    const unhydrated = document.querySelectorAll('i[data-lucide]');
    unhydrated.forEach(el => {
      const name = el.getAttribute('data-lucide');
      if (name && ICON_SVGS[name]) {
        const w = el.style.width || el.getAttribute('width') || '18px';
        const h = el.style.height || el.getAttribute('height') || '18px';
        const fill = el.style.fill || 'none';
        const stroke = el.style.color || 'currentColor';
        el.outerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-${name}">${ICON_SVGS[name]}</svg>`;
      }
    });
  }
}
