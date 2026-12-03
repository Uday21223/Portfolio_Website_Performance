/* ================= SETTINGS: the only lines you ever need to edit ================= */
var SITE_NAME = 'Uday S B';
var GA_MEASUREMENT_ID = 'G-T816SPRLQP';
/* ==================================================================================== */

var PROJECTS = [
  { id: 'PRJ001', name: 'Excel Report Automation Script', category: 'Automation' },
  { id: 'PRJ002', name: 'Web Scraping Price Tracker', category: 'Automation' },
  { id: 'PRJ003', name: 'Customer Churn Dashboard', category: 'Power BI' },
  { id: 'PRJ004', name: 'Finance KPI Executive Dashboard', category: 'Power BI' },
  { id: 'PRJ005', name: 'HR Attrition Analytics Dashboard', category: 'Power BI' },
  { id: 'PRJ006', name: 'Healthcare Admissions Dashboard', category: 'Power BI' },
  { id: 'PRJ007', name: 'Retail Inventory Dashboard', category: 'Power BI' },
  { id: 'PRJ008', name: 'Sales Performance Dashboard', category: 'Power BI' },
  { id: 'PRJ009', name: 'Supply Chain Performance Tracker', category: 'Power BI' },
  { id: 'PRJ010', name: 'Customer Segmentation using K-Means', category: 'Python & Data Science' },
  { id: 'PRJ011', name: 'Employee Salary Prediction', category: 'Python & Data Science' },
  { id: 'PRJ012', name: 'Loan Default Prediction Model', category: 'Python & Data Science' },
  { id: 'PRJ013', name: 'Movie Recommendation Engine', category: 'Python & Data Science' },
  { id: 'PRJ014', name: 'Sales Forecasting with Time Series', category: 'Python & Data Science' },
  { id: 'PRJ015', name: 'Sentiment Analysis of Product Reviews', category: 'Python & Data Science' },
  { id: 'PRJ016', name: 'Hospital Database & Query Pack', category: 'SQL & Databases' },
  { id: 'PRJ017', name: 'Library Management Database Design', category: 'SQL & Databases' },
  { id: 'PRJ018', name: 'Sales Data Warehouse (SQL Server)', category: 'SQL & Databases' },
  { id: 'PRJ019', name: 'Blog CMS with Node.js', category: 'Web Development' },
  { id: 'PRJ020', name: 'E-commerce Storefront (React)', category: 'Web Development' },
  { id: 'PRJ021', name: 'Personal Portfolio Website', category: 'Web Development' },
  { id: 'PRJ022', name: 'Real Estate Listing Portal', category: 'Web Development' },
  { id: 'PRJ023', name: 'Restaurant Booking Web App', category: 'Web Development' },
  { id: 'PRJ024', name: 'Weather Dashboard Web App', category: 'Web Development' },
  { id: 'PRJ025', name: 'Marketing Campaign ROI Dashboard', category: 'Power BI' },
  { id: 'PRJ026', name: 'Customer Lifetime Value Dashboard', category: 'Power BI' },
  { id: 'PRJ027', name: 'Procurement Spend Analysis Dashboard', category: 'Power BI' },
  { id: 'PRJ028', name: 'Credit Card Fraud Detection', category: 'Python & Data Science' },
  { id: 'PRJ029', name: 'House Price Prediction Model', category: 'Python & Data Science' },
  { id: 'PRJ030', name: 'Customer Review Topic Modeling', category: 'Python & Data Science' },
  { id: 'PRJ031', name: 'Online Course Platform (Django)', category: 'Web Development' },
  { id: 'PRJ032', name: 'Task Manager App (React)', category: 'Web Development' },
  { id: 'PRJ033', name: 'Travel Blog Website', category: 'Web Development' },
  { id: 'PRJ034', name: 'Bank Transactions SQL Analysis', category: 'SQL & Databases' },
  { id: 'PRJ035', name: 'Airline Reservation Database Design', category: 'SQL & Databases' },
  { id: 'PRJ036', name: 'Automated Invoice PDF Parser', category: 'Automation' },
  { id: 'PRJ037', name: 'Email Report Scheduler (Python)', category: 'Automation' }
];
var SKILLS = [
  { id: 'SK001', name: 'DAX', category: 'BI & Visualization' },
  { id: 'SK002', name: 'Data Storytelling', category: 'BI & Visualization' },
  { id: 'SK003', name: 'Excel Dashboards', category: 'BI & Visualization' },
  { id: 'SK004', name: 'Power BI', category: 'BI & Visualization' },
  { id: 'SK005', name: 'Tableau', category: 'BI & Visualization' },
  { id: 'SK006', name: 'Azure Basics', category: 'Cloud' },
  { id: 'SK007', name: 'Docker Basics', category: 'Cloud' },
  { id: 'SK008', name: 'Google BigQuery', category: 'Cloud' },
  { id: 'SK009', name: 'Exploratory Data Analysis', category: 'Data Analysis' },
  { id: 'SK010', name: 'NumPy', category: 'Data Analysis' },
  { id: 'SK011', name: 'Pandas', category: 'Data Analysis' },
  { id: 'SK012', name: 'Statistics', category: 'Data Analysis' },
  { id: 'SK013', name: 'ETL Pipelines', category: 'Data Tools & Automation' },
  { id: 'SK014', name: 'Excel (Advanced)', category: 'Data Tools & Automation' },
  { id: 'SK015', name: 'Git & GitHub', category: 'Data Tools & Automation' },
  { id: 'SK016', name: 'Google Analytics 4', category: 'Data Tools & Automation' },
  { id: 'SK017', name: 'Jupyter Notebook', category: 'Data Tools & Automation' },
  { id: 'SK018', name: 'Power Query', category: 'Data Tools & Automation' },
  { id: 'SK019', name: 'VBA Automation', category: 'Data Tools & Automation' },
  { id: 'SK020', name: 'MongoDB', category: 'Databases & SQL' },
  { id: 'SK021', name: 'MySQL', category: 'Databases & SQL' },
  { id: 'SK022', name: 'PostgreSQL', category: 'Databases & SQL' },
  { id: 'SK023', name: 'SQL', category: 'Databases & SQL' },
  { id: 'SK024', name: 'SQL Server', category: 'Databases & SQL' },
  { id: 'SK025', name: 'Clustering', category: 'Machine Learning' },
  { id: 'SK026', name: 'NLP Basics', category: 'Machine Learning' },
  { id: 'SK027', name: 'Regression Models', category: 'Machine Learning' },
  { id: 'SK028', name: 'Scikit-learn', category: 'Machine Learning' },
  { id: 'SK029', name: 'Time Series Forecasting', category: 'Machine Learning' },
  { id: 'SK030', name: 'JavaScript', category: 'Programming Languages' },
  { id: 'SK031', name: 'Python', category: 'Programming Languages' },
  { id: 'SK032', name: 'R', category: 'Programming Languages' },
  { id: 'SK033', name: 'Communication', category: 'Soft Skills' },
  { id: 'SK034', name: 'Problem Solving', category: 'Soft Skills' },
  { id: 'SK035', name: 'Stakeholder Reporting', category: 'Soft Skills' },
  { id: 'SK036', name: 'Flask', category: 'Web Development' },
  { id: 'SK037', name: 'HTML & CSS', category: 'Web Development' },
  { id: 'SK038', name: 'Node.js', category: 'Web Development' },
  { id: 'SK039', name: 'REST APIs', category: 'Web Development' },
  { id: 'SK040', name: 'React', category: 'Web Development' },
  { id: 'SK041', name: 'Looker Studio', category: 'BI & Visualization' },
  { id: 'SK042', name: 'AWS Basics', category: 'Cloud' },
  { id: 'SK043', name: 'Data Cleaning', category: 'Data Analysis' },
  { id: 'SK044', name: 'Airflow Basics', category: 'Data Tools & Automation' },
  { id: 'SK045', name: 'SQLite', category: 'Databases & SQL' },
  { id: 'SK046', name: 'Feature Engineering', category: 'Machine Learning' },
  { id: 'SK047', name: 'TypeScript', category: 'Programming Languages' },
  { id: 'SK048', name: 'Project Management', category: 'Soft Skills' },
  { id: 'SK049', name: 'Django', category: 'Web Development' }
];
var SERVICES = [
  'API Development', 'Backend Development', 'Business Intelligence', 'Dashboard Maintenance', 'Data Analysis',
  'Data Analytics', 'Data Automation', 'Data Cleaning', 'Data Integration', 'Data Migration', 'Data Reporting',
  'Data Visualization', 'Database Design', 'Database Management', 'ETL Development', 'Excel Dashboard Development',
  'Excel Reporting', 'Exploratory Data Analysis (EDA)', 'Frontend Development', 'Full Stack Development',
  'Machine Learning', 'Portfolio Website Development', 'Power BI Dashboard Development', 'Power BI Report Development',
  'Predictive Analytics', 'Python Automation', 'Python Development', 'SQL Development', 'SQL Query Optimization',
  'Statistical Analysis', 'Technical Consultation', 'Web Application Development', 'Website Development',
  'Website Maintenance', 'Website Redesign'
];

