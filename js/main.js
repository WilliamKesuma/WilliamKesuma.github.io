// main.js - William Sanjaya Kesuma Portfolio

/* ── 1. SCROLL ANIMATIONS ── */
function initScrollAnimations() {
  const targets = document.querySelectorAll('.fade-up, .exp-item, .project-card');
  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => observer.observe(el));

  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.07}s`;
  });
  document.querySelectorAll('.exp-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.08}s`;
  });
}

/* ── 2. TYPEWRITER ── */
function initTypewriter() {
  const el = document.querySelector('.typewriter-text');
  if (!el) return;
  const words = JSON.parse(el.getAttribute('data-words'));
  if (!Array.isArray(words) || words.length === 0) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = words[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = words[wordIndex];
    let delay = 90;

    if (isDeleting) {
      charIndex--;
      el.textContent = current.substring(0, charIndex);
      delay = 45;
    } else {
      charIndex++;
      el.textContent = current.substring(0, charIndex);
      delay = 90;
    }

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = 2200;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 350;
    }

    setTimeout(type, delay);
  }

  type();
}

/* ── 3. SKILLS PILLARS (ALIGNED TO CV) ── */
const skillCategories = [
  {
    title: 'Business Analysis & ERP',
    tags: [
      { l: 'Requirements Elicitation' },
      { l: 'PRD / BRD Refinement' },
      { l: 'Functional Design Documents' },
      { l: 'User Stories' },
      { l: 'Acceptance Criteria' },
      { l: 'UAT' },
      { l: 'Stakeholder Management' },
      { l: 'ERP fundamentals' },
    ],
  },
  {
    title: 'Project & Delivery',
    tags: [
      { l: 'Agile / Scrum' },
      { l: 'Jira', i: 'devicon-jira-plain colored' },
      { l: 'Trello', i: 'devicon-trello-plain colored' },
      { l: 'Miro' },
      { l: 'Figma', i: 'devicon-figma-plain colored' },
      { l: 'Lucidchart' },
      { l: 'Cross-functional Team Coordination' },
    ],
  },
  {
    title: 'Data & Analytics',
    tags: [
      { l: 'Advanced Excel' },
      { l: 'SQL', i: 'devicon-azuresqldatabase-plain colored' },
      { l: 'Python / Pandas', i: 'devicon-python-plain colored' },
      { l: 'Power BI' },
      { l: 'Tableau' },
    ],
  },
  {
    title: 'Communication',
    tags: [
      { l: 'Indonesian & English' },
      { l: 'Public Speaking' },
      { l: 'Technical-to-Business Communication' },
    ],
  },
  {
    title: 'Technical',
    wide: true,
    tags: [
      { l: 'AWS (Lambda, DynamoDB, Cognito, SQS, S3)', i: 'devicon-amazonwebservices-plain-wordmark colored' },
      { l: 'Swift / SwiftUI', i: 'devicon-swift-plain colored' },
      { l: 'C#', i: 'devicon-csharp-plain colored' },
      { l: 'HTML', i: 'devicon-html5-plain colored' },
      { l: 'CSS', i: 'devicon-css3-plain colored' },
      { l: 'JavaScript', i: 'devicon-javascript-plain colored' },
      { l: 'React', i: 'devicon-react-original colored' },
      { l: 'Git / GitHub', i: 'devicon-git-plain colored' },
    ],
  },
];

function initSkillsGrid() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;

  grid.innerHTML = '';
  skillCategories.forEach(cat => {
    const pillar = document.createElement('div');
    pillar.className = `skill-pillar${cat.wide ? ' skill-pillar--wide' : ''}`;

    const title = document.createElement('p');
    title.className = 'skill-category-title';
    title.textContent = cat.title;

    const tagsWrap = document.createElement('div');
    tagsWrap.className = 'skill-tags';

    cat.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'skill-tag';
      if (tag.i) {
        const icon = document.createElement('i');
        icon.className = tag.i;
        icon.setAttribute('aria-hidden', 'true');
        span.appendChild(icon);
      }
      span.appendChild(document.createTextNode(tag.l));
      tagsWrap.appendChild(span);
    });

    pillar.appendChild(title);
    pillar.appendChild(tagsWrap);
    grid.appendChild(pillar);
  });
}

/* ── 4. MOBILE NAV ── */
function initMobileNav() {
  const nav = document.querySelector('nav');
  const hamburger = document.querySelector('.nav-hamburger');
  if (!nav || !hamburger) return;

  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-mobile-open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav-mobile-open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initTypewriter();
  initSkillsGrid();
  initMobileNav();
});
