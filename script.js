
/* =====================================================
   OCHIEZ HOLDINGS LTD
   WEBSITE INTERACTIONS & DIVISION NAVIGATION
===================================================== */


/* =====================================================
   1. MOBILE NAVIGATION
===================================================== */

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

function closeMobileMenu() {
  if (!menuButton || !nav) return;

  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}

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
    link.addEventListener('click', closeMobileMenu);
  });
}


/* =====================================================
   2. HOMEPAGE AND DIVISION NAVIGATION
===================================================== */

const homeView = document.querySelector('#homeView');

const divisionPages = document.querySelectorAll(
  '[data-division-page]'
);


/* Move focus out before hiding a section */

function releaseFocusFrom(container) {
  if (!container) return;

  if (container.contains(document.activeElement)) {
    document.activeElement.blur();
  }
}


/* Hide all division pages safely */

function closeAllDivisions() {
  divisionPages.forEach(page => {
    releaseFocusFrom(page);

    page.inert = true;
    page.setAttribute('aria-hidden', 'true');
    page.hidden = true;
    page.style.display = 'none';
  });
}


/* Display homepage */

function showHome(target = '#top', updateUrl = true) {

  // Release focus before hiding any division.
  divisionPages.forEach(page => {
    releaseFocusFrom(page);
  });

  // Close all division experiences.
  closeAllDivisions();

  if (homeView) {
    // Restore homepage accessibility before displaying it.
    homeView.inert = false;
    homeView.setAttribute('aria-hidden', 'false');
    homeView.hidden = false;
    homeView.style.display = '';
  }

  document.body.classList.remove('division-active');

  closeMobileMenu();

  // Update browser address.
  if (updateUrl && window.location.hash !== target) {
    history.pushState(null, '', target);
  }

  requestAnimationFrame(() => {

    const destination = document.querySelector(target);

    if (destination) {
      destination.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }

    revealVisibleElements(homeView || document);
    updateProgress();

  });
}


/* Display selected division */

function openDivision(divisionName, updateUrl = true) {

  const selectedPage = document.querySelector(
    `[data-division-page="${divisionName}"]`
  );

  if (!selectedPage) {
    console.warn(`OCHIEZ division not found: ${divisionName}`);
    return;
  }

  // Release focus before hiding the homepage.
  releaseFocusFrom(homeView);

  // Hide homepage from both visual and accessibility navigation.
  if (homeView) {
    homeView.inert = true;
    homeView.setAttribute('aria-hidden', 'true');
    homeView.hidden = true;
    homeView.style.display = 'none';
  }

  // Safely close other division pages.
  closeAllDivisions();

  // Restore accessibility on the selected division.
  selectedPage.inert = false;
  selectedPage.setAttribute('aria-hidden', 'false');
  selectedPage.hidden = false;
  selectedPage.style.display = 'block';

  document.body.classList.add('division-active');

  closeMobileMenu();

  // Update browser address.
  const destinationHash = `#${selectedPage.id}`;

  if (updateUrl && window.location.hash !== destinationHash) {
    history.pushState(null, '', destinationHash);
  }

  // Return to the top of the selected division.
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  revealVisibleElements(selectedPage);
  updateProgress();
}


/* =====================================================
   3. DIVISION CARD AND FOOTER NAVIGATION
===================================================== */


/* Open a division */

document.querySelectorAll('[data-open-division]').forEach(link => {

  link.addEventListener('click', event => {

    event.preventDefault();

    openDivision(link.dataset.openDivision);

  });

});


/* Return to homepage divisions */

document.querySelectorAll('[data-back]').forEach(button => {

  button.addEventListener('click', () => {

    showHome('#divisions');

  });

});


/* Homepage navigation */

document.querySelectorAll('[data-home]').forEach(link => {

  link.addEventListener('click', event => {

    const target = link.getAttribute('href') || '#top';

    if (!target.startsWith('#')) return;

    event.preventDefault();

    showHome(target);

  });

});


/* =====================================================
   4. DIRECT LINKS AND BROWSER HISTORY
===================================================== */

function openPageFromHash() {

  const hash = window.location.hash;

  // Check whether the URL points to a division.
  const matchingPage = [...divisionPages].find(
    page => `#${page.id}` === hash
  );

  if (matchingPage) {

    openDivision(
      matchingPage.dataset.divisionPage,
      false
    );

    return;
  }

  // Supported homepage destinations.
  const homeTargets = [
    '#top',
    '#about',
    '#divisions',
    '#contact'
  ];

  if (homeTargets.includes(hash) || !hash) {

    showHome(hash || '#top', false);

  }

}


/* Browser back and forward buttons */

window.addEventListener('hashchange', openPageFromHash);

window.addEventListener('popstate', openPageFromHash);


/* =====================================================
   5. SCROLL REVEAL ANIMATIONS
===================================================== */

let revealObserver = null;

function revealVisibleElements(container = document) {

  if (!container) return;

  const elements = container.querySelectorAll('.reveal');

  // Fallback for browsers without IntersectionObserver.
  if (!('IntersectionObserver' in window)) {

    elements.forEach(element => {
      element.classList.add('visible');
    });

    return;
  }

  // Create observer only once.
  if (!revealObserver) {

    revealObserver = new IntersectionObserver(entries => {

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

  }

  // Observe elements that have not appeared yet.
  elements.forEach(element => {

    if (!element.classList.contains('visible')) {

      revealObserver.observe(element);

    }

  });

}


/* =====================================================
   6. SCROLL PROGRESS INDICATOR
===================================================== */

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

window.addEventListener('scroll', updateProgress, {
  passive: true
});

window.addEventListener('resize', updateProgress);


/* =====================================================
   7. AUTOMATIC COPYRIGHT YEAR
===================================================== */

const yearElement = document.querySelector('#year');

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


/* =====================================================
   8. CONTACT FORM
===================================================== */

const contactForm = document.querySelector('#contactForm');

if (contactForm) {

  contactForm.addEventListener('submit', event => {

    event.preventDefault();

    // Validate required fields.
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
      `mailto:ochiez546@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    // Open the visitor's email application.
    window.location.href = mailtoLink;

  });

}


/* =====================================================
   9. CORPORATE HERO — GLASS BUILDING BACKGROUND

   ORIGINAL IMAGE URL PRESERVED EXACTLY.
===================================================== */

const hero = document.querySelector('.hero');

if (hero) {

  let building = hero.querySelector('.hero-building');

  if (!building) {

    building = document.createElement('div');

    building.className = 'hero-building';

    building.setAttribute('aria-hidden', 'true');

    hero.prepend(building);

  }


  // Inject hero styles only once.
  if (!document.querySelector('#ochiez-hero-styles')) {

    const styles = document.createElement('style');

    styles.id = 'ochiez-hero-styles';

    styles.textContent = `

      .hero {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        background: #050706;
      }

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

      .hero-copy,
      .hero-visual,
      .hero-bottom {
        position: relative;
        z-index: 2;
      }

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

}


/* =====================================================
   10. INITIAL WEBSITE STATE
===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Set the correct page from the current URL.
  openPageFromHash();

  // Initialise reveal animations.
  revealVisibleElements();

  // Initialise scroll progress.
  updateProgress();

});


/* Initial progress update */

updateProgress();
