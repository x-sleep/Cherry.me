const loadHeader = async () => {
  const container = document.getElementById('header-container');
  if (!container) return;

  try {
    const response = await fetch('header.html');
    if (!response.ok) {
      throw new Error(`Could not load header: ${response.status}`);
    }

    container.innerHTML = await response.text();
    attachHeaderBehavior();
  } catch (error) {
    console.error(error);
    container.textContent = 'Header failed to load.';
  }
};

const loadFooter = async () => {
  const container = document.getElementById('footer-container');
  if (!container) return;

  try {
    const response = await fetch('footer.html');
    if (!response.ok) {
      throw new Error(`Could not load footer: ${response.status}`);
    }

    container.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
    container.textContent = 'Footer failed to load.';
  }
};

const attachHeaderBehavior = () => {
  const mobileToggle = document.querySelector('.site-mobile-toggle');
  const mobilePanel = document.getElementById('mobile-nav');
  const mobileClose = document.querySelector('.mobile-nav-panel__close');
  const panelLinks = mobilePanel?.querySelectorAll('a') ?? [];

  if (!mobileToggle || !mobilePanel || !mobileClose) {
    return;
  }

  const setMenuState = (isOpen) => {
    mobilePanel.classList.toggle('active', isOpen);
    mobilePanel.setAttribute('aria-hidden', String(!isOpen));
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
  };

  mobileToggle.addEventListener('click', () => setMenuState(true));
  mobileClose.addEventListener('click', () => setMenuState(false));

  panelLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keyup', (event) => {
    if (event.key === 'Escape') {
      setMenuState(false);
    }
  });

  // Set active nav link based on current page
  setActiveNavLink();
};

const setActiveNavLink = () => {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.site-nav--desktop a');

  navLinks.forEach((link) => {
    link.classList.remove('site-nav__link--active');
    const href = link.getAttribute('href');
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      link.classList.add('site-nav__link--active');
    }
  });
};

window.addEventListener('DOMContentLoaded', () => {
  loadHeader();
  loadFooter();
});
