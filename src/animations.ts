/**
 * Scroll-triggered animations, skill cloud generation, and interaction handlers.
 */

const SKILLS = [
  'TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js',
  'Python', 'Three.js', 'WebGL', 'Tailwind CSS', 'PostgreSQL',
  'MongoDB', 'Docker', 'Git', 'GraphQL', 'REST APIs',
  'Vite', 'AWS', 'Linux', 'Figma', 'WebSockets',
  'Svelte', 'SQLite', 'Redis', 'CI/CD', 'Cloudflare',
];

/**
 * Setup IntersectionObserver for reveal animations on all visible elements
 */
export function setupScrollAnimations(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Don't unobserve if it's the stats (they need to keep counting)
          if (!entry.target.classList.contains('hero-stats')) {
            observer.unobserve(entry.target);
          }
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  // Observe project cards
  document.querySelectorAll('.project-card').forEach((el) => observer.observe(el));

  // Observe step cards
  document.querySelectorAll('.step-card').forEach((el) => observer.observe(el));

  // Observe about text
  document.querySelectorAll('.about-text').forEach((el) => observer.observe(el));

  // Observe skills cloud
  document.querySelectorAll('.skills-cloud').forEach((el) => observer.observe(el));

  // Observe contact card
  document.querySelectorAll('.contact-card').forEach((el) => observer.observe(el));
}

/**
 * Animated counter for stats numbers
 */
export function animateCounters(): void {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const nums = entry.target.querySelectorAll('.stat-num');
          nums.forEach((numEl) => {
            const target = parseInt(numEl.getAttribute('data-count') || '0', 10);
            animateNumber(numEl as HTMLElement, target);
          });
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  const statsRow = document.querySelector('.hero-stats');
  if (statsRow) {
    statsObserver.observe(statsRow);
  }
}

function animateNumber(el: HTMLElement, target: number): void {
  const duration = 1500;
  const start = performance.now();

  function update(currentTime: number) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out quad
    const eased = 1 - (1 - progress) * (1 - progress);
    const current = Math.floor(eased * target);

    el.textContent = `${current}+`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = `${target}+`;
    }
  }

  requestAnimationFrame(update);
}

/**
 * Render the skills cloud with staggered entrance animation
 */
export function renderSkillsCloud(): void {
  const container = document.getElementById('skills-cloud');
  if (!container) return;

  const shuffled = [...SKILLS].sort(() => Math.random() - 0.5);

  shuffled.forEach((skill, index) => {
    const tag = document.createElement('span');
    tag.className = 'skill-tag';
    tag.textContent = skill;
    tag.style.opacity = '0';
    tag.style.transform = 'translateY(10px)';
    tag.style.transition = `all 400ms cubic-bezier(0.16, 1, 0.3, 1) ${index * 40}ms`;
    container.appendChild(tag);

    // Trigger entrance after skills cloud becomes visible
    const parentObserver = new MutationObserver(() => {
      if (container.classList.contains('visible')) {
        tag.style.opacity = '1';
        tag.style.transform = 'translateY(0)';
        parentObserver.disconnect();
      }
    });
    parentObserver.observe(container, { attributes: true, attributeFilter: ['class'] });

    // Fallback: if already visible
    if (container.classList.contains('visible')) {
      tag.style.opacity = '1';
      tag.style.transform = 'translateY(0)';
    }
  });
}

/**
 * Setup copy-to-clipboard for email button
 */
export function setupCopyButton(): void {
  const btn = document.getElementById('email-copy');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const email = btn.getAttribute('data-copy') || '';
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard!');
      btn.classList.add('copied');
      setTimeout(() => btn.classList.remove('copied'), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast('Email copied to clipboard!');
    }
  });
}

/**
 * Show a toast notification
 */
function showToast(message: string): void {
  // Remove existing toast if any
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast show';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

/**
 * Setup mobile hamburger navigation
 */
export function setupMobileNav(): void {
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * Setup navbar shrink on scroll
 */
export function setupNavbarScroll(): void {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

/**
 * Smooth stagger animation for step cards
 */
export function staggerStepCards(): void {
  const stepCards = document.querySelectorAll('.step-card');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.step-card');
          cards.forEach((card, i) => {
            setTimeout(() => {
              card.classList.add('visible');
            }, i * 120);
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  const stepsContainer = document.querySelector('.process-steps');
  if (stepsContainer) {
    observer.observe(stepsContainer);
  }
}
