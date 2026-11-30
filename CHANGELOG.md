# Learnova Platform — Master Build & Polish Changelog

This changelog documents the full execution and verification across all 6 phases of the platform enhancement specification for **Learnova**, a single-file, production-grade e-learning web platform built with Vanilla JavaScript, LocalStorage persistence, Lucide Icons, and Chart.js.

---

## Update: Popular Categories Grid & Icon Engine Fix
1. **Hero Visual Updated to Learner with Laptop & Clean Cutout**:
   - Set hero image to `https://i.pinimg.com/736x/6f/6e/e5/6f6ee5a9adeee735b08c6c302f7c0d7c.jpg`.
   - Removed the white container border (`border: none`) and card background (`background: transparent; box-shadow: none`).
   - Applied `mix-blend-mode: multiply` on `.hero-cutout-card img` so the white image backdrop completely dissolves into the page's radial gradient wash, creating a seamless cutout effect.
2. **Removed End-to-End Learning Paths Section**:
   - Removed the `<section class="paths-section" id="learning-paths-section">` from the homepage layout.
   - Cleaned up corresponding navigation links from top desktop navigation, mobile drawer menu, and footer explore column.
3. **Cybersecurity & Project Management Icons**:
   - Fixed fatal recursive call bug in `renderAllIcons()` (`window.renderAllIcons()` -> `window.lucide.createIcons()`), allowing Lucide to properly initialize icons throughout the application.
   - Added vector SVG definitions for `shield`, `briefcase`, `cpu`, `bot`, `brain`, `laptop`, `code-2`, `kanban`, `folder-kanban`, and `clipboard-list` in `ICON_SVGS` for 100% resilient fallback rendering.
   - Cybersecurity now reliably renders the `shield` icon, and Project Management renders the `briefcase` icon.
2. **Completed 8-Card Popular Categories Grid**:
   - Added **Software Engineer** (`terminal` icon, algorithms & system design) and **AI & Machine Learning** (`cpu` icon, deep learning & neural networks) to fill the 4-column category grid.
   - Result: 2 full, perfectly aligned rows of 4 cards (UI/UX Design, Web Development, Data Analytics, AI & Automation in Row 1; Cybersecurity, Project Management, Software Engineer, AI & Machine Learning in Row 2).
   - Updated discovery filter selects, hero search category dropdown, and footer categories links to stay in sync.
   - Updated course filtering logic so clicking any of the 8 category cards finds matching courses with no empty states.

---

## Phase 1: Critical Bug Fixes & Navigation Stability

1. **Forgot Password View (`Router.navigate('forgot-password')`)**
   - Implemented a complete `renderForgotPassword()` controller and view in public layout.
   - Includes email input with validation, simulated reset link generation, success feedback state, and return-to-login navigation.
   - Clearly disclaims demo mode: explains no real email is sent and that in production an expiring magic token is dispatched via SMTP.
2. **Pinned External Dependencies & Inline Brand SVGs**
   - Pinned Lucide icons to `unpkg.com/lucide@0.263.1/dist/umd/lucide.min.js`.
   - Pinned Chart.js to `cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js`.
   - Replaced all missing brand icons (Twitter/X, GitHub, LinkedIn) in the footer with accessible inline SVGs carrying `aria-label` attributes.
   - Replaced default emoji favicon with a high-resolution blue graduation cap SVG icon.
3. **Mobile Horizontal Overflow & Responsive Wrapping**
   - Added global `html, body { max-width: 100vw; overflow-x: hidden; }` rules.
   - Refactored the course discovery filter bar (`.filter-row`) so filter selects wrap onto multiple rows on viewports `< 768px`.
   - Encapsulated data tables in `.table-responsive` with `-webkit-overflow-scrolling: touch` so tables scroll cleanly inside cards without page body overflow at 360px, 390px, 768px, 1024px, and 1440px.
4. **Cramped Mobile Header Fix**
   - Separated desktop auth buttons (`.nav-auth-desktop`) from mobile view.
   - On screens `< 768px`, only the brand logo and the hamburger menu button render.
   - Sign In and Get Started actions are moved into the responsive mobile drawer.
