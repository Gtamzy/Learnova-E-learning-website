const fs = require('fs');
const vm = require('vm');
const path = require('path');

// Mock browser globals for Node VM execution
global.window = {
  location: {
    origin: 'http://localhost:3000',
    pathname: '/index.html',
    href: 'http://localhost:3000/index.html',
    hash: ''
  },
  history: {
    pushState: (state, title, url) => {
      if (url && url.includes('#')) {
        global.window.location.hash = url.substring(url.indexOf('#'));
      }
    },
    replaceState: (state, title, url) => {
      if (url && url.includes('#')) {
        global.window.location.hash = url.substring(url.indexOf('#'));
      }
    }
  },
  addEventListener: () => { },
  removeEventListener: () => { },
  print: () => { }
};

function createMockElement() {
  return {
    innerHTML: '',
    textContent: '',
    style: {},
    classList: {
      _set: new Set(),
      add(c) { this._set.add(c); },
      remove(c) { this._set.delete(c); },
      toggle(c, force) {
        if (typeof force === 'boolean') {
          if (force) this._set.add(c); else this._set.delete(c);
          return force;
        }
        if (this._set.has(c)) { this._set.delete(c); return false; }
        this._set.add(c); return true;
      },
      contains(c) { return this._set.has(c); }
    },
    setAttribute: () => { },
    getAttribute: () => null,
    appendChild: () => { },
    removeChild: () => { },
    remove: () => { },
    value: 'Mock input value',
    disabled: false,
    scrollIntoView: () => { }
  };
}

const elementStore = {};
global.document = {
  title: '',
  body: createMockElement('body'),
  createElement: () => createMockElement(),
  getElementById: (id) => {
    if (!elementStore[id]) elementStore[id] = createMockElement();
    return elementStore[id];
  },
  querySelectorAll: () => []
};

global.localStorage = {
  store: {},
  getItem(key) { return this.store[key] || null; },
  setItem(key, val) { this.store[key] = String(val); },
  removeItem(key) { delete this.store[key]; },
  clear() { this.store = {}; }
};

global.lucide = {
  createIcons: () => { }
};

global.Chart = class {
  constructor() { }
  destroy() { }
};

// Load code from index.html
const html = fs.readFileSync('index.html', 'utf8');
const tag = '<script id="learnova-app">';
const scriptStart = html.indexOf(tag) !== -1 ? html.indexOf(tag) + tag.length : html.indexOf('<script>') + 8;
const scriptEnd = html.lastIndexOf('</script>');
const script = html.substring(scriptStart, scriptEnd);

vm.runInThisContext(script);

console.log('Testing StorageManager...');
StorageManager.init();
const courses = StorageManager.getCourses();
console.log('Courses count:', courses.length);
if (courses.length !== 12) {
  throw new Error('Expected 12 courses, got ' + courses.length);
}

// Legacy Migration Test (instructor/admin LocalStorage cleanup)
console.log('\nTesting legacy instructor/admin session migration...');
localStorage.setItem('learnova_active_role', 'instructor');
localStorage.setItem('learnova_current_user', JSON.stringify({ id: 'inst-1', name: 'Sarah Chen', role: 'instructor', email: 'instructor@learnova.com' }));
StorageManager.init();
if (StorageManager.getCurrentUser() !== null) {
  throw new Error('Expected legacy instructor session to be logged out cleanly');
}
console.log('✓ Legacy instructor/admin session logged out cleanly');

// Logged-out Route Guards Test
console.log('\nTesting logged-out route guards...');
const guardedViews = [
  { view: 'student-dashboard', params: { subView: 'overview' } },
  { view: 'course-player', params: { courseId: 1, lessonId: 'l1' } },
  { view: 'quiz', params: { courseId: 1 } },
  { view: 'certificate', params: { certId: 'CERT-1001' } }
];
for (const gv of guardedViews) {
  Router.navigate(gv.view, gv.params);
  if (AppState.currentView !== 'login') {
    throw new Error(`Expected logged-out [${gv.view}] to redirect to login, got [${AppState.currentView}]`);
  }
}
console.log('✓ Guarded views redirect logged-out visitors to login');

// Public Views Test (Visitor)
const publicViews = [
  { view: 'home', params: {} },
  { view: 'courses', params: {} },
  { view: 'course-details', params: { courseId: 1 } },
  { view: 'login', params: {} },
  { view: 'register', params: {} },
  { view: 'forgot-password', params: {} }
];

console.log('\nTesting Public Views (logged out)...');
for (const v of publicViews) {
  Router.navigate(v.view, v.params);
  if (AppState.currentView !== v.view) {
    throw new Error(`Expected view [${v.view}], got [${AppState.currentView}]`);
  }
  console.log(`✓ View [${v.view}] rendered successfully`);
}

