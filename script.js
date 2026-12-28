
/* ==========================================
   OCHIEZ HOLDINGS LTD — WEBSITE INTERACTIONS
   ========================================== */

// MOBILE NAVIGATION
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -35px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add('visible');
  });
}

// SCROLL PROGRESS INDICATOR
const progress = document.querySelector('.scroll-progress');

function updateProgress() {
  if (!progress) return;

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  progress.style.width = `${percentage}%`;
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

// AUTOMATIC COPYRIGHT YEAR
const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// CONTACT FORM
const contactForm = document.querySelector('#contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const form = new FormData(contactForm);

    const name = form.get('name')?.trim() || '';
    const email = form.get('email')?.trim() || '';
    const subject = form.get('subject') || 'General enquiry';
    const message = form.get('message')?.trim() || '';

    const emailSubject = `[OCHIEZ Website] ${subject}`;

    const emailBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Enquiry: ${subject}`,
      '',
      'Message:',
      message
    ].join('\n');

    const mailtoLink =
      `mailto:info@ochiezltd.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoLink;
  });
}

// CURRENT YEAR AND NAVIGATION INITIAL STATE
document.addEventListener('DOMContentLoaded', () => {
  updateProgress();
});

// OCHIEZ — PREMIUM CORPORATE HERO DESIGN

const hero = document.querySelector('.hero');

if (hero) {
  const building = document.createElement('div');
  building.className = 'hero-building';
  building.setAttribute('aria-hidden', 'true');

  hero.prepend(building);

  const styles = document.createElement('style');

  styles.textContent = `
    .hero {
      position: relative;
      isolation: isolate;
      overflow: hidden;
      background: #050706;
    }

    /* Full-width glass headquarters background */
    .hero-building {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      background-image:
        linear-gradient(
          90deg,
          rgba(5,7,6,.78) 0%,
          rgba(5,7,6,.58) 45%,
          rgba(5,7,6,.48) 100%
        ),
        linear-gradient(
          0deg,
          rgba(5,7,6,.75),
          transparent 65%
        ),
        url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=90");

      background-size: cover;
      background-position: center;
      z-index: -1;
      pointer-events: none;
    }

    /* Keep the content above the background */
    .hero-copy,
    .hero-visual,
    .hero-bottom {
      position: relative;
      z-index: 2;
    }

    /* Remove image frames and box outlines */
    .hero-visual,
    .hero-boardroom,
    .image-frame {
      border: none !important;
      outline: none !important;
      box-shadow: none !important;
    }

    .image-frame {
      display: none !important;
    }

    .hero-boardroom {
      background-color: transparent;
      background-size: cover;
      background-position: center;
    }

    @media (max-width: 768px) {
      .hero-building {
        background-position: center;
      }

      .hero-copy {
        position: relative;
        z-index: 3;
      }
    }
  `;

  document.head.appendChild(styles);
}