/* ---------- Text you can edit: project descriptions per category ---------- */
var DESC = {
  'Power BI': 'An interactive Power BI report with KPIs, filters and drill-downs built for decision makers.',
  'Python & Data Science': 'A Python data science project covering data preparation, modelling and clear reporting of results.',
  'Web Development': 'A responsive web project focused on clean design, fast loading and easy navigation.',
  'SQL & Databases': 'A database project with a well-structured schema and tested SQL queries.',
  'Automation': 'An automation script that removes repetitive manual work and saves time every week.'
};
var BULLETS = {
  'Power BI': ['Data model and DAX measures', 'Interactive visuals and slicers', 'Executive summary page'],
  'Python & Data Science': ['Data cleaning with pandas', 'Model training and evaluation', 'Charts and written findings'],
  'Web Development': ['Responsive layout', 'Clean, accessible code', 'Deployed and tested'],
  'SQL & Databases': ['Table design and relationships', 'Reusable query pack', 'Performance checks'],
  'Automation': ['Scheduled, repeatable runs', 'Error handling and logs', 'Clear documentation']
};
var TOOLS = {
  'Power BI': ['Power BI', 'DAX', 'Power Query', 'Excel (Advanced)'],
  'Python & Data Science': ['Python', 'Pandas', 'Scikit-learn', 'Jupyter Notebook'],
  'Web Development': ['HTML & CSS', 'JavaScript', 'React', 'Node.js'],
  'SQL & Databases': ['SQL', 'SQL Server', 'PostgreSQL', 'MySQL'],
  'Automation': ['Python', 'VBA Automation', 'ETL Pipelines', 'Git & GitHub']
};
/* colour and icon for each project category */
var CAT = {
  'Power BI': { color: '#f5b400', icon: '📊' },
  'Python & Data Science': { color: '#4f8cff', icon: '🧠' },
  'Web Development': { color: '#10b981', icon: '🌐' },
  'SQL & Databases': { color: '#ff7a59', icon: '🗄️' },
  'Automation': { color: '#a855f7', icon: '⚙️' }
};
/* which project category to show for each skill category */
var SKILL_LINK = {
  'BI & Visualization': 'Power BI', 'Data Analysis': 'Python & Data Science', 'Machine Learning': 'Python & Data Science',
  'Databases & SQL': 'SQL & Databases', 'Web Development': 'Web Development', 'Data Tools & Automation': 'Automation'
};
var SKILL_ICON = {
  'BI & Visualization': '📊', 'Cloud': '☁️', 'Data Analysis': '🔍', 'Data Tools & Automation': '🛠️', 'Databases & SQL': '🗄️',
  'Machine Learning': '🧠', 'Programming Languages': '💻', 'Soft Skills': '🤝', 'Web Development': '🌐'
};

