import Swiper from '../vendor/swiper/swiper-bundle.min.js';

const sliders = [
  '.hero__panels',
  '.recommendations__slider',
  '.promotions__slider',
  '.ready-solutions__slider',
  '.brand-lines__slider',
  '.partners__slider',
  '.company-reviews__slider',
  '.useful-materials__slider',
].join(', ');

const breakpoint = getComputedStyle(document.documentElement).getPropertyValue('--layout-breakpoint').trim();
const mobile = window.matchMedia(`(width < ${breakpoint})`);

Swiper.use(({ swiper, on }) => {
  on('beforeInit', () => {
    const { el } = swiper;
    if (!el.matches(sliders)) return;

    el.classList.add('home-sections__slider');
    const desktopGap = swiper.params.spaceBetween;
    const syncGap = () => {
      swiper.params.spaceBetween = mobile.matches
        ? Math.ceil(Number.parseFloat(getComputedStyle(el).paddingInlineStart))
        : desktopGap;
    };

    syncGap();
    on('beforeResize breakpoint', syncGap);
    on('destroy', () => el.classList.remove('home-sections__slider'));
  });
});
