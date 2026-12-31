
/* =====================================================
   OCHIEZ HOLDINGS LTD
   WEBSITE INTERACTIONS & DIVISION NAVIGATION
   SUPABASE CONTACT FORM INTEGRATION
===================================================== */


/* =====================================================
   SUPABASE CONFIGURATION
===================================================== */

const SUPABASE_URL = 'https://aspddlerkdugklgnykqt.supabase.co';

const SUPABASE_KEY = 'sb_publishable_MohstjashIaHL2Q2o6JrWg_26YvT1uS';

const SUPABASE_TABLE = 'contact_enquiries';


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

  divisionPages.forEach(page => {
    releaseFocusFrom(page);
  });

  closeAllDivisions();

  if (homeView) {
    homeView.inert = false;
    homeView.setAttribute('aria-hidden', 'false');
    homeView.hidden = false;
    homeView.style.display = '';
  }

  document.body.classList.remove('division-active');

  closeMobileMenu();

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

  releaseFocusFrom(homeView);

  if (homeView) {
    homeView.inert = true;
    homeView.setAttribute('aria-hidden', 'true');
    homeView.hidden = true;
    homeView.style.display = 'none';
  }

  closeAllDivisions();

  selectedPage.inert = false;
  selectedPage.setAttribute('aria-hidden', 'false');
  selectedPage.hidden = false;
  selectedPage.style.display = 'block';

  document.body.classList.add('division-active');

  closeMobileMenu();

  const destinationHash = `#${selectedPage.id}`;

  if (updateUrl && window.location.hash !== destinationHash) {
    history.pushState(null, '', destinationHash);
  }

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

  if (!('IntersectionObserver' in window)) {

    elements.forEach(element => {
      element.classList.add('visible');
    });

    return;
  }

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
   8. SUPABASE CONTACT FORM BACKEND
===================================================== */

const contactForm = document.querySelector('#contactForm');

if (contactForm) {

  /*
     Create an accessible submission status message.
     No HTML changes are required for this element.
  */

  let formStatus = document.querySelector('#formStatus');

  if (!formStatus) {

    formStatus = document.createElement('p');

    formStatus.id = 'formStatus';
    formStatus.className = 'form-status';

    formStatus.setAttribute('role', 'status');
    formStatus.setAttribute('aria-live', 'polite');

    formStatus.style.marginTop = '15px';
    formStatus.style.fontSize = '14px';
    formStatus.style.lineHeight = '1.6';

    contactForm.appendChild(formStatus);
  }


  contactForm.addEventListener('submit', async event => {

    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);

    const name = String(
      formData.get('name') || ''
    ).trim();

    const email = String(
      formData.get('email') || ''
    ).trim();

    const subject = String(
      formData.get('subject') || 'General enquiry'
    ).trim();

    const message = String(
      formData.get('message') || ''
    ).trim();


    /* Validate information before sending */

    if (
      name.length < 2 ||
      name.length > 120 ||
      email.length < 5 ||
      email.length > 254 ||
      subject.length < 2 ||
      subject.length > 150 ||
      message.length < 5 ||
      message.length > 5000
    ) {

      formStatus.textContent =
        'Please check your details. Some fields are too short or too long.';

      formStatus.style.color = '#d99a45';

      return;
    }


    /* Identify submit button */

    const submitButton = contactForm.querySelector(
      'button[type="submit"], button:not([type]), input[type="submit"]'
    );

    const originalButtonText = submitButton
      ? (submitButton.tagName === 'INPUT'
          ? submitButton.value
          : submitButton.textContent)
      : '';

    if (submitButton) {
      submitButton.disabled = true;

      if (submitButton.tagName === 'INPUT') {
        submitButton.value = 'Sending...';
      } else {
        submitButton.textContent = 'Sending...';
      }
    }


    formStatus.textContent = 'Submitting your enquiry securely...';
    formStatus.style.color = '#c9a45c';


    try {

      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
            'apikey': SUPABASE_KEY,
            'Authorization': `Bearer ${SUPABASE_KEY}`,
            'Prefer': 'return=minimal'
          },

          body: JSON.stringify({
            name,
            email,
            subject,
            message
          })
        }
      );


      /* Handle Supabase errors */

      if (!response.ok) {

        const errorDetails = await response.text();

        console.error(
          'OCHIEZ Supabase submission error:',
          response.status,
          errorDetails
        );

        throw new Error(
          `Supabase returned status ${response.status}`
        );
      }


      /* Successful database submission */

      formStatus.textContent =
        'Thank you! Your enquiry has been received by OCHIEZ HOLDINGS LTD.';

      formStatus.style.color = '#3bb982';

      contactForm.reset();

    } catch (error) {

      console.error('OCHIEZ contact form error:', error);

      formStatus.textContent =
        'We could not submit your enquiry right now. Please try again shortly or contact ochiez546@gmail.com.';

      formStatus.style.color = '#e09a72';

    } finally {

      if (submitButton) {

        submitButton.disabled = false;

        if (submitButton.tagName === 'INPUT') {
          submitButton.value = originalButtonText;
        } else {
          submitButton.textContent = originalButtonText;
        }

      }

    }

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


  /* Inject hero styles only once */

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

  openPageFromHash();

  revealVisibleElements();

  updateProgress();

});


/* Initial progress update */

updateProgress();