/* ---------- Theme (dark / light), set before the page draws ---------- */
(function () {
  var t = null;
  try { t = localStorage.getItem('theme'); } catch (e) {}
  if (t !== 'light' && t !== 'dark') t = (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
  document.documentElement.classList.add('js');
})();

/* ---------- Google Analytics 4 ---------- */
var qs = new URLSearchParams(location.search);
var PAGE = location.pathname.split('/').pop() || 'index.html';
var cfg = {};
if (PAGE === 'project.html') {
  var cur = PROJECTS.filter(function (p) { return p.id === qs.get('id'); })[0];
  if (cur) {
    document.title = cur.name + ' | ' + SITE_NAME;
    cfg.project_id = cur.id; cfg.project_name = cur.name; cfg.category = cur.category;
  }
}
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', GA_MEASUREMENT_ID, cfg);
var gs = document.createElement('script');
gs.async = true;
gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
document.head.appendChild(gs);

function track(name, params) { gtag('event', name, params || {}); }
// send the event first, then move to the next page (so the event is not lost)
function trackThen(name, params, url) {
  var done = false;
  function go() { if (!done) { done = true; location.href = url; } }
  var p = {}; for (var k in params) p[k] = params[k];
  p.event_callback = go; p.event_timeout = 2000;
  gtag('event', name, p);
  setTimeout(go, 400);
}

/* ---------- helpers used by the pages ---------- */
var REDUCE = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function catOf(c) { return CAT[c] || { color: '#8b5cf6', icon: '✦' }; }
function countIn(c) { return PROJECTS.filter(function (p) { return p.category === c; }).length; }
function categories() { return PROJECTS.map(function (p) { return p.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; }); }
function projectAttrs(p) {
  return 'href="project.html?id=' + p.id + '" data-event="select_project" data-project-id="' + p.id +
    '" data-project-name="' + esc(p.name) + '" data-category="' + esc(p.category) + '"';
}
function projectCard(p, i) {
  var c = catOf(p.category);
  return '<a class="card reveal" style="--c:' + c.color + ';--i:' + Math.min(i || 0, 8) + '" ' + projectAttrs(p) + '>' +
    '<div class="card-head"><span class="ico" aria-hidden="true">' + c.icon + '</span><span class="tag">' + esc(p.category) + '</span></div>' +
    '<h3>' + esc(p.name) + '</h3><p>' + esc(DESC[p.category] || '') + '</p><span class="more">View project →</span></a>';
}
function renderProjects(el, list) { el.innerHTML = list.map(projectCard).join(''); reveal(el); }

/* scroll-in animation */
var io = (!REDUCE && 'IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { rootMargin: '0px 0px -40px 0px' }) : null;
function reveal(root) {
  Array.prototype.forEach.call((root || document).querySelectorAll('.reveal:not(.in)'), function (el) {
    if (io) io.observe(el); else el.classList.add('in');
  });
}

/* ---------- header, footer, "up next", progress bar, back-to-top ---------- */
var NAV = [['index.html', 'Home'], ['about.html', 'About'], ['projects.html', 'Projects'], ['skills.html', 'Skills'],
           ['services.html', 'Services'], ['resume.html', 'Resume'], ['contact.html', 'Contact']];
var NEXT = {
  'index.html': ['about.html', 'About me', 'Who I am and how I work'],
  'about.html': ['projects.html', 'Projects', PROJECTS.length + ' projects across ' + categories().length + ' areas'],
  'projects.html': ['skills.html', 'Skills', 'The ' + SKILLS.length + ' tools and methods behind the projects'],
  'skills.html': ['services.html', 'Services', 'What I can build for you'],
  'services.html': ['resume.html', 'Resume', 'Experience, education and a PDF download'],
  'resume.html': ['contact.html', 'Contact', 'Start a conversation about your project'],
  'contact.html': ['projects.html', 'Projects', 'Explore the work while you decide']
};

document.addEventListener('DOMContentLoaded', function () {
  document.body.insertAdjacentHTML('afterbegin', '<a class="skip" href="#main">Skip to content</a><div class="progress" id="progress" aria-hidden="true"></div>');

  var h = document.getElementById('site-header');
  if (h) {
    h.innerHTML = '<nav class="nav" aria-label="Main">' +
      '<a class="brand" href="index.html"><span class="logo" aria-hidden="true">' + SITE_NAME.charAt(0) + '</span>' + esc(SITE_NAME) + '</a>' +
      '<div class="links" id="nav-links">' + NAV.map(function (l) {
        var cur = (PAGE === l[0] || (PAGE === 'project.html' && l[0] === 'projects.html')) ? ' aria-current="page"' : '';
        var ev = l[0] === 'contact.html' ? ' data-event="click_contact" data-method="nav_link" class="cta"' : '';
        return '<a href="' + l[0] + '"' + cur + ev + '>' + l[1] + '</a>';
      }).join('') + '</div>' +
      '<button class="icon-btn theme-btn" type="button"></button>' +
      '<button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu">☰</button></nav>';

    var nav = h.querySelector('.nav'), menu = h.querySelector('.menu-btn'), theme = h.querySelector('.theme-btn');
    function setMenu(open) {
      nav.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.textContent = open ? '✕' : '☰';
    }
    menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    function paintTheme() {
      var dark = document.documentElement.getAttribute('data-theme') !== 'light';
      theme.textContent = dark ? '☀' : '☾';
      theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    theme.addEventListener('click', function () {
      var t = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', t);
      try { localStorage.setItem('theme', t); } catch (e) {}
      paintTheme();
    });
    paintTheme();
  }

  var main = document.getElementById('main');
  var nx = NEXT[PAGE];
  if (main && nx) {
    var ev = nx[0] === 'contact.html' ? ' data-event="click_contact" data-method="next_up"' : '';
    main.insertAdjacentHTML('beforeend', '<a class="next-up reveal" href="' + nx[0] + '"' + ev + '><span class="txt">' +
      '<span class="eyebrow">Up next</span><strong>' + nx[1] + '</strong><span class="sub">' + esc(nx[2]) + '</span></span>' +
      '<span class="arrow" aria-hidden="true">→</span></a>');
  }

  var f = document.getElementById('site-footer');
  if (f) {
    f.innerHTML = '<div class="foot">' +
      '<div><a class="brand" href="index.html"><span class="logo" aria-hidden="true">' + SITE_NAME.charAt(0) + '</span>' + esc(SITE_NAME) + '</a>' +
      '<p>Data analyst &amp; web developer. Dashboards, SQL, Python and websites for small businesses.</p></div>' +
      '<div><h4>Explore</h4>' + NAV.slice(0, 6).map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('') + '</div>' +
      '<div><h4>Work by area</h4>' + categories().map(function (c) { return '<a href="projects.html?cat=' + encodeURIComponent(c) + '">' + esc(c) + '</a>'; }).join('') + '</div>' +
      '<div><h4>Let\'s talk</h4><p>Have a dashboard, database or website in mind?</p>' +
      '<p><a class="btn small" href="contact.html" data-event="click_contact" data-method="footer">Contact me</a></p></div>' +
      '</div><div class="copy">&copy; 2026 ' + esc(SITE_NAME) + ' &middot; Data Analyst &amp; Web Developer</div>';
  }

  document.body.insertAdjacentHTML('beforeend', '<button class="to-top" type="button" aria-label="Back to top">↑</button>');
  var top = document.querySelector('.to-top'), bar = document.getElementById('progress');
  top.addEventListener('click', function () { window.scrollTo(0, 0); var m = document.getElementById('main'); if (m) m.focus({ preventScroll: true }); });
  function onScroll() {
    var d = document.documentElement, max = d.scrollHeight - d.clientHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, d.scrollTop / max) : 0) + ')';
    top.classList.toggle('show', d.scrollTop > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // number counters
  Array.prototype.forEach.call(document.querySelectorAll('[data-count]'), function (el) {
    var end = +el.getAttribute('data-count');
    if (REDUCE) { el.textContent = end; return; }
    var t0 = null;
    function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  });
  // rotating words in the home heading
  Array.prototype.forEach.call(document.querySelectorAll('[data-rotate]'), function (el) {
    var words; try { words = JSON.parse(el.getAttribute('data-rotate')); } catch (e) { return; }
    if (REDUCE || !words.length) return;
    var i = 0;
    setInterval(function () { i = (i + 1) % words.length; el.classList.remove('swap'); void el.offsetWidth; el.textContent = words[i]; el.classList.add('swap'); }, 2400);
  });

  reveal(document);
});

/* ---------- click tracking (select_project, click_contact) ---------- */
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a[data-event]') : null;
  if (!a) return;
  var name = a.getAttribute('data-event'), params = {};
  if (name === 'select_project') {
    params = { project_id: a.dataset.projectId, project_name: a.dataset.projectName, category: a.dataset.category };
  } else if (name === 'click_contact') {
    params = { method: a.dataset.method || 'link' };
    if (a.dataset.service) params.service_name = a.dataset.service;
  }
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) { track(name, params); return; }
  e.preventDefault();
  trackThen(name, params, a.href);
});

/* ---------- contact form events ---------- */
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('enquiry-form');
  if (!form) return;
  var sel = form.service;
  SERVICES.forEach(function (s) { var o = document.createElement('option'); o.textContent = s; sel.appendChild(o); });
  if (qs.get('service')) sel.value = qs.get('service');
  var started = false;
  form.addEventListener('focusin', function () {
    if (!started) { started = true; track('form_start', { form_id: 'enquiry-form' }); }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    track('form_submit', { form_id: 'enquiry-form', service_name: sel.value });
    form.style.display = 'none';
    var t = document.getElementById('thanks');
    t.style.display = 'block'; t.setAttribute('tabindex', '-1'); t.focus();
  });
});
/* NOTE: page_view, scroll and file_download (the resume.pdf link) are collected automatically by GA4
   "Enhanced measurement". Do not add code for them here or they will be counted twice. */
