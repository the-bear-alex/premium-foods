/* ================================================================
   You should not need to edit this file for a normal client job.
   Everything customizable lives in index.html and style.css.
   This file just makes the buttons/nav/filters/form actually work.

   Each numbered block below is wrapped in its own try/catch. That's
   on purpose: if you (or a client poking around) accidentally
   delete an element one of these blocks expects, that ONE feature
   quietly stops working instead of breaking every other button,
   the nav, and the form on the whole site.
================================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. Mobile nav toggle ---------- */
  try {
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  } catch (err) {
    console.warn('Nav toggle setup skipped:', err);
  }

  /* ---------- 2. Menu category filter buttons ---------- */
  try {
    var filterButtons = document.querySelectorAll('.filter-btn');
    var menuRows = document.querySelectorAll('.menu-row');

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');

        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        menuRows.forEach(function (row) {
          var matches = filter === 'all' || row.getAttribute('data-category') === filter;
          row.classList.toggle('is-hidden', !matches);
        });
      });
    });
  } catch (err) {
    console.warn('Menu filter setup skipped:', err);
  }

  /* ---------- 3. Back-to-top button ---------- */
  try {
    var backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  } catch (err) {
    console.warn('Back-to-top setup skipped:', err);
  }

  /* ---------- 4. Contact form (no server needed) ----------
     This does basic validation and shows a confirmation message.
     To actually RECEIVE these messages, connect the form to a
     free service like Formspree — no coding required, just paste
     a form ID (see README.md for the exact steps).
  ---------------------------------------------------------- */
  try {
    var form = document.getElementById('contactForm');
    var status = document.getElementById('formStatus');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        status.textContent = 'Please fill out every field before sending.';
        status.className = 'form-status error';
        return;
      }
      if (!emailPattern.test(email)) {
        status.textContent = 'Please enter a valid email address.';
        status.className = 'form-status error';
        return;
      }

      status.textContent = 'Thanks, ' + name + '! Your message has been sent.';
      status.className = 'form-status success';
      form.reset();
    });
  } catch (err) {
    console.warn('Contact form setup skipped:', err);
  }

  /* ---------- 5. Auto-update footer year ---------- */
  try {
    document.getElementById('year').textContent = new Date().getFullYear();
  } catch (err) {
    console.warn('Footer year setup skipped:', err);
  }

  /* ---------- 6. Scroll reveal ----------
     Any element with class="reveal" fades + lifts into place the
     first time it scrolls into view.

     IMPORTANT — this is fail-safe on purpose:
     ".reveal" elements are fully visible by default in style.css.
     ONLY this script can hide them (by adding "reveal-pending")
     right before animating them back in. So if this block throws
     an error, gets blocked, or never runs, the page still shows
     everything normally — it just skips the fade-in motion.
     A 4-second safety timer also force-reveals anything that
     somehow never triggers the observer, so nothing gets stuck
     invisible.
  ---------------------------------------------------------------- */
  try {
    var revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && revealEls.length) {
      revealEls.forEach(function (el) { el.classList.add('reveal-pending'); });

      var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

      revealEls.forEach(function (el) { revealObserver.observe(el); });

      window.setTimeout(function () {
        document.querySelectorAll('.reveal-pending').forEach(function (el) {
          el.classList.remove('reveal-pending');
          el.classList.add('is-visible');
        });
      }, 4000);
    }
  } catch (err) {
    console.warn('Scroll reveal setup skipped:', err);
  }

});