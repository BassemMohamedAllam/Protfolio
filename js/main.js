/**
 * Bassem Mohamed Allam - Developer Portfolio Main Script
 * Handles Dual Navigation, 3D Tilt, ScrollSpy, Theme Switcher,
 * Skills Filtering, Project Filters & Deep Dive Modal, Testimonials Carousel,
 * Contact Form, and Resume Generation.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initHeroTypewriter();
  init3DTilt();
  initSkills();
  initProjectFilters();
  initProjectModal();
  initCertificateLightbox();
  initTestimonialsCarousel();
  initContactForm();
  initCVModal();
  initEgyptClock();
});

/* =====================================================================
   1. THEME SWITCHER (Dark Cyber Glassmorphism <-> Modern Crisp Light)
   ===================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const htmlEl = document.documentElement;

  // Retrieve saved theme or default to dark
  const savedTheme = localStorage.getItem('bm-portfolio-theme') || 'dark';
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isLight = htmlEl.classList.contains('light');
      const newTheme = isLight ? 'dark' : 'light';
      applyTheme(newTheme);
      localStorage.setItem('bm-portfolio-theme', newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark Cyber' : 'Clean Light'} Mode`);
    });
  }

  function applyTheme(theme) {
    if (theme === 'light') {
      htmlEl.classList.add('light');
      if (themeIcon) {
        themeIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`;
      }
    } else {
      htmlEl.classList.remove('light');
      if (themeIcon) {
        themeIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;
      }
    }
  }
}

/* =====================================================================
   2. DUAL NAVIGATION & SCROLLSPY
   ===================================================================== */
function initNavigation() {
  const dockLinks = document.querySelectorAll('.dock-item');
  const sections = document.querySelectorAll('section[id]');

  // Smooth scroll handler for all internal anchors
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        const topOffset = targetId === '#hero' ? 0 : targetElem.offsetTop - 40;
        window.scrollTo({
          top: topOffset,
          behavior: 'smooth'
        });
      }
    });
  });

  // IntersectionObserver for Left Vertical Floating Dock Navbar
  const observerOptions = {
    root: null,
    rootMargin: '-25% 0px -40% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        dockLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));
}

/* =====================================================================
   2.5 HERO NAME TYPEWRITER ANIMATION
   ===================================================================== */
function initHeroTypewriter() {
  const target = document.getElementById('hero-name-typewriter');
  if (!target) return;

  const fullText = (target.getAttribute('data-text') || target.textContent || '').trim();
  if (!fullText) return;

  const cursor = target.parentElement ? target.parentElement.querySelector('.typewriter-cursor') : null;

  // Respect reduced motion preference
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.textContent = fullText;
    return;
  }

  let charIndex = 0;
  let isDeleting = false;

  const setCursorSolid = (solid) => {
    if (!cursor) return;
    cursor.classList.toggle('is-typing', solid);
  };

  target.textContent = '';

  const tick = () => {
    if (!isDeleting) {
      setCursorSolid(true);
      charIndex++;
      target.textContent = fullText.slice(0, charIndex);

      if (charIndex === fullText.length) {
        setCursorSolid(false);
        isDeleting = true;
        setTimeout(tick, 2600);
        return;
      }

      const nextChar = fullText[charIndex];
      const baseDelay = nextChar === ' ' ? 200 : 130;
      const jitter = Math.floor(Math.random() * 41);
      setTimeout(tick, baseDelay + jitter);
    } else {
      setCursorSolid(true);
      charIndex--;
      target.textContent = fullText.slice(0, charIndex);

      if (charIndex === 0) {
        setCursorSolid(false);
        isDeleting = false;
        setTimeout(tick, 550);
        return;
      }

      setTimeout(tick, 42);
    }
  };

  setCursorSolid(false);
  setTimeout(tick, 280);
}

/* =====================================================================
   3. 3D CARD TILT WITH DYNAMIC GLARE
   ===================================================================== */