// Pending course flow + clean Auth screens (no banner, no demo box, social OAuth buttons)
console.log('\nTesting pending course & social auth flow...');
handlePublicCourseAction(4);
if (AppState.currentView !== 'register' || StorageManager.getPendingCourse() !== 4) {
  throw new Error('Expected handlePublicCourseAction(4) for visitor to save pending course and go to register');
}
const regHtml = renderAuth('register');
if (regHtml.includes('Register to continue') || regHtml.includes('DEMO STUDENT ACCOUNT') || regHtml.includes('demo-accounts-pillbox')) {
  throw new Error('Register screen still contains pending banner or demo box');
}
if (!regHtml.includes('Sign up with Google') || !regHtml.includes('Sign up with GitHub') || !regHtml.includes('or continue with email') || !regHtml.includes('Social sign-in is simulated in this demo.')) {
  throw new Error('Register screen missing social auth elements');
}
const loginHtml = renderAuth('login');
if (loginHtml.includes('Sign in to open') || loginHtml.includes('Use demo student account') || loginHtml.includes('demo-accounts-pillbox')) {
  throw new Error('Login screen still contains pending banner or demo button/box');
}
if (!loginHtml.includes('Sign in with Google') || !loginHtml.includes('Sign in with GitHub') || !loginHtml.includes('Remember me') || !loginHtml.includes('or continue with email')) {
  throw new Error('Login screen missing social auth or Remember me');
}

console.log('✓ Auth screens exclude pending banner & demo box and include social OAuth + Remember me');

// Logged-in Views & Student Dashboard Subviews Test
const studentViews = [
  { subView: 'overview' },
  { subView: 'mylearning' },
  { subView: 'explore' },
  { subView: 'course', courseId: 3 },
  { subView: 'wishlist' },
  { subView: 'assessments' },
  { subView: 'certificates' },
  { subView: 'payments' },
  { subView: 'notifications' },
  { subView: 'profile' }
];
console.log('\nTesting Student Dashboard Subviews...');
StorageManager.setCurrentUser({ ...INITIAL_DATA.demoUsers.student });
for (const sv of studentViews) {
  Router.navigate('student-dashboard', sv);
  if (AppState.currentView !== 'student-dashboard' || AppState.currentParams.subView !== sv.subView) {
    throw new Error(`Expected student-dashboard/${sv.subView}, got ${AppState.currentView}/${AppState.currentParams.subView}`);
  }
  console.log(`✓ View [student-dashboard / ${sv.subView}] rendered successfully`);
}

// Logged-in Protected Learning Views
for (const pv of [
  { view: 'course-player', params: { courseId: 1, lessonId: 'l1' } },
  { view: 'quiz', params: { courseId: 1 } },
  { view: 'certificate', params: { certId: 'CERT-1001' } }
]) {
  Router.navigate(pv.view, pv.params);
  if (AppState.currentView !== pv.view) {
    throw new Error(`Expected logged-in [${pv.view}], got [${AppState.currentView}]`);
  }
  console.log(`✓ Protected view [${pv.view}] rendered when logged in`);
}

// Legacy instructor/admin routes fallback
Router.navigate('instructor-dashboard', { subView: 'overview' });
if (AppState.currentView !== 'student-dashboard') {
  throw new Error('Expected removed instructor-dashboard to redirect to student-dashboard when logged in');
}
console.log('✓ Removed instructor/admin routes redirect safely');

// Test Hash Parsing & Restore
window.location.hash = '#/student/explore';
Router.restoreFromHash();
if (AppState.currentView !== 'student-dashboard' || AppState.currentParams.subView !== 'explore') {
  throw new Error('Expected #/student/explore to restore explore subView');
}
window.location.hash = '#/student/course/5';
Router.restoreFromHash();
if (AppState.currentView !== 'student-dashboard' || AppState.currentParams.subView !== 'course' || AppState.currentParams.courseId !== 5) {
  throw new Error('Expected #/student/course/5 to restore course 5 inside dashboard');
}
console.log('✓ Hash routes restore cleanly');

// Test enrollment & wishlist
console.log('\nTesting enrollments & wishlist...');
StorageManager.enrollCourse(2);
if (!StorageManager.isEnrolled(2)) throw new Error('Enrollment failed');
console.log('✓ Enrolled in course 2');

StorageManager.toggleWishlist(3);
if (!StorageManager.isInWishlist(3)) throw new Error('Wishlist add failed');
console.log('✓ Added course 3 to wishlist');
StorageManager.toggleWishlist(3);
if (StorageManager.isInWishlist(3)) throw new Error('Wishlist remove failed');
console.log('✓ Removed course 3 from wishlist');

// Test Notification System
console.log('\nTesting Notifications & Categories...');
const initialUnread = StorageManager.getUnreadCount();
StorageManager.addNotification({
  type: 'system',
  title: 'Test Notification',
  message: 'Unit test alert',
  timestamp: 'Just now'
});
StorageManager.addNotification('certificate', 'Second Alert', 'Earned cert');
if (StorageManager.getUnreadCount() !== initialUnread + 2) {
  throw new Error('Unread notification count did not increment cleanly');
}
console.log('✓ Both notification call signatures incremented unread count');
StorageManager.markAllNotificationsRead();
if (StorageManager.getUnreadCount() !== 0) {
  throw new Error('Mark all notifications read failed');
}
console.log('✓ All notifications marked as read');

