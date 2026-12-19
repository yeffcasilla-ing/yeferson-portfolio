/* Portafolio Yeferson Casilla — Interactividad principal */
(() => {
  'use strict';

  // 1. Header scrolled state
  const header = document.querySelector('.site-header');
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // 2. Mobile navigation toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Active navigation link on scroll
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === id));
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // 4. Dual Identity Switcher (Hero)
  const dualBtns = Array.from(document.querySelectorAll('.dual-btn[data-mode]'));
  const heroSubtitle = document.getElementById('hero-dynamic-subtitle');
  const heroBio = document.getElementById('hero-dynamic-bio');

  const modeContent = {
    all: {
      subtitle: '< Infraestructura TI & Desarrollo de Software Full Stack >',
      bio: 'Estudiante de término de <strong>Ingeniería en Sistemas (UTESA)</strong> y Técnico de Infraestructura con más de 4 años de experiencia en soporte crítico bancario (ATM), administración de redes y desarrollo de software con <strong>PHP, MySQL, C# y JavaScript</strong>.',
    },
    infra: {
      subtitle: '< Infraestructura TI, Redes & Soporte Crítico ATM >',
      bio: 'Especialista en <strong>soporte de misión crítica en banca (ATM)</strong>, diagnóstico de hardware, administración de redes empresariales, continuidad operativa y mantenimiento preventivo de sistemas de alta disponibilidad.',
    },
    dev: {
      subtitle: '< Desarrollo de Software Full Stack — C#, PHP, TypeScript >',
      bio: 'Desarrollador orientado a resultados en <strong>PHP 8, MySQL, C# (.NET WinForms), TypeScript y JavaScript</strong>. Construcción de sistemas de inventario, simulaciones interactivas, APIs modernas y aplicaciones multiplataforma.',
    },
  };

  dualBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mode') || 'all';
      dualBtns.forEach((b) => b.classList.toggle('active', b === btn));
      const cfg = modeContent[mode] || modeContent.all;
      if (heroSubtitle) heroSubtitle.textContent = cfg.subtitle;
      if (heroBio) heroBio.innerHTML = cfg.bio;
    });
  });

  // 5. Project Filter Bar
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const projectCards = Array.from(document.querySelectorAll('.project-card[data-category]'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const visible = filter === 'all' || categories.includes(filter);
        card.style.display = visible ? '' : 'none';
      });
    });
  });

  // 6. Copy Email Button
  document.querySelectorAll('.btn-copy-email[data-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email');
      if (!email) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = '¡Copiado!';
      } catch {
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        btn.textContent = '¡Copiado!';
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 2000);
    });
  });

  // 7. Subtle Ambient Canvas
  const canvas = document.getElementById('ambient-canvas');
  if (canvas && canvas.getContext && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
      r: 1.2 + Math.random() * 1.8,
    }));

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize, { passive: true });
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      for (const p of particles) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }
})();
