'use strict';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------
   Mobile navigation (accessible: real <button>, aria-expanded)
   --------------------------------------------------------- */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

function closeMobileMenu() {
  hamburger.setAttribute('aria-expanded', 'false');
  navMenu.classList.remove('is-open');
}

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMobileMenu();
      hamburger.focus();
    }
  });
}

/* ---------------------------------------------------------
   Smooth scroll for in-page anchors, offset for fixed header
   --------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href').slice(1);
    if (!targetId) return;

    const target = document.getElementById(targetId);
    if (!target) return;

    e.preventDefault();
    const header = document.querySelector('.header');
    const offset = (header ? header.offsetHeight : 0) + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  });
});

/* ---------------------------------------------------------
   Active nav-link highlighting while scrolling
   --------------------------------------------------------- */
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  sections.forEach((section) => navObserver.observe(section));
}

/* ---------------------------------------------------------
   Scroll-reveal animation — progressive enhancement only.
   Content is fully visible by default (see .reveal in CSS);
   we only opt into the hidden/animate-in state once we know
   IntersectionObserver exists, so a script failure never
   leaves content invisible.
   --------------------------------------------------------- */
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  document.body.classList.add('js-reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
}

/* ---------------------------------------------------------
   Contact form — progressive enhancement over a working
   plain-HTML POST to formsubmit.co (action attribute).
   JS upgrades it to an AJAX submission with inline feedback;
   if fetch fails or JS never loads, the native form submit
   still works.
   --------------------------------------------------------- */
const form = document.getElementById('contact-form');
const statusBox = document.getElementById('form-status');

const STATUS_ICON = { success: 'icon-check-circle', error: 'icon-alert' };

function setStatus(state, message) {
  const iconId = STATUS_ICON[state];
  statusBox.innerHTML = `${iconId ? `<svg class="icon" aria-hidden="true"><use href="images/icons.svg#${iconId}"></use></svg>` : ''}<span></span>`;
  statusBox.querySelector('span').textContent = message;
  statusBox.dataset.state = state;
  statusBox.classList.add('is-visible');
}

if (form && statusBox && window.fetch) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('.submit-btn');
    const emailField = form.querySelector('#cf-email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.checkValidity() || !emailPattern.test(emailField.value)) {
      form.reportValidity();
      return;
    }

    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    statusBox.classList.remove('is-visible');

    try {
      const ajaxAction = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
      const response = await fetch(ajaxAction, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });

      if (!response.ok) throw new Error('Request failed');

      setStatus('success', "Thanks — your message is on its way. I'll get back to you soon.");
      form.reset();
    } catch (error) {
      console.error('Contact form submission error:', error);
      setStatus('error', "Something went wrong sending that. Please email me directly at azharalidayo10@gmail.com.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
}

/* ---------------------------------------------------------
   Scroll-to-top button
   --------------------------------------------------------- */
const scrollTopBtn = document.createElement('button');
scrollTopBtn.type = 'button';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
scrollTopBtn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="images/icons.svg#icon-chevron-up"></use></svg>';
document.body.appendChild(scrollTopBtn);

let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;

  window.requestAnimationFrame(() => {
    scrollTopBtn.classList.toggle('is-visible', window.scrollY > 400);
    scrollTicking = false;
  });
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

/* ---------------------------------------------------------
   Footer year
   --------------------------------------------------------- */
const footerYear = document.getElementById('footer-year');
if (footerYear) {
  footerYear.textContent = String(new Date().getFullYear());
}