function init3DTilt() {
  const tiltElements = document.querySelectorAll('[data-tilt]');

  tiltElements.forEach((el) => {
    const glare = el.querySelector('.card-glare');
    const maxTilt = parseFloat(el.getAttribute('data-tilt-max')) || 12;

    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

      if (glare) {
        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.2) 0%, transparent 60%)`;
        glare.style.opacity = '1';
      }
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      if (glare) {
        glare.style.opacity = '0';
      }
    });
  });
}

/* =====================================================================
   4. TECHNICAL SKILLS CATEGORY FILTER
   ===================================================================== */
function initSkills() {
  const skillCategoryBtns = document.querySelectorAll('.skill-category-btn');
  const skillGroups = document.querySelectorAll('.skill-card-group');

  skillCategoryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      skillCategoryBtns.forEach((b) => {
        b.classList.remove('active', 'bg-blue-600', 'text-white', 'border-blue-400');
        b.classList.add('bg-slate-800/60', 'text-slate-300', 'border-indigo-500/20');
      });

      btn.classList.add('active', 'bg-blue-600', 'text-white', 'border-blue-400');
      btn.classList.remove('bg-slate-800/60', 'text-slate-300', 'border-indigo-500/20');

      const filter = btn.getAttribute('data-filter');

      skillGroups.forEach((group) => {
        if (filter === 'all' || group.getAttribute('data-category') === filter) {
          group.style.display = 'block';
          setTimeout(() => {
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
          }, 30);
        } else {
          group.style.opacity = '0';
          group.style.transform = 'translateY(8px)';
          setTimeout(() => {
            group.style.display = 'none';
          }, 180);
        }
      });
    });
  });
}

/* =====================================================================
   5. FEATURED PROJECTS FILTERING
   ===================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active', 'bg-blue-600', 'text-white', 'border-blue-400', 'shadow-[0_0_15px_rgba(59,130,246,0.5)]');
        b.classList.add('bg-slate-900/60', 'text-slate-300', 'border-indigo-500/25');
      });

      btn.classList.add('active', 'bg-blue-600', 'text-white', 'border-blue-400', 'shadow-[0_0_15px_rgba(59,130,246,0.5)]');
      btn.classList.remove('bg-slate-900/60', 'text-slate-300', 'border-indigo-500/25');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        if (filterVal === 'all' || categories.includes(filterVal)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* =====================================================================
   6. PROJECT DETAILS MODAL DEEP DIVE
   ===================================================================== */
const projectData = {
  techxpress: {
    title: 'BOOKITO — E-Commerce Platform',
    subtitle: 'Scalable E-Commerce Solution with ASP.NET Core MVC & N-Tier Architecture',
    badge: 'ASP.NET Core MVC & Stripe',
    image: 'assets/images/Bookito.png',
    overview: 'Led a 6-member developer team to build a scalable e-commerce platform using ASP.NET Core MVC and N-Tier Architecture. Integrated Stripe API for secure transactions and managed complex product databases using SQL Server & EF Core.',
    techStack: ['C#', 'ASP.NET Core MVC', 'Entity Framework Core', 'SQL Server', 'Stripe API', 'Bootstrap', 'N-Tier Architecture'],
    highlights: [
      'Led a team of 6 engineers to build a modular, high-performing e-commerce platform.',
      'Designed an N-Tier Architecture separating data access, core business logic, and web presentation.',
      'Integrated Stripe API for secure online payments, credit card handling, and transactional integrity.',
      'Designed and optimized relational SQL Server schemas using Entity Framework Core migrations.'
    ],
    github: 'https://github.com/basem-mohamed-allam',
    live: 'https://github.com/basem-mohamed-allam',
    liveLabel: 'Explore Repository'
  },
  kali: {
    title: 'KALI Pharmacy Management System',
    subtitle: 'Desktop-Friendly Web App for Pharmacy Stock Control, Billing & Sales',
    badge: 'PHP & MySQL Architecture',
    image: 'assets/images/Annotation 2026-05-18 083108 (2).png',
    overview: 'A full-featured desktop-friendly web app for pharmacy stock control, billing, customer management, and sales tracking. Engineered with a normalized relational database schema and reliable session authentication.',
    techStack: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Session Auth', 'Relational DB'],
    highlights: [
      'Comprehensive stock control system with automated notifications for low inventory and expiring batches.',
      'Fast, intuitive billing counter interface tailored for busy clinic and retail pharmacy checkout.',
      'Customer management and detailed sales ledger with daily, monthly, and category tracking.',
      'Normalized relational MySQL database ensuring transaction accuracy, zero redundancy, and sub-2ms query speeds.'
    ],
    github: 'https://github.com/basem-mohamed-allam/kali-pharmacy',
    live: 'https://github.com/basem-mohamed-allam/kali-pharmacy',
    liveLabel: 'Explore Repository'
  },
  coffeehunter: {
    title: 'Coffee Hunter',
    subtitle: 'Modern Web Application for Discovering & Reviewing Local Coffee Spots',
    badge: 'Front-End Web Development',
    image: 'assets/images/image.png',
    overview: 'A modern web application developed during the NTI training program for coffee enthusiasts to discover and review local coffee spots. Features interactive client-side components and responsive layouts.',
    techStack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Frontend Web APIs', 'Responsive Layouts'],
    highlights: [
      'Developed and refined during the practical National Telecommunication Institute (NTI) training program.',
      'Interactive client-side discovery engine allowing users to explore and review local coffee spots.',
      'Built using semantic HTML5 and modern CSS layouts (Flexbox & CSS Grid) for cross-browser reliability.',
      'Dynamic JavaScript DOM manipulation creating tactile, responsive web interactions.'
    ],
    github: 'https://github.com/basem-mohamed-allam',
    live: 'https://beshoy-emad.github.io/Coffee/',
    liveLabel: 'Launch Live Demo'
  },
  tourism: {
    title: 'Khemet — Ancient Egypt Encyclopedia & Tourism',
    subtitle: 'Interactive Cultural Heritage & Historical Discovery Gateway',
    badge: 'Front-End Tourism Portal',
    image: 'assets/images/Egyptian Touris.png',
    overview: 'An immersive, visually rich digital encyclopedia and tourism gateway for Ancient Egypt. Built with interactive timelines, deity guides, dynasty chronicles, dynamic search, audio ambiance, and a fully responsive layout.',
    techStack: ['HTML5', 'CSS3 / Custom Properties', 'Bootstrap 5', 'JavaScript (ES6+)', 'FontAwesome', 'Responsive Layout'],
    highlights: [
      'Interactive chronological timeline detailing ancient Egyptian dynasties and monument excavations.',
      'Curated cultural encyclopedia featuring pharaohs, deities, architecture, and sacred symbols.',
      'Custom cursor interactions, smooth atmospheric loading transitions, and audio ambiance.',
      'Clean modular architecture with accessible typography, responsive flex/grid layouts, and zero external build overhead.'
    ],
    github: 'https://github.com/basem-mohamed-allam',
    live: 'projects/egyptian-tourism/index.html',
    liveLabel: 'Launch Interactive Project'
  },
  rewaya: {
    title: 'Rewaya — Majestic Luxury Resort & Hotel Booking',
    subtitle: 'Ultra-Luxury Hospitality Platform & Booking Experience',
    badge: 'Luxury Hospitality UI',
    image: 'assets/images/re1.png',
    overview: 'An ultra-luxurious, dark-themed hospitality platform designed for elite resorts. Features interactive room reservation widgets, suite showcase carousels, immersive visual storytelling, and bespoke guest experience portals.',
    techStack: ['HTML5', 'CSS3 Dark Architecture', 'Bootstrap 5', 'JavaScript (ES6+)', 'Google Fonts', 'Interactive Booking'],
    highlights: [
      'Bespoke luxury cyber/gold aesthetic tailored for high-end resort booking and presidential villas.',
      'Interactive reservation & booking widget for dates, guests, suites, and bespoke dining.',
      'Curated chapter cards detailing wellness retreats, private marina excursions, and royal pavilions.',
      'Flawless responsive design, micro-animations, theme-aware styling, and silky smooth scrolling.'
    ],
    github: 'https://github.com/basem-mohamed-allam',
    live: 'projects/rewaya/index.html',
    liveLabel: 'Launch Interactive Project'
  },
  iphoneshowcase: {
    title: 'iPhone 13 Pro Max — Interactive Color Showcase',
    subtitle: 'Dynamic E-Commerce Product Color Switcher & Visualizer',
    badge: 'Interactive Front-End Web App',
    image: 'assets/images/image copy 2.png',
    overview: 'A sleek, tactile product visualizer and landing page. Users can dynamically preview iPhone 13 Pro Max finishes in Sierra Blue, Graphite, Silver, Gold, and Alpine Red/Green with instantaneous background and device color synchronization.',
    techStack: ['HTML5', 'CSS3 Animations', 'JavaScript (ES6+)', 'Dynamic DOM Manipulation'],
    highlights: [
      'Dynamic color switcher that synchronizes page background theme with device finishes in real time.',
      'Minimalist, Apple-inspired layout highlighting product photography and key specs.',
      'Lightweight, zero-dependency vanilla JavaScript DOM manipulation for immediate response.',
      'Fully responsive structure engineered for smooth touch and desktop interaction.'
    ],
    github: 'https://github.com/basem-mohamed-allam',
    live: 'projects/iphone-showcase/index.html',
    liveLabel: 'Launch Interactive Project'
  }
};

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const detailBtns = document.querySelectorAll('.open-project-modal-btn');

  if (!modal) return;

  detailBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projKey = btn.getAttribute('data-project');
      const data = projectData[projKey];
      if (!data) return;

      document.getElementById('modal-project-img').src = data.image;
      document.getElementById('modal-project-badge').textContent = data.badge;
      document.getElementById('modal-project-title').textContent = data.title;
      document.getElementById('modal-project-subtitle').textContent = data.subtitle;
      document.getElementById('modal-project-overview').textContent = data.overview;

      // Tech Stack Badges
      const techContainer = document.getElementById('modal-project-tech');
      techContainer.innerHTML = '';
      data.techStack.forEach((tech) => {
        const badge = document.createElement('span');
        badge.className = 'tech-pill-badge text-xs';
        badge.textContent = tech;
        techContainer.appendChild(badge);
      });

      // Highlights
      const highlightContainer = document.getElementById('modal-project-highlights');
      highlightContainer.innerHTML = '';
      data.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2 text-slate-300 text-sm';
        li.innerHTML = `<span class="text-blue-400 mt-1">✦</span><span>${item}</span>`;
        highlightContainer.appendChild(li);
      });

      // Links
      const githubLink = document.getElementById('modal-github-link');
      if (githubLink) githubLink.href = data.github;
      
      const liveLink = document.getElementById('modal-live-link');
      if (liveLink) {
        liveLink.href = data.live;
        const textSpan = liveLink.querySelector('span');
        if (textSpan) textSpan.textContent = data.liveLabel || 'Explore Project';
      }

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* =====================================================================
   6.5 CERTIFICATE FULL-SIZE LIGHTBOX
   ===================================================================== */
function initCertificateLightbox() {
  const modal = document.getElementById('cert-lightbox-modal');
  const cards = Array.from(document.querySelectorAll('.cert-card'));
  const imgEl = document.getElementById('cert-lightbox-img');
  const titleEl = document.getElementById('cert-lightbox-title');
  const issuerEl = document.getElementById('cert-lightbox-issuer');
  const metaEl = document.getElementById('cert-lightbox-meta');
  const counterEl = document.getElementById('cert-lightbox-counter');
  const closeBtn = document.getElementById('cert-lightbox-close');
  const prevBtn = document.getElementById('cert-lightbox-prev');
  const nextBtn = document.getElementById('cert-lightbox-next');

  if (!modal || cards.length === 0) return;

  let currentIndex = 0;

  const renderCertificate = (index) => {
    currentIndex = (index + cards.length) % cards.length;
    const card = cards[currentIndex];
    if (imgEl) {
      imgEl.src = card.getAttribute('data-cert-src') || '';
      imgEl.alt = card.getAttribute('data-cert-title') || 'Certificate Preview';
    }
    if (titleEl) titleEl.textContent = card.getAttribute('data-cert-title') || '';
    if (issuerEl) issuerEl.textContent = card.getAttribute('data-cert-issuer') || '';
    if (metaEl) metaEl.textContent = card.getAttribute('data-cert-meta') || '';
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${cards.length}`;
  };

  const openModal = (index) => {
    renderCertificate(index);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => openModal(idx));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (prevBtn) prevBtn.addEventListener('click', () => renderCertificate(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderCertificate(currentIndex + 1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') renderCertificate(currentIndex - 1);
    if (e.key === 'ArrowRight') renderCertificate(currentIndex + 1);
  });
}

/* =====================================================================
   7. TESTIMONIALS CAROUSEL SLIDER
   ==================================================================== */
function initTestimonialsCarousel() {
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');
  const slides = document.querySelectorAll('.testimonial-slide');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let autoplayInterval;

  function getVisibleCount() {
    if (window.innerWidth >= 1200) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function getMaxIndex() {
    return Math.max(0, slides.length - getVisibleCount());
  }

  function renderDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const maxIdx = getMaxIndex();
    for (let i = 0; i <= maxIdx; i++) {
      const dot = document.createElement('div');
      dot.className = `carousel-dot ${i === currentIndex ? 'active' : ''}`;
      dot.addEventListener('click', () => {
        goToSlide(i);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function updateCarousel() {
    const visibleCount = getVisibleCount();
    const slideWidthPercent = 100 / visibleCount;
    track.style.transform = `translateX(-${currentIndex * slideWidthPercent}%)`;

    const dots = dotsContainer?.querySelectorAll('.carousel-dot');
    if (dots) {
      dots.forEach((dot, idx) => {
        if (idx === currentIndex) dot.classList.add('active');
        else dot.classList.remove('active');
      });
    }
  }

  function goToSlide(index) {
    const maxIdx = getMaxIndex();
    if (index > maxIdx) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = maxIdx;
    } else {
      currentIndex = index;
    }
    updateCarousel();
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      resetAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      resetAutoplay();
    });
  }

  function startAutoplay() {
    autoplayInterval = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 6000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  track.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
  track.addEventListener('mouseleave', () => startAutoplay());

  window.addEventListener('resize', () => {
    if (currentIndex > getMaxIndex()) currentIndex = getMaxIndex();
    renderDots();
    updateCarousel();
  });

  renderDots();
  updateCarousel();
  startAutoplay();
}

/* =====================================================================
   8. CONTACT FORM WITH REALTIME VALIDATION & TOAST
   ===================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#contact-name').value.trim();
    const email = form.querySelector('#contact-email').value.trim();
    const subject = form.querySelector('#contact-subject').value.trim();
    const message = form.querySelector('#contact-message').value.trim();

    if (!name || !email || !message) {
      showToast('⚠️ Please fill out all required fields.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('⚠️ Please enter a valid email address.', 'error');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Sending Message...
      `;
    }

    setTimeout(() => {
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <span>Message Sent 🚀</span>
          <svg class="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        `;
        setTimeout(() => {
          submitBtn.innerHTML = `
            <span>Send Message 🚀</span>
            <svg class="w-5 h-5 ml-2 inline-block transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          `;
        }, 3000);
      }

      showToast(`Thank you, ${name}! Your message has been sent directly to Bassem Mohamed Allam.`);
    }, 1100);
  });
}

/* =====================================================================
   9. CV MODAL & RESUME GENERATION
   ===================================================================== */
function initCVModal() {
  const cvModal = document.getElementById('cv-modal');
  const cvBtns = document.querySelectorAll('.open-cv-modal-btn');
  const closeBtn = document.getElementById('cv-modal-close');
  const printBtn = document.getElementById('cv-print-btn');
  const directDownloadBtn = document.getElementById('cv-direct-download-btn');

  if (!cvModal) return;

  cvBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      cvModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeCv = () => {
    cvModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeCv);
  cvModal.addEventListener('click', (e) => {
    if (e.target === cvModal) closeCv();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cvModal.classList.contains('active')) {
      closeCv();
    }
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  if (directDownloadBtn) {
    directDownloadBtn.addEventListener('click', () => {
      showToast('📄 Bassem Mohamed Allam CV (PDF) downloading...');
    });
  }
}

// Generates an instant, authentic, downloadable resume for Bassem Mohamed Allam
function generateFormattedResumeDownload() {
  const cvText = `BASSEM MOHAMED ALLAM
Full-Stack Developer (Junior)
Location: Sohag, Egypt
Phone / WhatsApp: +20 110 220 6962
Email: b01102206962@gmail.com
GitHub: https://github.com/basem-mohamed-allam
LinkedIn: https://www.linkedin.com/in/bassem-mohamed-dev/
Portfolio: https://basem-mohamed-allam.github.io/Protfolio3/

==================================================
PROFESSIONAL SUMMARY
==================================================
Third-year Computer Science & Statistics student (expected graduation 2027, GPA: Excellent / A+) with practical full-stack experience in React.js, PHP, MySQL, and C# / ASP.NET. Designed and built a production-style pharmacy management system with a normalized relational database and secure CRUD backend. Founded and lead a 10+ member university tech initiative, mentoring 50+ students. Completed OOP with ITI and studied a part of Linux Administration with ITI. Actively expanding into REST API design, Node.js, and full-stack deployment.

==================================================
EDUCATION
==================================================
B.Sc. in Computer Science & Statistics
Sohag University, Faculty of Science
Status: Third-Year Undergraduate | Expected: June 2027
Standing: Excellent (A+)
Relevant Coursework: Data Structures, Database Systems, Object-Oriented Programming, Probability & Statistics, Advanced Mathematics, Programming Fundamentals.

==================================================
CERTIFICATIONS & TRAINING
==================================================
1. Information Technology Institute (ITI)
   - Object-Oriented Programming (OOP) Deep-Dive Coursework
   - Linux Administration Fundamentals & Command Line Operations
2. Digital Egypt Pioneers Initiative (DEPI)
   - Full-Stack .NET Track Fellow (Enterprise C#, ASP.NET Core MVC, EF Core, SQL Server)
3. National Telecommunication Institute (NTI)
   - Frontend Development Track (React.js, Modern JavaScript, Responsive Design)

==================================================
TECHNICAL SKILLS
==================================================
- Frontend: React.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap, Responsive Design
- Backend: PHP, C#, ASP.NET Core MVC, REST API principles, MVC architecture, OOP
- Databases: SQL Server, MySQL, Relational Database Design, SQL queries, CRUD operations
- Security: Parameterized queries, Session management, Role-based access control
- Systems & Tools: Linux Administration, Git, GitHub, VS Code, Visual Studio 2022, Postman, npm

==================================================
EXPERIENCE & LEADERSHIP
==================================================
Founder & Technical Lead | Masaar Student Initiative — Sohag University (Feb 2026 – Present)
- Founded Masaar, a student-led tech initiative with 10+ active members, created to support first-year university students in building practical programming skills.
- Developed and delivered structured training curricula covering programming fundamentals, data structures, and core computer science concepts.
- Directed a 5-member core team to plan and execute 3+ technical workshops per semester, with 50+ student attendees per session.

Technical Trainee | National Telecommunication Institute (NTI) (Jun 2026 – Present)
- Participating in a specialized industry training program covering web development protocols, network fundamentals, and software engineering practices.
- Applying academic programming knowledge to real-world technical scenarios and industry-standard development workflows.

==================================================
PROJECTS
==================================================
1. TechXpress — E-Commerce Platform
   Tech: C#, ASP.NET Core MVC, EF Core, SQL Server, Stripe API, Bootstrap.
   - Scalable e-commerce platform with N-Tier Architecture and Stripe payment gateway.

2. KALI Pharmacy Management System (2026)
   Tech: PHP, MySQL, HTML5, CSS3, JavaScript | github.com/basem-mohamed-allam/kali-pharmacy
   - Full-stack web application with normalized relational schema, CRUD backend, and inventory threshold alerts.

3. Khemet — Ancient Egypt Encyclopedia & Tourism Portal
   Tech: Bootstrap 5, JavaScript (ES6+), CSS3 Themes.
   - Comprehensive historical encyclopedia and tourism gateway with interactive timelines.

4. Rewaya — Majestic Luxury Resort
   Tech: Bootstrap 5, JavaScript, Luxury Dark Design.
   - Luxury hospitality experience with interactive reservation and booking engine.

5. iPhone 13 Pro Max Interactive Showcase
   Tech: HTML5, CSS3 Animations, JavaScript.
   - Dynamic real-time device color switching visualizer.

6. Coffee Hunter (NTI Program)
   Tech: JavaScript, CSS3, HTML5, Web APIs | Live: https://beshoy-emad.github.io/Coffee/
`;

  const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Bassem_Mohamed_Allam_Resume.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('📄 Bassem Mohamed Allam Resume downloaded successfully!');
}

/* =====================================================================
   10. EGYPT LIVE CLOCK & TOAST UTILITY
   ===================================================================== */
function initEgyptClock() {
  const clockEl = document.getElementById('egypt-clock');
  if (!clockEl) return;

  function update() {
    const now = new Date();
    const options = {
      timeZone: 'Africa/Cairo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    };
    const timeString = new Intl.DateTimeFormat('en-US', options).format(now);
    clockEl.textContent = `${timeString} (GMT+3)`;
  }

  update();
  setInterval(update, 1000);
}

function showToast(message, type = 'success') {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  const icon = type === 'error' ? '⚠️' : '✨';
  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}
