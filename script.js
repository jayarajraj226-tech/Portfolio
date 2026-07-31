// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initParticles();
  initCursor();
  initMouseGlow();
  initNavbar();
  initMobileMenu();
  initThemeToggle();
  initScrollProgress();
  initTyped();
  initAOS();
  initCounters();
  initSkillBars();
  initTilt();
  initMagnetic();
  initFilters();
  initContactForm();
  initBackToTop();
  document.getElementById('year').textContent = new Date().getFullYear();
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ============================================================
// LOADER
// ============================================================
function initLoader() {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 900);
  });
  // Fallback in case load event already fired
  setTimeout(() => loader.classList.add('hidden'), 2500);
}

// ============================================================
// PARTICLES
// ============================================================
function initParticles() {
  if (prefersReducedMotion) return;
  const container = document.getElementById('particles');
  const count = window.innerWidth < 760 ? 18 : 36;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.bottom = '-10px';
    p.style.animationDuration = (8 + Math.random() * 14) + 's';
    p.style.animationDelay = (Math.random() * 12) + 's';
    p.style.opacity = (0.3 + Math.random() * 0.5).toFixed(2);
    container.appendChild(p);
  }
}

// ============================================================
// CUSTOM CURSOR
// ============================================================
function initCursor() {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    ringX = e.clientX; ringY = e.clientY;
  });

  function animateRing() {
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .tilt-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('grow'));
    el.addEventListener('mouseleave', () => ring.classList.remove('grow'));
  });
}

// ============================================================
// MOUSE-FOLLOWING GLOW
// ============================================================
function initMouseGlow() {
  if (prefersReducedMotion) return;
  const glow = document.getElementById('mouseGlow');
  window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

// ============================================================
// NAVBAR (shrink + active link)
// ============================================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    let current = sections[0]?.id;
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    sections.forEach(sec => {
      if (scrollPos >= sec.offsetTop) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }, { passive: true });
}

// ============================================================
// MOBILE MENU
// ============================================================
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    toggle.classList.toggle('open');
  });
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => menu.classList.remove('open'));
  });
}

// ============================================================
// THEME TOGGLE
// ============================================================
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  const icon = btn.querySelector('i');
  const stored = localStorageSafe('get', 'jayaraj-theme');
  if (stored === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    icon.className = 'fa-solid fa-sun';
  }
  btn.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
      document.documentElement.removeAttribute('data-theme');
      icon.className = 'fa-solid fa-moon';
      localStorageSafe('set', 'jayaraj-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      icon.className = 'fa-solid fa-sun';
      localStorageSafe('set', 'jayaraj-theme', 'light');
    }
  });
}
// Safe localStorage wrapper (some sandboxed contexts block it)
function localStorageSafe(action, key, value) {
  try {
    if (action === 'get') return window.localStorage.getItem(key);
    if (action === 'set') window.localStorage.setItem(key, value);
  } catch (e) { /* ignore */ }
}

// ============================================================
// SCROLL PROGRESS BAR
// ============================================================
function initScrollProgress() {
  const fill = document.getElementById('scrollProgressFill');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    fill.style.width = scrolled + '%';
  }, { passive: true });
}

// ============================================================
// TYPED TEXT
// ============================================================
function initTyped() {
  const el = document.getElementById('typedRole');
  const roles = ['Final Year CSE Student', 'Software Developer', 'Frontend Developer', 'Problem Solver'];

  if (window.Typed && !prefersReducedMotion) {
    new Typed('#typedRole', {
      strings: roles,
      typeSpeed: 45,
      backSpeed: 25,
      backDelay: 1400,
      loop: true,
      showCursor: false
    });
  } else {
    // Fallback simple cycler
    let i = 0;
    el.textContent = roles[0];
    if (!prefersReducedMotion) {
      setInterval(() => {
        i = (i + 1) % roles.length;
        el.textContent = roles[i];
      }, 2400);
    }
  }
}

// ============================================================
// AOS INIT
// ============================================================
function initAOS() {
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: prefersReducedMotion
    });
  }
}

// ============================================================
// ANIMATED COUNTERS
// ============================================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1400;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ============================================================
// SKILL PROGRESS BARS
// ============================================================
function initSkillBars() {
  const bars = document.querySelectorAll('.pill-bar');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(b => observer.observe(b));
}

// ============================================================
// PROJECT TILT EFFECT
// ============================================================
function initTilt() {
  if (window.matchMedia('(hover: none)').matches || prefersReducedMotion) return;
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -8;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

// ============================================================
// MAGNETIC BUTTONS
// ============================================================
function initMagnetic() {
  if (window.matchMedia('(hover: none)').matches || prefersReducedMotion) return;
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0,0)';
    });
  });
}

// ============================================================
// PROJECT FILTERS
// ============================================================
function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.filter === filter;
        card.classList.toggle('filtered-out', !match);
      });
    });
  });
}

// ============================================================
// CONTACT FORM (front-end only — wire to a backend or form service to actually send)
// ============================================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const message = document.getElementById('cMessage').value.trim();

    if (!name || !email || !message) {
      note.textContent = 'Please fill in every field before sending.';
      return;
    }

    // No backend is connected yet — this opens the visitor's email client
    // with the message pre-filled. Swap this for a form service (e.g. Formspree)
    // or your own API endpoint when ready.
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:jayaraj@example.com?subject=${subject}&body=${body}`;
    note.textContent = 'Opening your email client…';
  });
}

// ============================================================
// BACK TO TOP
// ============================================================
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}
