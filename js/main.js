/* ============================================================
   GIANNI CASTALDINI — main.js
   ============================================================ */

(function () {
  'use strict';

  /* ---- NAV: scrolled shadow ---- */
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  /* ---- NAV: active link ---- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .nav__mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---- BURGER MENU ---- */
  const burger = document.querySelector('.nav__burger');
  const mobileMenu = document.querySelector('.nav__mobile');

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close menu on link click */
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    /* Close on ESC */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach(el => observer.observe(el));

    /* Immediately reveal elements already in viewport on load */
    window.addEventListener('load', () => {
      revealEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add('visible');
        }
      });
    });
  }

  /* ---- BACK TO TOP ---- */
  const backTop = document.createElement('button');
  backTop.className = 'back-top';
  backTop.setAttribute('aria-label', 'Torna in cima');
  backTop.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>`;
  backTop.style.cssText = `
    position:fixed; bottom:2rem; right:2rem; z-index:500;
    width:44px; height:44px;
    background:var(--black); color:var(--white);
    border:1px solid #333;
    display:flex; align-items:center; justify-content:center;
    opacity:0; pointer-events:none;
    transition:opacity 0.3s, background 0.2s;
    cursor:pointer;
  `;
  document.body.appendChild(backTop);

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    backTop.style.opacity = show ? '1' : '0';
    backTop.style.pointerEvents = show ? 'all' : 'none';
  }, { passive: true });

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

})();

/* ============================================================
   CONTACT FORM — eseguito solo su contatti.html
   ============================================================ */

(function () {
  'use strict';

  const form      = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = document.getElementById('cfSubmitBtn');
  const feedback  = document.getElementById('cfFeedback');

  /* ---- Validazione base ---- */
  function validateField(field) {
    const valid = field.checkValidity();
    field.classList.toggle('error', !valid);
    return valid;
  }

  function validateCheckbox(label) {
    const cb  = label.querySelector('input[type="checkbox"]');
    const box = label.querySelector('.contact-form__check-box');
    const valid = !cb.required || cb.checked;
    if (box) box.classList.toggle('error', !valid);
    return valid;
  }

  /* Feedback visivo inline su blur */
  form.querySelectorAll('.contact-form__input, .contact-form__textarea, .contact-form__select')
    .forEach(function (el) {
      el.addEventListener('blur', function () { validateField(el); });
      el.addEventListener('input', function () {
        if (el.classList.contains('error')) validateField(el);
      });
    });

  /* ---- Invio ---- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let allValid = true;

    form.querySelectorAll('.contact-form__input, .contact-form__textarea, .contact-form__select')
      .forEach(function (el) {
        if (!validateField(el)) allValid = false;
      });

    form.querySelectorAll('.contact-form__check').forEach(function (label) {
      if (!validateCheckbox(label)) allValid = false;
    });

    if (!allValid) {
      showFeedback('Correggi i campi evidenziati prima di procedere.', 'error');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Invio in corso…';

    const formData = new FormData(form);
    const object = {};
    formData.forEach((value, key) => object[key] = value);
    const json = JSON.stringify(object);

    fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: json,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    })
      .then(function (res) {
        if (res.ok) {
          showFeedback('Messaggio inviato con successo. Ti risponderemo al più presto!', 'success');
          form.reset();
        } else {
          return res.json().then(function (json) {
            throw new Error(json.error || 'Errore server');
          });
        }
      })
      .catch(function (err) {
        console.error('Form error:', err);
        showFeedback('Si è verificato un errore. Riprova o contattaci direttamente.', 'error');
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Invia messaggio';
      });
  });

  /* ---- Helper feedback ---- */
  function showFeedback(msg, type) {
    feedback.textContent = msg;
    feedback.className   = 'contact-form__feedback ' + type;
  }

})();