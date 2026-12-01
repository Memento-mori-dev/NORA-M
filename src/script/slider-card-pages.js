export function setSliderCardPages(list, cards, cardsPerPage, columns = cardsPerPage) {
  cards.forEach(card => card.classList.toggle('swiper-slide', cardsPerPage === 1));

  if (cardsPerPage === 1) {
    list.replaceChildren(...cards);
    return;
  }

  const pages = [];
  for (let start = 0; start < cards.length; start += cardsPerPage) {
    const page = document.createElement('li');
    const pageCards = document.createElement('ul');
    page.className = 'home-sections__slider-page swiper-slide';
    page.style.setProperty('--slider-page-columns', columns);
    pageCards.append(...cards.slice(start, start + cardsPerPage));
    page.append(pageCards);
    pages.push(page);
  }

  list.replaceChildren(...pages);
}
