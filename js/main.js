/* ============================================================
   SHE3volution — Main JavaScript
   SHE3 Pty Ltd | Registered in Australia
   ============================================================ */

'use strict';

/* ── Navigation ─────────────────────────────────────────────── */

const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', '메뉴 열기');
    });
  });

  // Close menu on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', '메뉴 열기');
      navToggle.focus();
    }
  });
}

/* ── Active Nav Link on Scroll ──────────────────────────────── */

const sections = document.querySelectorAll('section[id], div[id]');
const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -55% 0px',
  threshold: 0
};

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

/* ── Newsletter Form ────────────────────────────────────────── */

const newsletterForm    = document.getElementById('newsletter-form');
const newsletterSuccess = document.getElementById('newsletter-success');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();

    const email = newsletterForm.querySelector('input[type="email"]').value.trim();

    if (!email || !isValidEmail(email)) {
      // Simple inline validation feedback
      const input = newsletterForm.querySelector('input[type="email"]');
      input.style.borderColor = '#c0392b';
      input.focus();
      return;
    }

    /*
     * Replace this block with your actual newsletter service submission.
     * Options: Mailchimp, ConvertKit, Beehiiv, Buttondown, etc.
     * For Mailchimp, replace the form action with your Mailchimp embed URL.
     * For a serverless approach, use Netlify Forms or Formspree.
     *
     * Example (Formspree):
     *   Change form action="[NEWSLETTER_FORM_ACTION]" to action="https://formspree.io/f/YOUR_ID"
     *   and remove the e.preventDefault() above.
     */

    // Simulated success for demo purposes
    newsletterForm.style.display = 'none';
    if (newsletterSuccess) {
      newsletterSuccess.classList.add('is-visible');
    }
  });
}

/* ── Contact Form ───────────────────────────────────────────── */

const contactForm    = document.getElementById('contact-form');
const contactSuccess = document.getElementById('contact-success');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const requiredFields = contactForm.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#c0392b';
        isValid = false;
      }
    });

    const emailField = contactForm.querySelector('input[type="email"]');
    if (emailField && !isValidEmail(emailField.value.trim())) {
      emailField.style.borderColor = '#c0392b';
      isValid = false;
    }

    if (!isValid) {
      const firstInvalid = contactForm.querySelector('[style*="c0392b"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    /*
     * Replace with your actual form submission endpoint.
     * Recommended for static sites:
     *   - Netlify Forms: add data-netlify="true" to the form element
     *   - Formspree: change action to "https://formspree.io/f/YOUR_ID"
     *   - EmailJS: use their JS SDK
     */

    // Simulated success for demo purposes
    contactForm.style.display = 'none';
    if (contactSuccess) {
      contactSuccess.classList.add('is-visible');
    }
  });
}

/* ── Copyright Year ─────────────────────────────────────────── */

const yearEl = document.getElementById('copyright-year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* ── Utility: Email Validation ──────────────────────────────── */

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ── Smooth Scroll Offset (for fixed nav) ───────────────────── */

// Handles anchor links so content isn't hidden under the fixed nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const navHeight = document.querySelector('.nav')?.offsetHeight || 68;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});