// Test logout
logoutStudent();
if (StorageManager.getCurrentUser() !== null || AppState.currentView !== 'home') {
  throw new Error('Expected logoutStudent() to clear user and navigate home');
}
console.log('✓ Log Out clears session and returns to home');

const categoriesList = StorageManager.getCategories();
if (categoriesList.length === 0) throw new Error('Categories list empty');
console.log('✓ Categories count:', categoriesList.length);

(async () => {
  const wait = (ms) => new Promise(r => setTimeout(r, ms));

  handlePublicCourseAction(4);
  handleGoogleAuth('register');
  const gBtn = document.getElementById('googleAuthBtn');
  if (!gBtn.disabled || !gBtn.innerHTML.includes('Signing up with Google...')) {
    throw new Error('Expected Google sign-up button to enter loading state');
  }
  await wait(480);
  if (AppState.currentView !== 'student-dashboard' || AppState.currentParams.subView !== 'course' || AppState.currentParams.courseId !== 4) {
    throw new Error('Expected Google sign-up with pending course to open course 4 inside student dashboard');
  }
  const googleFirstUser = StorageManager.getCurrentUser();
  if (!googleFirstUser || googleFirstUser.name !== 'Google user') {
    throw new Error('Expected Google user profile');
  }
  googleFirstUser.bio = 'Custom Google Bio';
  StorageManager.setCurrentUser(googleFirstUser);
  logoutStudent();

  handleGoogleAuth('login');
  await wait(480);
  const googleSecondUser = StorageManager.getCurrentUser();
  if (!googleSecondUser || googleSecondUser.id !== googleFirstUser.id || googleSecondUser.bio !== 'Custom Google Bio') {
    throw new Error('Expected repeat Google sign-in to reuse existing account');
  }
  logoutStudent();

  handleGithubAuth('login');
  await wait(480);
  if (!StorageManager.getCurrentUser() || StorageManager.getCurrentUser().name !== 'GitHub user' || AppState.currentView !== 'student-dashboard') {
    throw new Error('Expected GitHub sign-in to create GitHub user and open dashboard');
  }
  console.log('✓ Social OAuth handlers show loading state, reuse accounts, and respect pending courses');

  const homeHtmlCheck = renderPublicHome();
  if (!homeHtmlCheck.includes('class="cta-pill"') || !homeHtmlCheck.includes('class="cta-btn-group"') || !homeHtmlCheck.includes('class="btn btn-cta-outline"')) {
    throw new Error('Home closing CTA missing centered pill or dual button group');
  }
  Router.navigate('student-dashboard', { subView: 'overview' });
  const appRootEl = document.getElementById('app');
  if (!appRootEl.innerHTML.includes('sidebar-bottom-pinned') || !appRootEl.innerHTML.includes('dashboard-bottom-nav')) {
    throw new Error('Student dashboard missing pinned bottom actions or mobile bottom nav');
  }
  if (!appRootEl.innerHTML.includes('class="welcome-banner"') || !appRootEl.innerHTML.includes('class="welcome-banner-svg"') || !appRootEl.innerHTML.includes('Explore Courses')) {
    throw new Error('Overview welcome banner missing redesigned banner markup or character illustration');
  }
  if (appRootEl.innerHTML.includes('7-day')) {
    throw new Error('Overview welcome banner should not hardcode a 7-day learning streak');
  }
  const savedEnrollments = StorageManager.getEnrollments();
  StorageManager.saveEnrollments([]);
  Router.navigate('student-dashboard', { subView: 'overview' });
  if (!document.getElementById('app').innerHTML.includes('Start your first course today')) {
    throw new Error('Zero-enrollment student should see Start your first course today subtext');
  }
  StorageManager.saveEnrollments(savedEnrollments);
  if (!document.body.classList.contains('app-fullscreen-lock')) {
    throw new Error('Expected body app-fullscreen-lock class inside student dashboard');
  }
  Router.navigate('course-player', { courseId: 1 });
  if (!appRootEl.innerHTML.includes('class="player-viewport"')) {
    throw new Error('Course player missing full-screen player-viewport wrapper');
  }
  Router.navigate('home');
  if (document.body.classList.contains('app-fullscreen-lock')) {
    throw new Error('Expected body app-fullscreen-lock class cleared on public home');
  }
  console.log('✓ Closing CTA, full-screen dashboard shell, and full-screen player verified');

  console.log('\n🎉 ALL STUDENTS-ONLY VIEWS, GUARDS, SOCIAL AUTH & FULLSCREEN CHECKS PASSED 100%!');
  process.exit(0);
})().catch((err) => { console.error(err); process.exit(1); });
