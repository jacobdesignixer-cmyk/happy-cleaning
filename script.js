document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('top');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');
  const serviceSelect = document.getElementById('fService');
  const nameInput = document.getElementById('fName');
  const quoteForm = document.getElementById('quoteForm');
  const formStatus = document.getElementById('formStatus');

  // 1. Sticky Glass Header on Scroll
  const updateHeader = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // 2. Mobile Navigation Drawer
  const setDrawer = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setDrawer(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
      setDrawer(false);
      menuToggle.focus();
    }
  });

  // 3. Active Section Highlighting
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('active', matches);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  // 4. Scroll Reveal Animations
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // 5. Service Category Filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      serviceCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !show);
        if (show) card.classList.add('visible');
      });
    });
  });

  // 6. Pre-fill Quote Form from Service Cards or Walkthrough CTAs
  const prefillService = (serviceName) => {
    if (serviceSelect && serviceName) {
      serviceSelect.value = serviceName;
    }
    const quoteSection = document.getElementById('quote');
    quoteSection?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      nameInput?.focus({ preventScroll: true });
    }, 550);
  };

  document.querySelectorAll('.card-arrow-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefillService(btn.dataset.service);
    });
  });

  document.querySelectorAll('[data-prefill]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      prefillService(el.dataset.prefill);
    });
  });

  // 7. Quote Form Validation & Submission Feedback
  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!quoteForm.checkValidity()) {
      quoteForm.reportValidity();
      formStatus.textContent = 'Please complete all required fields marked with *.';
      formStatus.className = 'form-status error';
      return;
    }

    const data = new FormData(quoteForm);
    const clientName = String(data.get('name') || '').trim();
    const chosenService = String(data.get('service') || 'Cleaning Service').trim();

    formStatus.textContent = `Thank you, ${clientName}! Your request for ${chosenService} is ready—our team will contact you shortly, or call 1-866-894-1372 for immediate assistance.`;
    formStatus.className = 'form-status success';
    quoteForm.reset();
  });
});