5. **Collapsible Demo Role Bar**
   - Styled the global role switcher with a collapsible toggle button (`.demo-role-toggle` and `toggleDemoBar()`).
   - Added `body { padding-bottom: 70px; }` on mobile devices to prevent the floating bar from overlapping buttons or form submit controls.
6. **Hash Routing & Authentication Guards**
   - Integrated `location.hash` synchronization (`#/courses`, `#/course/1`, `#/student/mylearning`).
   - Browser Back and Forward buttons maintain view state. Page refreshes persist current route and query parameters.
   - Added role route guards: unauthenticated visitors cannot open dashboard routes, and students cannot access instructor or admin workspaces.
7. **Course Completion Button States**
   - Completed courses (100% watched and assessment passed) now dynamically display a **"Review Course"** button (navigating to the course player) paired with a secondary **"View Certificate"** action.
8. **Modal Cleanup on Navigation**
   - `Router.navigate` automatically closes any open modal dialog and resets focus.

---

## Phase 2: Complete Dashboard Subviews

### Student Dashboard
- **Sidebar Navigation**: Overview, My Learning, Explore Courses, Wishlist, Assessments, Certificates, Payment History, Notifications, Profile & Settings, Log Out.
- **Assessments Subview**: Full ledger of quizzes across enrolled courses with question count, passing criteria (70%), status badge (`Passed`, `Needs Retake`, `Not Started`), and direct `Start Assessment` / `Review / Retake` actions.
- **Notifications Subview**: Full notification center with filter tabs, read/unread states, and "Mark all as read" capability.
- **Top-Bar Notification Bell**: Replaced toast placeholder with dynamic unread counter badge and an interactive popup dropdown displaying the latest notifications with a quick link to the notifications center.

### Instructor Dashboard
- **Sidebar Navigation**: Overview, My Courses, Create Course, Students, Assessments, Earnings, Profile, Settings, Log Out.
- **Assessments Subview**: Table of courses with question counts, student submission tallies, passing rates, and an interactive **"Edit Quiz"** modal trigger.
- **Earnings Subview**: Financial metrics ($18,420 gross GMV, $4,250 available payout), Chart.js royalties breakdown chart, per-course 80% revenue split table, and payout transfer ledger.
- **Profile Subview**: Public instructor profile editor (name, professional headline, avatar URL, bio, comma-separated expertise tags) with a live **"Preview Public Card"** modal.
- **Settings Subview**: Preferences for enrollment alerts, assessment notifications, simulated payout destination (Stripe Connect / PayPal / Direct Wire), and account security.

### Admin Dashboard
- **Sidebar Navigation**: Overview, Users, Instructors, Courses, Categories, Enrollments, Transactions, Certificates, Reports, Settings, Log Out.
- **Instructors Subview**: Comprehensive directory of platform instructors with specialization, course count, student count, gross GMV, and account status controls.
- **Categories Subview**: Full category taxonomy manager from `StorageManager.getCategories()` with Add Category modal, Edit Category modal, and safe deletion validation (blocks deletion if courses exist).
- **Enrollments Subview**: Platform-wide student enrollment ledger with progress bars, completion flags, and administrative unenroll capability.
- **Transactions Subview**: Financial ledger with transaction ID, customer name, gross price, 20% platform commission, 80% instructor net, and summary totals row.
- **Certificates Subview**: Ledger of all issued certificates with student name, course, issue date, verification code, and administrative revocation action.
- **Reports Subview**: High-level platform analytics featuring 4 Chart.js charts: Learner Growth & Retention, Gross GMV vs Platform Net Fees, Category Enrollment Share, and Completion Velocity by Level.
- **Settings Subview**: Global platform configuration editor (brand name, public tagline, currency selector, auto-approve courses toggle, and platform maintenance mode banner).

---

## Phase 3: Feature Completion & Strict Course Completion

