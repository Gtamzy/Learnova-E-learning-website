const fs = require('fs');
const vm = require('vm');
const path = require('path');

console.log('--- STARTING HOMEPAGE RESPONSIVENESS SUITE ---');

// Mock browser globals
global.window = {
  location: { origin: 'http://localhost:3000', pathname: '/index.html', href: 'http://localhost:3000/index.html', hash: '' },
  history: { pushState: () => {}, replaceState: () => {} },
  addEventListener: () => {},
  removeEventListener: () => {},
  scrollTo: () => {}
};

function createMockElement(tagName = 'div') {
  return {
    tagName: tagName.toUpperCase(),
    innerHTML: '',
    textContent: '',
    style: {},
    attributes: {},
    classList: {
      _classes: new Set(),
      add: function(c) { this._classes.add(c); },
      remove: function(c) { this._classes.delete(c); },
      toggle: function(c) { 
        if (this._classes.has(c)) { this._classes.delete(c); return false; } 
        else { this._classes.add(c); return true; } 
      },
      contains: function(c) { return this._classes.has(c); }
    },
    setAttribute: function(k, v) { this.attributes[k] = String(v); },
    getAttribute: function(k) { return this.attributes[k] !== undefined ? this.attributes[k] : null; },
    appendChild: () => {},
    removeChild: () => {},
    remove: () => {},
    scrollIntoView: () => {}
  };
}

const elementStore = {};
global.document = {
  title: '',
  createElement: (t) => createMockElement(t),
  getElementById: (id) => {
    if (!elementStore[id]) {
      elementStore[id] = createMockElement('div');
      elementStore[id].id = id;
    }
    return elementStore[id];
  },
  querySelector: (sel) => {
    if (sel.startsWith('#')) return global.document.getElementById(sel.slice(1));
    return createMockElement('div');
  },
  querySelectorAll: () => [],
  addEventListener: () => {}
};

global.localStorage = {
  store: {},
  getItem(k) { return this.store[k] || null; },
  setItem(k, v) { this.store[k] = String(v); },
  removeItem(k) { delete this.store[k]; },
  clear() { this.store = {}; }
};

global.lucide = { createIcons: () => {} };
global.Chart = class { constructor() {} destroy() {} };

// Load app from index.html
const html = fs.readFileSync('index.html', 'utf8');
const tag = '<script id="learnova-app">';
const scriptStart = html.indexOf(tag) !== -1 ? html.indexOf(tag) + tag.length : html.indexOf('<script>') + 8;
const scriptEnd = html.lastIndexOf('</script>');
const script = html.substring(scriptStart, scriptEnd);
vm.runInThisContext(script);

StorageManager.init();
StorageManager.setCurrentUser(null);
Router.navigate('home');

// 1. Mobile Navigation Tests
console.log('\n[TEST 1] Mobile Navigation:');
const navHtml = renderPublicNav();
if (!navHtml.includes('mobile-menu-btn')) throw new Error('Missing mobile-menu-btn in public nav');
if (!navHtml.includes('id="mobileMenuBtn"')) throw new Error('Missing id="mobileMenuBtn"');
if (!navHtml.includes('id="mobileNavMenu"')) throw new Error('Missing id="mobileNavMenu"');
if (!navHtml.includes('onclick="toggleMobileNav()"')) throw new Error('Missing onclick="toggleMobileNav()"');
if (!navHtml.includes('closeMobileNav()')) throw new Error('Missing closeMobileNav() calls in mobile nav links');

// Test toggleMobileNav behavior
const mobileDrawer = global.document.getElementById('mobileNavMenu');
const mobileBtn = global.document.getElementById('mobileMenuBtn');

console.log('  Testing toggle open...');
toggleMobileNav();
if (!mobileDrawer.classList.contains('open')) throw new Error('mobileNavMenu should have .open class after toggle');
if (mobileBtn.getAttribute('aria-expanded') !== 'true') throw new Error('mobileMenuBtn aria-expanded should be true');

console.log('  Testing toggle close...');
toggleMobileNav();
if (mobileDrawer.classList.contains('open')) throw new Error('mobileNavMenu should not have .open class after toggle off');
if (mobileBtn.getAttribute('aria-expanded') !== 'false') throw new Error('mobileMenuBtn aria-expanded should be false');

console.log('  Testing closeMobileNav()...');
toggleMobileNav(); // open it
closeMobileNav(); // close via closeMobileNav
if (mobileDrawer.classList.contains('open')) throw new Error('closeMobileNav() did not remove .open class');
console.log('✓ Mobile navigation renders properly and toggles open/closed with ARIA attributes');

