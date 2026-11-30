const closer = {
  image: 'closer',
  title: 'Доводчик дверной',
  model: '410',
  href: 'https://nora-m.ru/shop/dvernye-dovodchiki/',
  linkLabel: 'Дверные доводчики в каталоге',
};

const lock = {
  image: 'lock',
  title: 'Корпус замка под цилиндр магнитный',
  href: 'https://nora-m.ru/shop/zamki-i-aksessuary/korpusa-zamkov/',
  linkLabel: 'Корпуса замков в каталоге',
};

const hinge = {
  image: 'hinge',
  title: 'Петля без врезки ISPARUS универсальная',
  href: 'https://nora-m.ru/shop/dvernye-petli/',
  linkLabel: 'Дверные петли в каталоге',
};

const handle = { ...lock, image: 'handle' };

const interior = {
  image: 'interior',
  mobileImage: 'interior-mobile',
  title: 'Межкомнатные двери',
  mutedPoint: true,
  points: [
    {
      id: 'interior-products',
      label: 'Фурнитура для межкомнатных дверей',
      x: '37.977', y: '47.337', mobileX: '32.07', mobileY: '39.667',
      products: [closer, lock, hinge, handle],
      mobileProducts: [lock, handle, closer, hinge],
    },
    {
      id: 'interior-upper-hinge',
      label: 'Межкомнатные двери, верхняя петля',
      x: '39.504', y: '16.738', desktopOnly: true,
      products: [hinge],
    },
    {
      id: 'interior-closer',
      label: 'Межкомнатные двери, доводчик',
      x: '43.511', y: '3.761', mobileX: '35.277', mobileY: '7.667',
      products: [closer, hinge],
    },
    {
      id: 'interior-handle',
      label: 'Межкомнатные двери, ручка',
      x: '57.156', y: '46.838', mobileX: '52.187', mobileY: '61',
      products: [handle, lock],
    },
    {
      id: 'interior-lock',
      label: 'Межкомнатные двери, замок',
      x: '65.458', y: '35.385', mobileX: '58.017', mobileY: '44.667',
      products: [lock, handle, hinge],
    },
    {
      id: 'interior-floor',
      label: 'Межкомнатные двери, нижняя фурнитура',
      x: '32.634', y: '85.128', mobileX: '20.991', mobileY: '81.667',
      products: [hinge],
    },
  ],
};

const entrance = {
  image: 'entrance',
  title: 'Входные двери',
  points: [
    {
      id: 'entrance-top',
      label: 'Входные двери, верхняя фурнитура',
      x: '50.000', y: '16.738', mobileX: '50', mobileY: '16.738',
      products: [hinge],
    },
    {
      id: 'entrance-floor',
      label: 'Входные двери, нижняя фурнитура',
      x: '18.321', y: '88.021', mobileX: '1.5', mobileY: '88.021',
      products: [closer, hinge],
    },
    {
      id: 'entrance-lock',
      label: 'Входные двери, замок',
      x: '54.008', y: '49.388', mobileX: '56', mobileY: '49.388',
      products: [lock, handle, hinge],
    },
  ],
};

export const readySolutionSlides = [interior, entrance, interior, entrance].map((scene, index) => ({
  ...scene,
  number: String(index + 1).padStart(2, '0'),
  points: scene.points.map((point) => ({
    ...point,
    id: `${index >= 2 ? 'copy-' : ''}ready-solutions-${point.id}`,
    mobileProducts: point.mobileProducts ?? point.products,
  })),
}));
