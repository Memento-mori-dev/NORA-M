import gsap from '../vendor/gsap/index.js';
import { desktopCloseSpeed, menuSlide, revealMenuLabels, revealMenuShade } from './menu-motion.js';
import { bindTouchPress } from './touch-press.js';

const toggle = document.querySelector('.header__menu-toggle');

if (toggle) {
  const navigation = document.getElementById(toggle.getAttribute('aria-controls'));
  const drawer = navigation.closest('.header__drawer');
  const shade = drawer.querySelector('.header__drawer-shade');
  const closeButton = navigation.querySelector('.header__drawer-close');
  const bottom = toggle.closest('.header__bottom');
  const header = bottom.closest('.header');
  const catalog = bottom.querySelector('.header__catalog');
  const utilities = bottom.querySelector('.header__utilities');
  const tabletMenuSlot = utilities.querySelector('.header__tablet-menu-slot');
  const tabletSearchSlot = utilities.querySelector('.header__tablet-search-slot');
  const search = navigation.querySelector('.header__search-toggle');
  const wholesale = navigation.querySelector('.header__button--wholesale');
  const firstLink = navigation.querySelector('a');
  const links = [...navigation.querySelectorAll('.header__links a'), wholesale];
  const mobileLabels = [...links, ...navigation.querySelectorAll('.header__demo-links a'), utilities.querySelector('.header__contact')];
  bindTouchPress(toggle);
  bindTouchPress(closeButton);
  mobileLabels.filter(label => label.matches('a')).forEach(bindTouchPress);
  const breakpoint = getComputedStyle(document.documentElement).getPropertyValue('--layout-breakpoint').trim();
  const tabletMax = getComputedStyle(header).getPropertyValue('--header-drawer-breakpoint').trim();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  let motion = null;
  let tabletLabels = null;

  function setExpanded(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    navigation.inert = motion !== null && !open;
  }

  function hideDrawer() {
    drawer.classList.remove('is-visible');
    tabletLabels?.pause(0);
  }

  function alignDrawer() {
    if (!drawer.classList.contains('is-visible')) return;
    const top = Math.max(0, header.getBoundingClientRect().bottom);
    drawer.style.setProperty('--header-drawer-top', `${top}px`);
  }

  const media = gsap.matchMedia();
  media.add({
    mobile: `(width < ${breakpoint})`,
    tablet: `(${breakpoint} <= width <= ${tabletMax})`,
  }, ({ conditions: { tablet } }) => {
    const axis = tablet ? 'xPercent' : 'yPercent';
    if (tablet) {
      tabletMenuSlot.append(toggle);
      tabletSearchSlot.append(search);
      window.addEventListener('scroll', alignDrawer, { passive: true });
    }

    motion = revealMenuShade(gsap.timeline({
      paused: true,
      onReverseComplete: hideDrawer,
    }), shade)
      .fromTo(navigation, { [axis]: tablet ? -100 : 100 }, { [axis]: 0, ...menuSlide }, 0);
    if (tablet) tabletLabels = revealMenuLabels(gsap.timeline({ paused: true }), links, 0.2, 0.035);
    else revealMenuLabels(motion, mobileLabels, 0.2, 0.035);
    setExpanded(false);

    return () => {
      motion = null;
      tabletLabels = null;
      setExpanded(false);
      hideDrawer();
      if (tablet) {
        catalog.before(toggle);
        wholesale.before(search);
        window.removeEventListener('scroll', alignDrawer);
        drawer.style.removeProperty('--header-drawer-top');
      }
    };
  });

  function setOpen(open, immediate = false) {
    if (!motion) return;
    setExpanded(open);

    if (open) {
      drawer.classList.add('is-visible');
      const tablet = tabletMenuSlot.contains(toggle);
      if (tablet) alignDrawer();
      if (reducedMotion.matches) {
        motion.progress(1).pause();
        tabletLabels?.progress(1).pause();
      } else {
        motion.timeScale(1).play();
        tabletLabels?.play();
      }
      (tablet ? closeButton : firstLink).focus({ preventScroll: true });
    } else if (immediate || reducedMotion.matches || motion.progress() === 0) {
      motion.pause(0, true);
      hideDrawer();
    } else {
      tabletLabels?.pause();
      motion.timeScale(tabletLabels ? desktopCloseSpeed : 1).reverse();
    }
  }

  function closeDrawer() {
    toggle.focus({ preventScroll: true });
    setOpen(false);
  }

  closeButton.addEventListener('click', closeDrawer);

  toggle.addEventListener('click', () => {
    const open = !isOpen();
    if (open && catalog.getAttribute('aria-expanded') === 'true') catalog.click();
    setOpen(open);
  });

  catalog.addEventListener('click', () => {
    if (drawer.classList.contains('is-visible')) setOpen(false, true);
  });

  document.addEventListener('click', event => {
    if (!isOpen() || toggle.contains(event.target) || navigation.contains(event.target)) return;
    if (event.target === shade) closeDrawer();
    else setOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented || !isOpen()) return;
    event.preventDefault();
    closeDrawer();
  });
}