// 2. Hero Section Tests
console.log('\n[TEST 2] Hero Section:');
const homeHtml = renderPublicHome();
if (!homeHtml.includes('class="hero-split-grid"')) throw new Error('Missing hero-split-grid');
if (!homeHtml.includes('class="hero-title"')) throw new Error('Missing hero-title');
if (!homeHtml.includes('class="hero-subtitle"')) throw new Error('Missing hero-subtitle');
if (!homeHtml.includes('class="hero-cta-group"')) throw new Error('Missing hero-cta-group');
if (!homeHtml.includes('class="hero-search-box"')) throw new Error('Missing hero-search-box');
if (!homeHtml.includes('class="hero-cutout-card"')) throw new Error('Missing hero-cutout-card');
if (!homeHtml.includes('https://i.pinimg.com/736x/6f/6e/e5/6f6ee5a9adeee735b08c6c302f7c0d7c.jpg')) {
  throw new Error('Hero image URL does not match requested Pinterest image');
}
console.log('✓ Hero section contains headline, description, CTA buttons, search box, and Pinterest hero image');

// 3. Statistics Tests
console.log('\n[TEST 3] Statistics:');
if (!homeHtml.includes('class="stats-strip"')) throw new Error('Missing stats-strip');
const statItems = (homeHtml.match(/class="stat-item"/g) || []).length;
if (statItems !== 4) throw new Error(`Expected 4 stat items, found ${statItems}`);
console.log(`✓ Statistics strip has exactly ${statItems} stat items`);

// 4. Course Categories Tests
console.log('\n[TEST 4] Course Categories:');
if (!homeHtml.includes('class="category-grid"')) throw new Error('Missing category-grid');
const catCards = (homeHtml.match(/class="category-card"/g) || []).length;
if (catCards !== 8) throw new Error(`Expected 8 category cards, found ${catCards}`);
console.log(`✓ Category grid contains exactly ${catCards} cards`);

// 5. Featured Courses Tests
console.log('\n[TEST 5] Featured Courses:');
if (!homeHtml.includes('class="course-grid"')) throw new Error('Missing course-grid');
const courseCards = (homeHtml.match(/class="course-card"/g) || []).length;
if (courseCards !== 6) throw new Error(`Expected 6 featured course cards, found ${courseCards}`);
if (!homeHtml.includes('class="course-thumb-wrap"')) throw new Error('Missing course-thumb-wrap');
console.log(`✓ Featured courses grid contains exactly ${courseCards} course cards`);

// 6. CSS Rules Verification
console.log('\n[TEST 6] CSS Responsiveness & Breakpoint Rules:');
const css = fs.readFileSync('src/styles.css', 'utf8');

// Check that category-grid is NOT collapsed to 1 column at 520px
if (css.includes('@media (max-width: 520px) {\n  .category-grid { grid-template-columns: 1fr; }') ||
    css.includes('.category-grid { grid-template-columns: 1fr; }')) {
  throw new Error('Found invalid 1-column collapse for category-grid in CSS! Must remain 2 columns on mobile.');
}

// Check mobile breakpoint rules
const requiredRules = [
  { name: 'Mobile hamburger button display', pattern: /\.mobile-menu-btn\s*\{\s*display:\s*flex/ },
  { name: 'Desktop nav links hidden on mobile', pattern: /\.nav-links\s*\{\s*display:\s*none/ },
  { name: 'Stats 2-column grid on mobile', pattern: /\.stats-strip\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*1fr\)/ },
  { name: 'Categories 2-column grid on mobile', pattern: /\.category-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*1fr\)/ },
  { name: 'Featured courses 1-column on mobile', pattern: /\.course-grid\s*\{[^}]*grid-template-columns:\s*1fr/ },
  { name: 'Hero cutout image unconstrained aspect-ratio', pattern: /\.hero-cutout-card img\s*\{[^}]*object-fit:\s*contain/ },
  { name: 'Word break on headings', pattern: /overflow-wrap:\s*break-word/ }
];

for (const rule of requiredRules) {
  if (!rule.pattern.test(css)) {
    throw new Error(`Missing expected CSS rule: ${rule.name}`);
  }
  console.log(`  ✓ Verified CSS rule: ${rule.name}`);
}

console.log('\n🎉 ALL 6 RESPONSIVENESS CRITERIA VERIFIED SUCCESSFULLY!');
