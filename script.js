/* ══════════════════════════════════════════
   script.js — M Mohamed Jubair Portfolio
══════════════════════════════════════════ */

/* ─── Loader ─── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1900);
});

/* ─── Custom Cursor ─── */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

/* ─── Particle Canvas ─── */
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  const NUM = 70;
  const particles = [];

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x   = Math.random() * W;
      this.y   = init ? Math.random() * H : H + 10;
      this.r   = Math.random() * 1.5 + 0.4;
      this.vx  = (Math.random() - 0.5) * 0.3;
      this.vy  = -(Math.random() * 0.4 + 0.1);
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.y < -10) this.reset(false);
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,212,255,${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < NUM; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,212,255,${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });
})();

/* ─── Typed Text ─── */
(function initTyped() {
  const el     = document.getElementById('typedText');
  if (!el) return;
  const words  = ['Java Developer', 'Web Developer', 'Problem Solver', 'Hackathon Finalist', 'Quick Learner'];
  let wIndex   = 0;
  let cIndex   = 0;
  let deleting = false;
  const SPEED_TYPE = 100;
  const SPEED_DEL  = 55;
  const PAUSE      = 1800;

  function type() {
    const word = words[wIndex];
    if (!deleting) {
      el.textContent = word.substring(0, cIndex + 1);
      cIndex++;
      if (cIndex === word.length) {
        deleting = true;
        setTimeout(type, PAUSE);
        return;
      }
    } else {
      el.textContent = word.substring(0, cIndex - 1);
      cIndex--;
      if (cIndex === 0) {
        deleting = false;
        wIndex = (wIndex + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? SPEED_DEL : SPEED_TYPE);
  }
  setTimeout(type, 1000);
})();

/* ─── Navbar scroll + active link ─── */
const header   = document.getElementById('header');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  /* sticky shadow */
  header.classList.toggle('scrolled', window.scrollY > 30);

  /* back to top */
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);

  /* active nav */
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

/* ─── Mobile Nav Toggle ─── */
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

function toggleNav() {
  navLinksEl.classList.toggle('open');
  hamburger.classList.toggle('open');
}
function closeNav() {
  navLinksEl.classList.remove('open');
  hamburger.classList.remove('open');
}

hamburger.addEventListener('click', toggleNav);

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeNav);
});

/* Close nav when clicking outside */
document.addEventListener('click', (e) => {
  if (!header.contains(e.target)) closeNav();
});

/* ─── Smooth Scroll (backup for older browsers) ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── Scroll Reveal ─── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ─── Skill Bar Animation ─── */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => { bar.style.width = width + '%'; }, 100);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills-bars');
if (skillsSection) barObserver.observe(skillsSection);

/* ─── Counter Animation ─── */
function animateCounter(el, target, duration) {
  let start    = 0;
  const step   = target / (duration / 16);
  const timer  = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.floor(start) + (el.dataset.suffix || '+');
  }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(num => {
        const count = parseInt(num.getAttribute('data-count'));
        animateCounter(num, count, 1200);
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsRow = document.querySelector('.stats-row');
if (statsRow) statObserver.observe(statsRow);

/* ─── Back to Top ─── */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── Contact Form Validation ─── */
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = document.getElementById('fname');
  const email   = document.getElementById('femail');
  const message = document.getElementById('fmessage');

  const nameErr  = document.getElementById('nameErr');
  const emailErr = document.getElementById('emailErr');
  const msgErr   = document.getElementById('msgErr');
  const success  = document.getElementById('formSuccess');

  /* Reset errors */
  [nameErr, emailErr, msgErr].forEach(el => el.classList.remove('visible'));
  success.classList.remove('visible');

  let valid = true;

  if (!name.value.trim()) {
    nameErr.classList.add('visible'); valid = false;
    name.focus();
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    emailErr.classList.add('visible'); valid = false;
    if (valid === true) email.focus();
  }

  if (message.value.trim().length < 10) {
    msgErr.classList.add('visible'); valid = false;
  }

  if (valid) {
    success.classList.add('visible');
    this.reset();
    setTimeout(() => success.classList.remove('visible'), 6000);
  }
});

/* ─── Add hover class for cursor enlargement ─── */
document.querySelectorAll('a, button, .skill-chip, .project-card, .ach-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});
