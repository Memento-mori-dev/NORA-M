import './nora-card-actions.js';
import { getSliderNavigation } from './nora-slider-navigation.js';
import { getSliderPagination } from './nora-slider-pagination.js';
import Swiper from '../vendor/swiper/swiper-bundle.min.js';

const section = document.querySelector('.ready-solutions');

if (section) {
  const slider = section.querySelector('.ready-solutions__slider');
  const mobileProducts = section.querySelector('.ready-solutions__mobile-products');
  const breakpoint = getComputedStyle(document.documentElement).getPropertyValue('--layout-breakpoint').trim();
  const mobile = window.matchMedia(`(width < ${breakpoint})`);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const getSpeed = () => reduceMotion.matches ? 0 : 400;

  const swiper = new Swiper(slider, {
    slidesPerView: 'auto',
    normalizeSlideIndex: false,
    slidesOffsetBefore: () => mobile.matches ? 0 : -parseFloat(getComputedStyle(slider).marginInlineStart),
    spaceBetween: 8,
    speed: getSpeed(),
    autoHeight: true,
    a11y: {
      prevSlideMessage: 'Предыдущее решение',
      nextSlideMessage: 'Следующее решение',
      slideLabelMessage: '{{index}} из {{slidesLength}}',
      paginationBulletMessage: 'Готовое решение {{index}}',
    },
    navigation: getSliderNavigation(section),
    pagination: getSliderPagination(section.querySelector('.ready-solutions__pagination')),
  });

  const gap = 10;
  let openProducts;
  let productSwiper;

  function positionProducts() {
    if (!openProducts || mobile.matches) return;

    const { point, panel, scene } = openProducts;
    const anchor = point.getBoundingClientRect();
    const bounds = scene.getBoundingClientRect();

    panel.style.setProperty('--products-x', `${anchor.left - bounds.left}px`);
    const height = panel.getBoundingClientRect().height;
    const below = anchor.bottom - bounds.top + gap;
    const above = anchor.top - bounds.top - gap - height;
    const top = below + height > bounds.height && above >= 0 ? above : below;

    panel.style.setProperty('--products-y', `${top}px`);
  }

  const resizeProducts = new ResizeObserver(positionProducts);

  function unmountProducts() {
    resizeProducts.disconnect();
    if (!productSwiper) return;

    productSwiper.destroy(true, true);
    productSwiper = undefined;
    openProducts.slide.append(openProducts.panel);
  }

  function mountProducts() {
    const { panel, point, scene } = openProducts;

    if (mobile.matches) {
      mobileProducts.append(panel);
      productSwiper = new Swiper(panel.querySelector('.ready-solutions__product-slider'), {
        slidesPerView: 'auto',
        spaceBetween: 8,
        speed: getSpeed(),
        a11y: { slideLabelMessage: '{{index}} из {{slidesLength}}' },
        scrollbar: {
          el: panel.querySelector('.ready-solutions__product-scrollbar'),
          draggable: true,
          hide: false,
        },
      });
      return;
    }

    positionProducts();
    resizeProducts.observe(scene);
    resizeProducts.observe(point);
    resizeProducts.observe(panel);
  }

  function closeProducts() {
    if (!openProducts) return;

    openProducts.point.setAttribute('aria-expanded', 'false');
    openProducts.panel.hidden = true;
    unmountProducts();
    openProducts = undefined;
  }

  slider.addEventListener('click', (event) => {
    const point = event.target.closest('.ready-solutions__point[aria-controls]');
    if (!point) return;

    const shouldOpen = openProducts?.point !== point;
    closeProducts();

    if (shouldOpen) {
      const slide = point.closest('.ready-solutions__card');
      const scene = point.closest('.ready-solutions__scene');
      const panel = document.getElementById(point.getAttribute('aria-controls'));
      openProducts = { point, panel, scene, slide };

      point.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
      mountProducts();

      const index = swiper.slides.indexOf(slide);
      if (index !== swiper.snapIndex) swiper.slideTo(index);
    }

    swiper.updateAutoHeight();
  });

  swiper.on('slideChange', () => {
    if (mobile.matches && openProducts && openProducts.slide !== swiper.slides[swiper.snapIndex]) {
      closeProducts();
      swiper.updateAutoHeight();
    }
  });

  mobile.addEventListener('change', () => {
    if (!openProducts) return;

    if (mobile.matches && openProducts.point.classList.contains('ready-solutions__point--desktop')) {
      closeProducts();
    } else {
      unmountProducts();
      mountProducts();
    }

    swiper.updateAutoHeight();
  });

  reduceMotion.addEventListener('change', () => {
    const speed = getSpeed();
    swiper.params.speed = speed;
    if (productSwiper) productSwiper.params.speed = speed;
  });
}
