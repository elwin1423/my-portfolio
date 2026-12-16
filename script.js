/**
 * Portfolio — script.js
 * Mobile nav, smooth scroll, scroll reveals, active nav highlighting
 */

(function () {
  'use strict';

  /* -----------------------------------------------------------------------
     DOM References
     ----------------------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.querySelector('.nav__menu');
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id]');
  const revealEls = document.querySelectorAll('.reveal');
  const contactForm = document.querySelector('.contact__form');

  /* -----------------------------------------------------------------------
     Mobile Navigation
     ----------------------------------------------------------------------- */
  function openNav() {
    navToggle.setAttribute('aria-expanded', 'true');
    navMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', function () {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeNav() : openNav();
  });

  /* Close menu when a link is clicked */
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  /* Close menu on Escape key */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeNav();
      navToggle.focus();
    }
  });

  /* Close menu when resizing to desktop */
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768 && navMenu.classList.contains('is-open')) {
      closeNav();
    }
  });

  /* -----------------------------------------------------------------------
     Smooth Scroll (with offset for fixed header)
     ----------------------------------------------------------------------- */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* Logo link smooth scroll to top */
  const logoLink = document.querySelector('.nav__logo');
  if (logoLink) {
    logoLink.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -----------------------------------------------------------------------
     Header scroll state
     ----------------------------------------------------------------------- */
  function updateHeader() {
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* -----------------------------------------------------------------------
     Active Nav Link Highlighting
     ----------------------------------------------------------------------- */
  function setActiveNavLink() {
    const scrollPos = window.scrollY + header.offsetHeight + 80;
    let currentId = '';

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === '#' + currentId) {
        link.classList.add('is-active');
      } else {
        link.classList.remove('is-active');
      }
    });
  }

  window.addEventListener('scroll', setActiveNavLink, { passive: true });
  setActiveNavLink();

  /* -----------------------------------------------------------------------
     Scroll Reveal (IntersectionObserver)
     ----------------------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
      }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    /* Fallback: show all elements immediately */
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* -----------------------------------------------------------------------
     Contact Form — front-end validation + mailto fallback
     ----------------------------------------------------------------------- */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const message = contactForm.querySelector('#message');
      let valid = true;

      [name, email, message].forEach(function (field) {
        field.classList.remove('is-invalid');
        if (!field.value.trim()) {
          field.classList.add('is-invalid');
          valid = false;
        }
      });

      if (!valid) {
        e.preventDefault();
        const firstInvalid = contactForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      /* Optional: prevent default mailto and show success message instead.
         Uncomment below and set action to your Formspree/Netlify endpoint. */
      /*
      e.preventDefault();
      alert('Thank you! Your message has been sent.');
      contactForm.reset();
      */
    });
  }
  const technologies = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js"
  ];

  for (let i = 0; i < technologies.length; i++) {
    console.log(technologies[i]);
  }

})();