1. **Strict Course Completion Logic**
   - Courses are marked complete **only** when both conditions are satisfied:
     - 100% of lessons in all curriculum modules have been watched.
     - The comprehensive quiz has been submitted and passed with a score of $\ge 70\%$.
   - Automatically triggers a celebratory modal, generates an official certificate entry with a unique credential code, and adds an achievement notification.
2. **Dedicated Certificate View (`renderCertificateView`)**
   - Accessible via `#/certificate?certId=CERT-...`.
   - Features an official academic frame, Learnova seal, student name, course title, instructor signature, issuance date, and unique credential ID.
   - Includes a one-click **"Print / Save PDF"** button (via `@media print` clean layout) and a **"Copy Verification Link"** button.
3. **Interactive Modals & Real Data Actions**
   - **Quiz Editor Modal (`openQuizEditor`)**: Instructors can view questions, edit question text, edit 4 option choices, select the correct radio answer, edit rationales, add new questions, and delete questions.
   - **Category Modals (`openAddCategoryModal`, `openEditCategoryModal`, `deleteCategory`)**: Supports adding and editing categories, with safe referential integrity checks preventing deletion if active courses belong to the category.
   - **Course Rejection Modal (`openAdminRejectModal`)**: Admins provide concrete feedback to instructors before rejecting a submitted course.
   - **User Details Modal (`openUserDetailsModal`, `toggleUserStatus`)**: Inspect user account history and toggle between Active and Suspended states.
   - **Official Invoice Modal (`downloadInvoice`)**: Displays clean, printable tax invoice receipts for purchases.
4. **Rich Course Data**
   - All 12 courses feature 3 full modules, 10–14 lessons each with realistic durations, lesson descriptions, video URLs, resources, and 5 multiple-choice quiz questions with rationales.

---

## Phase 4: Public Homepage Visual Direction (Reference 1: DevSkill)

- **Split Hero Layout**: 60% left column containing pill tag ("eLearning Platform • Next-Gen Tech Skills"), confident editorial H1 headline with accent phrase, descriptive subtitle, primary and secondary CTA buttons, and quick search bar with category selector.
- **Cutout Educator Card & Floating Chips**: 40% right column with photographic educator cutout card and 3 floating badge chips ("Intro to UX Design 65%", "Verified Certificate 98% Pass Rate", and "Course Completed! 🎉").
- **Metrics Strip**: 4 clean stat cards with large numerals and dividers (12+ Production Courses, 24,000+ Active Learners, 98% Satisfaction, 4.9 ★ Rating).
- **Mission Statement**: Centered quote with highlighted emphasis phrase.
- **Category Grid**: Hover accent colors, Lucide category icons, and course count chips.
- **How It Works**: 4-step sequence connected with a subtle track line.
- **Closing Split CTA**: Dual card block featuring a white "Share Your Tech Knowledge" card with "Become an Instructor" CTA, and a blue brand card with "Explore All Courses" CTA.
- **Navigation Bar**: "Become an Instructor" has been strictly removed from the top navigation bar per user instructions.

---

## Phase 5: Code Hygiene & Accessibility (WCAG AA)

- **Contrast Ratios**: Contrast of `--text-subtle` and muted typography darkened to `#64748B` to exceed WCAG AA requirements ($\ge 4.5:1$).
- **Keyboard Navigation**: Added `:focus-visible` outline styles (`2px solid var(--primary); outline-offset: 2px`) across all interactive buttons, inputs, links, and cards.
- **Image Fallbacks**: Attached `onerror="${IMG_FALLBACK}"` SVG placeholders across all dynamic thumbnails and user avatars.
- **Zero Console Errors**: Verified that all template strings, event handlers, and data structures execute cleanly without runtime warnings or unhandled exceptions.

---

## Phase 6: Automated Verification & Deliverables

- **Single-File Artifact**: Compiled cleanly into root `index.html` (445.38 KB) via `node src/build.js`.
- **View Coverage (`test_views.js`)**: 36 of 36 views and subviews tested and verified in Node VM without errors.
- **Handler Mapping (`test_handlers.js`)**: 100% of HTML inline event handlers mapped to real executable JavaScript functions with 0 missing functions.
