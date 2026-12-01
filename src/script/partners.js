import './nora-partner-card.js';
import { setSliderCardPages } from './slider-card-pages.js';
import Swiper from '../vendor/swiper/swiper-bundle.min.js';

const transitionSpeed = 900;
const slider = document.querySelector('.partners__slider');

if (slider) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const getTransitionSpeed = () => reducedMotion.matches ? 0 : transitionSpeed;

  const list = slider.querySelector('.partners__list');
  const cards = [...list.children];
  const breakpoint = getComputedStyle(document.documentElement).getPropertyValue('--layout-breakpoint').trim();
  const mobile = window.matchMedia(`(width < ${breakpoint})`);
  const widePhone = window.matchMedia('(width >= 600px)');
  let swiper;
  let cardsPerPage = 1;

  function initSlider() {
    const nextPageSize = mobile.matches ? (widePhone.matches ? 3 : 2) : 1;
    if (swiper && nextPageSize === cardsPerPage) return;

    const firstCard = (swiper?.realIndex ?? 0) * cardsPerPage;
    swiper?.destroy(true, true);
    cardsPerPage = nextPageSize;
    setSliderCardPages(list, cards, cardsPerPage);
    swiper = new Swiper(slider, {
      initialSlide: Math.floor(firstCard / cardsPerPage),
      slidesPerView: mobile.matches ? 1 : 3,
      breakpoints: mobile.matches ? {} : { 832: { slidesPerView: 4 } },
      spaceBetween: 8,
      loop: true,
      speed: getTransitionSpeed(),
      autoplay: {
        enabled: !reducedMotion.matches,
        delay: 1500,
        waitForTransition: false,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      a11y: { slideRole: 'listitem' },
    });
  }

  initSlider();
  mobile.addEventListener('change', initSlider);
  widePhone.addEventListener('change', initSlider);

  reducedMotion.addEventListener('change', ({ matches }) => {
    swiper.params.speed = getTransitionSpeed();
    if (matches) swiper.autoplay.stop();
    else swiper.autoplay.start();
  });
}
