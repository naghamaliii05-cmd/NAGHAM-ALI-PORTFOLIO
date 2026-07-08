/**
 * ============================================================
 * NAGHAM ALI — SPORTS DATA ANALYST PORTFOLIO
 * Vanilla JavaScript — Optimized & Modular
 * ============================================================
 */

(function () {
  'use strict';

  /* ==================== DOM REFERENCES ==================== */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const loader = $('#page-loader');
  const header = $('#header');
  const navToggle = $('#nav-toggle');
  const navMenu = $('#nav-menu');
  const navLinks = $$('.nav-link');
  const backToTop = $('#back-to-top');
  const typingEl = $('#typing-role');
  const cursorGlow = $('#cursor-glow');
  const particleCanvas = $('#particle-canvas');
  const carouselTrack = $('#carousel-track');
  const carouselPrev = $('#carousel-prev');
  const carouselNext = $('#carousel-next');
  const carouselDots = $('#carousel-dots');
  const gpaCounter = $('#gpa-counter');
  const gpaFill = $('.gpa-fill');

  /* ==================== CONSTANTS ==================== */
  const TITLES = ['Data Analyst', 'Sports Data Analyst', 'Dashboard Developer', 'Python Analyst'];
  const SCROLL_TOP = 320;
  const NAV_HIDE = 80;

  let lastScrollY = 0;
  let carouselIndex = 0;
  let carouselTimer = null;
  let mouseX = 0;
  let mouseY = 0;

  /* ==================== PAGE LOADER ==================== */
  function initLoader() {
    document.body.classList.add('loading');

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        startTypingRotation();
      }, 1000);
    });
  }

  /* ==================== TYPING ROTATION ==================== */
  function startTypingRotation() {
    if (!typingEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      typingEl.textContent = TITLES[0];
      return;
    }

    let titleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = TITLES[titleIdx];

      if (!deleting) {
        typingEl.textContent = current.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 2200);
        } else {
          setTimeout(tick, 90);
        }
      } else {
        typingEl.textContent = current.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          titleIdx = (titleIdx + 1) % TITLES.length;
          setTimeout(tick, 400);
        } else {
          setTimeout(tick, 45);
        }
      }
    }

    tick();
  }

  /* ==================== NAVBAR SCROLL ==================== */
  function initNavbar() {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;

      header.classList.toggle('scrolled', y > 40);
      header.classList.toggle('nav-hidden', y > lastScrollY && y > NAV_HIDE);
      backToTop.classList.toggle('visible', y > SCROLL_TOP);

      lastScrollY = y;
      setActiveNav();
    }, { passive: true });
  }

  function setActiveNav() {
    const offset = 120;
    $$('section[id]').forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      const id = section.id;

      if (window.scrollY >= top && window.scrollY < bottom) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }

  /* ==================== MOBILE NAV ==================== */
  function initMobileNav() {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });
  }

  function closeNav() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  /* ==================== SMOOTH SCROLL ==================== */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (id === '#') return;
        const target = $(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* ==================== SCROLL REVEAL ==================== */
  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    $$('.reveal').forEach((el) => observer.observe(el));
  }

  /* ==================== GPA COUNTER & BAR ==================== */
  function initGpaAnimation() {
    if (!gpaCounter || !gpaFill) return;

    const target = parseFloat(gpaCounter.dataset.target) || 2.67;
    gpaFill.style.setProperty('--percent', gpaFill.dataset.percent + '%');

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;

      gpaFill.classList.add('animated');

      let current = 0;
      const step = target / 40;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        gpaCounter.textContent = current.toFixed(2);
      }, 35);

      observer.disconnect();
    }, { threshold: 0.5 });

    observer.observe(gpaCounter.closest('.edu-card'));
  }

  /* ==================== EDUCATION QUICK ACCESS ==================== */
  function initEduQuickAccess() {
    $$('.quick-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = $('#' + btn.dataset.target);
        if (!card) return;

        card.scrollIntoView({ behavior: 'smooth', block: 'center' });

        $$('.edu-card').forEach((c) => c.classList.remove('highlighted'));
        $$('.quick-btn').forEach((b) => b.classList.remove('active'));

        card.classList.add('highlighted');
        btn.classList.add('active');

        setTimeout(() => {
          card.classList.remove('highlighted');
          btn.classList.remove('active');
        }, 2500);
      });
    });
  }

  /* ==================== RIPPLE EFFECT ==================== */
  function initRipple() {
    $$('.ripple-btn').forEach((btn) => {
      btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
        this.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
      });
    });
  }

  /* ==================== BACK TO TOP ==================== */
  function initBackToTop() {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==================== FEEDBACK CAROUSEL ==================== */
  function initCarousel() {
    const cards = $$('.testimonial-card', carouselTrack);
    if (!cards.length) return;

    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      carouselDots.appendChild(dot);
    });

    carouselPrev.addEventListener('click', () => goToSlide(carouselIndex - 1));
    carouselNext.addEventListener('click', () => goToSlide(carouselIndex + 1));

    startCarouselAuto();

    const wrap = $('.carousel-wrap');
    wrap.addEventListener('mouseenter', () => clearInterval(carouselTimer));
    wrap.addEventListener('mouseleave', startCarouselAuto);
  }

  function goToSlide(index) {
    const cards = $$('.testimonial-card', carouselTrack);
    const total = cards.length;
    carouselIndex = ((index % total) + total) % total;

    carouselTrack.style.transform = `translateX(-${carouselIndex * 100}%)`;

    $$('.carousel-dot', carouselDots).forEach((dot, i) => {
      dot.classList.toggle('active', i === carouselIndex);
    });
  }

  function startCarouselAuto() {
    clearInterval(carouselTimer);
    carouselTimer = setInterval(() => goToSlide(carouselIndex + 1), 5000);
  }

  /* ==================== CURSOR GLOW ==================== */
  function initCursorGlow() {
    if (!cursorGlow || window.matchMedia('(hover: none)').matches) return;

    document.body.classList.add('cursor-ready');

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorGlow.style.left = mouseX + 'px';
      cursorGlow.style.top = mouseY + 'px';
    }, { passive: true });
  }

  /* ==================== PARTICLE BACKGROUND + MOUSE TRAIL ==================== */
  function initParticles() {
    if (!particleCanvas) return;

    const ctx = particleCanvas.getContext('2d');
    let particles = [];
    let w, h;
    let animId;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = prefersReduced ? 30 : 60;

    function resize() {
      w = particleCanvas.width = window.innerWidth;
      h = particleCanvas.height = window.innerHeight;
    }

    function createParticle(x, y, trail) {
      return {
        x: x ?? Math.random() * w,
        y: y ?? Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: trail ? Math.random() * 2 + 1 : Math.random() * 1.5 + 0.5,
        alpha: trail ? 0.6 : Math.random() * 0.4 + 0.1,
        trail: !!trail,
        life: trail ? 30 : Infinity
      };
    }

    function init() {
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(createParticle());
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p, i) => {
        if (p.trail) {
          p.life--;
          p.alpha *= 0.95;
          if (p.life <= 0 || p.alpha < 0.02) {
            particles.splice(i, 1);
            return;
          }
        } else {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.trail
          ? `rgba(118, 228, 247, ${p.alpha})`
          : `rgba(0, 173, 181, ${p.alpha})`;
        ctx.fill();
      });

      /* Connect nearby particles */
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          if (particles[i].trail || particles[j].trail) continue;
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 173, 181, ${0.06 * (1 - dist / 120)})`;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    }

    if (!prefersReduced) {
      window.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.65) {
          particles.push(createParticle(e.clientX, e.clientY, true));
        }
      }, { passive: true });
    }

    window.addEventListener('resize', () => { resize(); init(); });
    resize();
    init();
    draw();

    return () => cancelAnimationFrame(animId);
  }

  /* ==================== PARALLAX SCROLL ==================== */
  function initParallax() {
    const balls = $$('.sport-ball');
    if (!balls.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      balls.forEach((ball) => {
        const speed = parseFloat(ball.dataset.speed) || 1;
        ball.style.transform = `translateY(${y * speed * 0.05}px)`;
      });
    }, { passive: true });
  }

  /* ==================== INIT ==================== */
  function init() {
    initLoader();
    initNavbar();
    initMobileNav();
    initSmoothScroll();
    initScrollReveal();
    initGpaAnimation();
    initEduQuickAccess();
    initRipple();
    initBackToTop();
    initCarousel();
    initCursorGlow();
    initParticles();
    initParallax();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
