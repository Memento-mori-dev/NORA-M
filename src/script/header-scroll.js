const header = document.querySelector('.header');

if (header) {
  const root = document.documentElement;
  const breakpoint = getComputedStyle(root).getPropertyValue('--layout-breakpoint').trim();
  const mobile = window.matchMedia(`(width < ${breakpoint})`);
  let previousScroll = 0;

  function scrollPosition() {
    return Math.max(0, Math.min(window.scrollY, root.scrollHeight - root.clientHeight));
  }

  function updateVisibility() {
    const currentScroll = scrollPosition();
    if (currentScroll !== previousScroll) {
      header.classList.toggle('is-top-hidden', currentScroll > previousScroll && currentScroll > 0);
      previousScroll = currentScroll;
    }
  }

  function syncLayout() {
    header.classList.remove('is-top-hidden');
    if (mobile.matches) {
      previousScroll = scrollPosition();
      window.addEventListener('scroll', updateVisibility, { passive: true });
    } else {
      window.removeEventListener('scroll', updateVisibility);
    }
  }

  function syncHeight() {
    root.style.setProperty('--header-height', `${header.getBoundingClientRect().height}px`);
  }

  syncHeight();
  new ResizeObserver(syncHeight).observe(header, { box: 'border-box' });
  syncLayout();
  mobile.addEventListener('change', syncLayout);
}
