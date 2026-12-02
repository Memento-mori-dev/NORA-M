import '../main.js';
import '../script/home-slider-edges.js';
import '../script/hero.js';
import '../script/popular-categories.js';
import '../script/company-approach.js';

const sectionScripts = {
  '.recommendations': () => import('../script/recommendations.js'),
  '.promotions': () => import('../script/promotions.js'),
  '.ready-solutions': () => import('../script/ready-solutions.js'),
  '.company-reviews': () => import('../script/company-reviews.js'),
  '.brand-lines': () => import('../script/brand-lines.js'),
  '.partners': () => import('../script/partners.js'),
  '.useful-materials': () => import('../script/useful-materials.js'),
};

const pendingSections = new Map();
const observer = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting || !pendingSections.has(target)) continue;
    const load = pendingSections.get(target);
    pendingSections.delete(target);
    observer.unobserve(target);
    load();
  }
}, { rootMargin: '320px 0px' });

for (const [selector, load] of Object.entries(sectionScripts)) {
  const section = document.querySelector(selector);
  if (section) {
    pendingSections.set(section, load);
    observer.observe(section);
  }
}
