import type { Category, Product } from './types';

export const categories: Category[] = [
  {
    slug: 'outerwear',
    name: 'Верхняя одежда',
    tagline: 'Пальто и тренчи',
    image: '/images/categories/outerwear.svg',
  },
  {
    slug: 'knitwear',
    name: 'Трикотаж',
    tagline: 'Кашемир и меринос',
    image: '/images/categories/knitwear.svg',
  },
  {
    slug: 'tailoring',
    name: 'Костюмы',
    tagline: 'Жакеты и брюки',
    image: '/images/categories/tailoring.svg',
  },
  {
    slug: 'essentials',
    name: 'Базовый гардероб',
    tagline: 'Блузы, рубашки, платья',
    image: '/images/categories/essentials.svg',
  },
  {
    slug: 'accessories',
    name: 'Аксессуары',
    tagline: 'Кожа и шёлк',
    image: '/images/categories/accessories.svg',
  },
];

const SAND = { name: 'Песочный', hex: '#E8E0D5' };
const CREAM = { name: 'Кремовый', hex: '#F4EEE6' };
const TAUPE = { name: 'Тауп', hex: '#A89B89' };
const STONE = { name: 'Камень', hex: '#9A8F7E' };
const CHAR = { name: 'Уголь', hex: '#3A352F' };
const MILK = { name: 'Молочный', hex: '#FBFAF7' };
const CHOC = { name: 'Шоколад', hex: '#4A3F35' };
const CAMEL = { name: 'Кэмел', hex: '#B89A6E' };

const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL'];

function img(slug: string, n: number) {
  return `/images/products/${slug}/${n}.svg`;
}

