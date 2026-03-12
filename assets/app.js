(() => {
  const focusables = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';

  const lockScroll = (locked) => {
    document.body.style.overflow = locked ? 'hidden' : '';
  };

  const trapFocus = (container, event) => {
    if (event.key !== 'Tab') return;
    const nodes = [...container.querySelectorAll(focusables)].filter(el => el.offsetParent !== null);
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  document.querySelectorAll('[data-dropdown]').forEach((drop) => {
    const btn = drop.querySelector('.lang-pill');
    btn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = drop.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('[data-dropdown].open').forEach(d => {
      d.classList.remove('open');
      d.querySelector('.lang-pill')?.setAttribute('aria-expanded', 'false');
    });
  });

  const drawer = document.getElementById('mobile-drawer');
  const burger = document.querySelector('.burger');
  const closeBtn = document.querySelector('.drawer-close');
  const backdrop = document.querySelector('.drawer-backdrop');

  const closeDrawer = () => {
    drawer?.classList.remove('open');
    backdrop?.classList.remove('open');
    drawer?.setAttribute('aria-hidden', 'true');
    burger?.setAttribute('aria-expanded', 'false');
    lockScroll(false);
  };

  const openDrawer = () => {
    drawer?.classList.add('open');
    backdrop?.classList.add('open');
    drawer?.setAttribute('aria-hidden', 'false');
    burger?.setAttribute('aria-expanded', 'true');
    lockScroll(true);
    drawer?.querySelector('a,button')?.focus();
  };

  burger?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

  const modal = document.getElementById('privacy-modal');
  const openModalBtn = document.querySelector('[data-open-modal]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');

  const closeModal = () => {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
    lockScroll(false);
  };
  const openModal = () => {
    modal?.classList.add('open');
    modal?.setAttribute('aria-hidden', 'false');
    lockScroll(true);
    modal?.querySelector('button')?.focus();
  };

  openModalBtn?.addEventListener('click', openModal);
  closeModalBtns.forEach(b => b.addEventListener('click', closeModal));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal();
    }
    if (drawer?.classList.contains('open')) trapFocus(drawer, e);
    if (modal?.classList.contains('open')) trapFocus(modal, e);
  });

  const items = [...document.querySelectorAll('[data-accordion] .faq-item')];
  items.forEach((item, index) => {
    const btn = item.querySelector('button');
    if (index === 0) item.classList.add('open');
    btn?.addEventListener('click', () => {
      items.forEach(other => {
        const expanded = other === item && !other.classList.contains('open');
        other.classList.toggle('open', expanded);
        other.querySelector('button')?.setAttribute('aria-expanded', String(expanded));
      });
    });
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.card, .section h2, .section form').forEach((el) => {
    el.classList.add('reveal');
    io.observe(el);
  });

  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const trust = form.querySelector('.trust');
      if (trust) trust.textContent = 'After you sign up, you get instant access to the next steps.';
    });
  });
})();
