/* =========================================================
   FIDYAN WEB SOLUTIONS — SCRIPT
   Vanilla JS only. No frameworks, no libraries.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. PORTFOLIO DATA — all demo projects, clearly labelled
     --------------------------------------------------------- */
  const PORTFOLIO_DATA = [
    {
      id: 'gymrobbers',
      category: 'Fitness & Gym Apparel',
      name: 'Gym Robbers',
      description: 'A bold, editorial landing page for a gym-culture apparel brand — dark hero photography, confident typography and a single clear call to action.',
      accent: '#C9962B',
      label: 'Gym Robbers',
      image: 'assets/gym-robbers-hero.png',
      url: 'https://gymrobbers.com/',
      isLive: true
    }
  ];

  /* ---------------------------------------------------------
     2. RENDER PORTFOLIO GRID
     --------------------------------------------------------- */
  const grid = document.getElementById('portfolioGrid');

  function renderPortfolio() {
    const markup = PORTFOLIO_DATA.map(project => `
      <article class="portfolio-card reveal" style="--accent:${project.accent}" data-id="${project.id}">
        <div class="pcard-preview">
          ${project.image ? `
            <div class="pcard-window pcard-window--photo">
              <div class="pcard-window__bar"><span></span><span></span><span></span></div>
              <img src="${project.image}" alt="${project.name} website preview" loading="lazy" />
            </div>
          ` : `
            <div class="pcard-window">
              <div class="pcard-window__bar"><span></span><span></span><span></span></div>
              <div class="pcard-window__hero" data-label="${project.label}"></div>
              <div class="pcard-window__body">
                <div class="pcard-window__col">
                  <div class="pcard-window__block tall"></div>
                  <div class="pcard-window__block w80"></div>
                  <div class="pcard-window__block w60"></div>
                </div>
                <div class="pcard-window__col">
                  <div class="pcard-window__block tall"></div>
                  <div class="pcard-window__block w80"></div>
                  <div class="pcard-window__block w60"></div>
                </div>
              </div>
            </div>
          `}
        </div>
        <div class="pcard-body">
          <div class="pcard-top">
            <span class="tag tag--category">${project.category}</span>
            <span class="tag ${project.isLive ? 'tag--live' : 'tag--demo'}">${project.isLive ? 'Live Project' : 'Demo'}</span>
          </div>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <button class="pcard-cta" data-view="${project.id}" type="button">
            ${project.isLive ? 'View Case Study' : 'View Demo'}
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" d="M5 12h14M13 6l6 6-6 6"/></svg>
          </button>
        </div>
      </article>
    `).join('');

    grid.innerHTML = markup;

    // Re-observe newly added reveal elements
    grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------
     3. PORTFOLIO MODAL
     --------------------------------------------------------- */
  const modal = document.getElementById('portfolioModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalPreview = document.getElementById('modalPreview');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTag = document.getElementById('modalTag');
  const modalCta = document.getElementById('modalCta');

  function openModal(id) {
    const project = PORTFOLIO_DATA.find(p => p.id === id);
    if (!project) return;

    modalTag.textContent = project.isLive ? 'Live Project' : 'Demo Design';
    modalTag.className = 'tag ' + (project.isLive ? 'tag--live' : 'tag--demo');
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.name;
    modalDesc.textContent = project.description;

    if (project.isLive && project.url) {
      modalCta.textContent = 'Visit Live Website';
      modalCta.href = project.url;
      modalCta.target = '_blank';
      modalCta.rel = 'noopener';
    } else {
      modalCta.textContent = 'Get a Website Like This';
      modalCta.href = '#contact';
      modalCta.removeAttribute('target');
      modalCta.removeAttribute('rel');
    }

    modalPreview.style.setProperty('--accent', project.accent);
    modalPreview.innerHTML = project.image ? `
      <div class="pcard-window pcard-window--photo" style="width:100%">
        <div class="pcard-window__bar"><span></span><span></span><span></span></div>
        <img src="${project.image}" alt="${project.name} website preview" />
      </div>
    ` : `
      <div class="pcard-window" style="width:100%;--accent:${project.accent}">
        <div class="pcard-window__bar"><span></span><span></span><span></span></div>
        <div class="pcard-window__hero" data-label="${project.label}" style="height:150px"></div>
        <div class="pcard-window__body">
          <div class="pcard-window__col">
            <div class="pcard-window__block tall"></div>
            <div class="pcard-window__block w80"></div>
            <div class="pcard-window__block w60"></div>
          </div>
          <div class="pcard-window__col">
            <div class="pcard-window__block tall"></div>
            <div class="pcard-window__block w80"></div>
            <div class="pcard-window__block w60"></div>
          </div>
        </div>
      </div>
    `;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  grid.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-view]');
    if (trigger) openModal(trigger.dataset.view);
  });

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  /* ---------------------------------------------------------
     4. NAVBAR — sticky shadow + mobile hamburger
     --------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');

  navToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('active');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ---------------------------------------------------------
     5. FAQ ACCORDION
     --------------------------------------------------------- */
  const accordionItems = document.querySelectorAll('.accordion__item');

  accordionItems.forEach(item => {
    const trigger = item.querySelector('.accordion__trigger');
    const panel = item.querySelector('.accordion__panel');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // close all
      accordionItems.forEach(other => {
        other.classList.remove('active');
        other.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.accordion__panel').style.maxHeight = null;
      });

      // open clicked one if it wasn't already open
      if (!isActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ---------------------------------------------------------
     6. SCROLL REVEAL ANIMATIONS
     --------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------
     7. CONTACT FORM (front-end only — placeholder submit)
     --------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!contactForm.checkValidity()) {
      formNote.textContent = 'Please fill in all required fields.';
      formNote.style.color = '#E14B4B';
      contactForm.reportValidity();
      return;
    }

    // Placeholder: wire this up to your form backend / email / Sheets endpoint.
    formNote.textContent = "Thanks — your request has been noted. We'll get back to you shortly.";
    formNote.style.color = '#1AA36B';
    contactForm.reset();
  });

  /* ---------------------------------------------------------
     8. INIT
     --------------------------------------------------------- */
  renderPortfolio();
});