export const products: Product[] = [
  {
    id: 'p01',
    slug: 'palto-camel',
    name: 'Пальто Camel',
    category: 'outerwear',
    price: 89000,
    material: 'Шерсть 90%, кашемир 10%',
    colors: [CAMEL, SAND, CHAR],
    sizes: CLOTHING_SIZES,
    description:
      'Классическое пальто прямого силуэта из плотной шерсти с добавлением кашемира. Спокойная линия плеча, потайная застёжка, глубокие карманы.',
    details: [
      'Прямой силуэт oversize',
      'Потайная застёжка на пуговицы',
      'Подкладка из вискозы',
      'Произведено в Италии',
    ],
    images: [img('palto-camel', 1), img('palto-camel', 2), img('palto-camel', 3)],
    featured: true,
    badge: 'Новинка',
  },
  {
    id: 'p02',
    slug: 'trench-sahara',
    name: 'Тренч Sahara',
    category: 'outerwear',
    price: 64000,
    material: 'Хлопок-габардин 100%',
    colors: [SAND, STONE],
    sizes: CLOTHING_SIZES,
    description:
      'Удлинённый тренч из хлопкового габардина с поясом. Минимум деталей, безупречная посадка, цвет сухого песка.',
    details: [
      'Длина миди',
      'Съёмный пояс',
      'Двубортная застёжка',
      'Водоотталкивающая пропитка',
    ],
    images: [img('trench-sahara', 1), img('trench-sahara', 2), img('trench-sahara', 3)],
    featured: true,
  },
  {
    id: 'p03',
    slug: 'sviter-dune',
    name: 'Кашемировый свитер Dune',
    category: 'knitwear',
    price: 42000,
    material: 'Кашемир 100%',
    colors: [CREAM, SAND, TAUPE, CHAR],
    sizes: CLOTHING_SIZES,
    description:
      'Мягкий свитер из чистого монгольского кашемира свободного кроя. Тонкая вязка, круглый вырез, спущенная линия плеча.',
    details: ['Чистый кашемир, 12 калибр', 'Свободный крой', 'Круглый вырез', 'Ручная финишная обработка'],
    images: [img('sviter-dune', 1), img('sviter-dune', 2), img('sviter-dune', 3)],
    featured: true,
  },
  {
    id: 'p04',
    slug: 'vodolazka-merino',
    name: 'Водолазка из мериноса',
    category: 'knitwear',
    price: 21000,
    material: 'Шерсть мериноса 100%',
    colors: [MILK, TAUPE, CHAR, CHOC],
    sizes: CLOTHING_SIZES,
    description:
      'Тонкая водолазка из экстратонкой мериносовой шерсти. Облегающий силуэт, который держит форму и не колется.',
    details: ['Экстратонкий меринос 19.5 мкм', 'Облегающий силуэт', 'Высокое горло', 'Машинная стирка в деликатном режиме'],
    images: [img('vodolazka-merino', 1), img('vodolazka-merino', 2), img('vodolazka-merino', 3)],
  },
  {
    id: 'p05',
    slug: 'kardigan-soft',
    name: 'Кардиган Soft',
    category: 'knitwear',
    price: 38000,
    material: 'Шерсть 70%, кашемир 30%',
    colors: [SAND, CREAM, STONE],
    sizes: CLOTHING_SIZES,
    description:
      'Удлинённый кардиган мягкого объёма с накладными карманами. Тёплый, обволакивающий, на каждый день.',
    details: ['Длина ниже бедра', 'Накладные карманы', 'Перламутровые пуговицы', 'Смесь шерсти и кашемира'],
    images: [img('kardigan-soft', 1), img('kardigan-soft', 2), img('kardigan-soft', 3)],
  },
  {
    id: 'p06',
    slug: 'zhaket-linea',
    name: 'Жакет Linea',
    category: 'tailoring',
    price: 56000,
    material: 'Шерсть 96%, эластан 4%',
    colors: [TAUPE, CHAR, SAND],
    sizes: CLOTHING_SIZES,
    description:
      'Однобортный жакет лаконичного кроя из костюмной шерсти. Структурированное плечо, чистые линии, цвет тёплого таупа.',
    details: ['Однобортная застёжка', 'Полуприлегающий силуэт', 'Подкладка из купро', 'Произведено в Португалии'],
    images: [img('zhaket-linea', 1), img('zhaket-linea', 2), img('zhaket-linea', 3)],
    featured: true,
  },
  {
    id: 'p07',
    slug: 'bryuki-fluid',
    name: 'Брюки Fluid',
    category: 'tailoring',
    price: 32000,
    material: 'Вискоза 65%, шерсть 35%',
    colors: [STONE, CHAR, SAND],
    sizes: CLOTHING_SIZES,
    description:
      'Широкие брюки со стрелками и свободной струящейся посадкой. Высокая талия, длина в пол.',
    details: ['Высокая талия', 'Заутюженные стрелки', 'Боковые карманы', 'Струящаяся ткань'],
    images: [img('bryuki-fluid', 1), img('bryuki-fluid', 2), img('bryuki-fluid', 3)],
  },
  {
    id: 'p08',
    slug: 'zhilet-tailoring',
    name: 'Костюмный жилет',
    category: 'tailoring',
    price: 29000,
    material: 'Шерсть 96%, эластан 4%',
    colors: [TAUPE, CHAR],
    sizes: CLOTHING_SIZES,
    description:
      'Приталенный жилет из костюмной шерсти. Носите соло или в комплекте с жакетом Linea и брюками Fluid.',
    details: ['Приталенный силуэт', 'V-образный вырез', 'Регулировка по спинке', 'Часть костюмной линии'],
    images: [img('zhilet-tailoring', 1), img('zhilet-tailoring', 2), img('zhilet-tailoring', 3)],
  },
  {
    id: 'p09',
    slug: 'bluza-ivory',
    name: 'Шёлковая блуза Ivory',
    category: 'essentials',
    price: 27000,
    material: 'Шёлк 100%',
    colors: [MILK, CREAM, SAND],
    sizes: CLOTHING_SIZES,
    description:
      'Блуза из плотного шёлка-крепдешина с мягко струящимся силуэтом. Тёплый молочный оттенок, потайные пуговицы.',
    details: ['Шёлк-крепдешин', 'Свободный крой', 'Потайная планка', 'Цвет слоновой кости'],
    images: [img('bluza-ivory', 1), img('bluza-ivory', 2), img('bluza-ivory', 3)],
    featured: true,
  },
  {
    id: 'p10',
    slug: 'rubashka-oversize',
    name: 'Рубашка oversize',
    category: 'essentials',
    price: 18000,
    material: 'Хлопок-поплин 100%',
    colors: [MILK, SAND, STONE],
    sizes: CLOTHING_SIZES,
    description:
      'Свободная рубашка из плотного хлопкового поплина. Удлинённая спинка, спущенное плечо, перламутровые пуговицы.',
    details: ['Хлопок-поплин', 'Oversize крой', 'Удлинённая спинка', 'Перламутровые пуговицы'],
    images: [img('rubashka-oversize', 1), img('rubashka-oversize', 2), img('rubashka-oversize', 3)],
  },
  {
    id: 'p11',
    slug: 'plate-slip',
    name: 'Платье-комбинация Slip',
    category: 'essentials',
    price: 34000,
    material: 'Ацетат 70%, шёлк 30%',
    colors: [SAND, TAUPE, CHAR],
    sizes: CLOTHING_SIZES,
    description:
      'Платье-комбинация по косой длины миди. Тонкие бретели, мягко облегающий силуэт, благородный блеск ткани.',
    details: ['Крой по косой', 'Длина миди', 'Регулируемые бретели', 'Деликатный блеск'],
    images: [img('plate-slip', 1), img('plate-slip', 2), img('plate-slip', 3)],
  },
  {
    id: 'p12',
    slug: 'sumka-tote',
    name: 'Кожаная сумка Tote',
    category: 'accessories',
    price: 47000,
    material: 'Натуральная кожа 100%',
    colors: [CAMEL, TAUPE, CHOC],
    sizes: ['One Size'],
    description:
      'Вместительная сумка-тоут из гладкой телячьей кожи растительного дубления. Мягкая структура, минимум фурнитуры.',
    details: ['Кожа растительного дубления', 'Внутренний карман на молнии', 'Длина ручек 60 см', 'Чехол для хранения в комплекте'],
    images: [img('sumka-tote', 1), img('sumka-tote', 2)],
    featured: true,
  },
  {
    id: 'p13',
    slug: 'sharf-cashmere',
    name: 'Кашемировый шарф',
    category: 'accessories',
    price: 16000,
    material: 'Кашемир 100%',
    colors: [CREAM, SAND, TAUPE, CHAR],
    sizes: ['One Size'],
    description:
      'Большой мягкий шарф из двухслойного кашемира. Невесомый и тёплый, с деликатной бахромой по краям.',
    details: ['Двухслойный кашемир', 'Размер 70 × 200 см', 'Аккуратная бахрома', 'Подарочная упаковка'],
    images: [img('sharf-cashmere', 1), img('sharf-cashmere', 2)],
  },
  {
    id: 'p14',
    slug: 'remen-leather',
    name: 'Кожаный ремень',
    category: 'accessories',
    price: 12000,
    material: 'Натуральная кожа 100%',
    colors: [CAMEL, CHOC, CHAR],
    sizes: ['S', 'M', 'L'],
    description:
      'Тонкий ремень из гладкой кожи с матовой латунной пряжкой. Сдержанный акцент к брюкам и платьям.',
    details: ['Гладкая телячья кожа', 'Матовая латунная пряжка', 'Ширина 2.5 см', 'Ручная отделка края'],
    images: [img('remen-leather', 1), img('remen-leather', 2)],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelated(product: Product, limit = 3): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}

export const allColors = Array.from(
  new Map(
    products.flatMap((p) => p.colors).map((c) => [c.name, c]),
  ).values(),
);

export const allSizes = Array.from(
  new Set(products.flatMap((p) => p.sizes)),
).sort((a, b) => {
  const order = ['XS', 'S', 'M', 'L', 'XL', 'One Size'];
  return order.indexOf(a) - order.indexOf(b);
});
