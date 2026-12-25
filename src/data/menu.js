const BASE = import.meta.env.BASE_URL;

export const CATEGORIES = [
  { id: 'cold', title: 'Холодные закуски', short: 'Холодные закуски' },
  { id: 'hot', title: 'Горячие закуски', short: 'Горячие закуски' },
  { id: 'meat', title: 'Мясные блюда', short: 'Мясные блюда' },
  { id: 'fish', title: 'Рыбные блюда', short: 'Рыбные блюда' },
  { id: 'dessert', title: 'Авторские десерты', short: 'Десерты' },
  { id: 'signature', title: 'Фирменные блюда', short: 'Фирменные' },
  { id: 'drinks', title: 'Напитки', short: 'Напитки' },
];

export const DISHES = [
  // ── Холодные закуски ──────────────────────────────────────────────
  {
    id: 'tartar',
    category: 'cold',
    name: 'Тартар из мраморной говядины',
    desc: 'Мраморная говядина ручного отбивания, желток перепела, каперсы, трюфельное масло и хрустящий бриошь.',
    weight: 180,
    price: 1490,
    kbju: { protein: 21, fat: 14, carbs: 4, kcal: 235 },
    img: `${BASE}images/tartar.jpg`,
    badge: 'Хит',
  },
  {
    id: 'ceviche',
    category: 'cold',
    name: 'Севиче из сибаса',
    desc: 'Свежий сибас в цитрусовом маринаде с красным луком, авокадо и нотами лайма.',
    weight: 160,
    price: 1290,
    kbju: { protein: 19, fat: 6, carbs: 7, kcal: 165 },
    img: `${BASE}images/ceviche.jpg`,
  },
  {
    id: 'stracciatella',
    category: 'cold',
    name: 'Страчателла с трюфелем',
    desc: 'Нежнейший сыр страчателла, трюфельная паста, томаты конфи и сезонная зелень.',
    weight: 170,
    price: 1190,
    kbju: { protein: 12, fat: 22, carbs: 5, kcal: 270 },
    img: `${BASE}images/stracciatella.jpg`,
    badge: 'Вегетарианское',
  },
  {
    id: 'pate',
    category: 'cold',
    name: 'Паштет из кролика',
    desc: 'Бархатистый паштет из кролика с сельдереем, вишнёвым конфи и хрустящими тостами.',
    weight: 150,
    price: 990,
    kbju: { protein: 16, fat: 24, carbs: 8, kcal: 315 },
    img: `${BASE}images/pate.jpg`,
  },

  // ── Горячие закуски ───────────────────────────────────────────────
  {
    id: 'scallop',
    category: 'hot',
    name: 'Гребешок с цветной капустой и икрой',
    desc: 'Обжаренный морской гребешок, пюре из цветной капусты, икра форели и соус бёр-блан.',
    weight: 165,
    price: 1590,
    kbju: { protein: 24, fat: 12, carbs: 6, kcal: 230 },
    img: `${BASE}images/scallop.jpg`,
    badge: 'Хит',
  },
  {
    id: 'crudo',
    category: 'hot',
    name: 'Крудо из тунца',
    desc: 'Тонко нарезанный тунец, цитрусы, оливковое масло extra virgin и хрустящие овощи.',
    weight: 140,
    price: 1390,
    kbju: { protein: 26, fat: 8, carbs: 6, kcal: 200 },
    img: `${BASE}images/crudo.jpg`,
  },
  {
    id: 'foie-gras',
    category: 'hot',
    name: 'Фуа-гра с яблоком',
    desc: 'Фуа-гра на гриле с карамелизированным яблоком, ягодным соусом и бриошью.',
    weight: 150,
    price: 1890,
    kbju: { protein: 9, fat: 32, carbs: 18, kcal: 400 },
    img: `${BASE}images/foie-gras.jpg`,
  },
  {
    id: 'crab-dumplings',
    category: 'hot',
    name: 'Крабовые пельмени',
    desc: 'Домашние пельмени с камчатским крабом в сливочном соусе с кервелем.',
    weight: 220,
    price: 1290,
    kbju: { protein: 22, fat: 14, carbs: 34, kcal: 350 },
    img: `${BASE}images/crab-dumplings.jpg`,
  },

  // ── Мясные блюда ──────────────────────────────────────────────────
  {
    id: 'duck',
    category: 'meat',
    name: 'Утка с вишней и свеклой',
    desc: 'Утиная грудка, запечённая до розового, вишнёвый соус, печёная свекла и лук.',
    weight: 280,
    price: 2190,
    kbju: { protein: 32, fat: 18, carbs: 22, kcal: 390 },
    img: `${BASE}images/duck.jpg`,
    badge: 'Хит',
  },
  {
    id: 'lamb',
    category: 'meat',
    name: 'Баранина с дымком',
    desc: 'Каре ягнёнка на открытом огне, копчёный баклажан, томаты и мятный йогурт.',
    weight: 300,
    price: 2490,
    kbju: { protein: 34, fat: 24, carbs: 9, kcal: 385 },
    img: `${BASE}images/lamb.jpg`,
  },
  {
    id: 'beef-tenderloin',
    category: 'meat',
    name: 'Вырезка говядины с пюре',
    desc: 'Филе говядины зернового откорма, картофельное пюре с трюфелем и соус жу.',
    weight: 290,
    price: 2690,
    kbju: { protein: 38, fat: 20, carbs: 24, kcal: 430 },
    img: `${BASE}images/beef-tenderloin.jpg`,
  },
  {
    id: 'rabbit-confit',
    category: 'meat',
    name: 'Кролик конфи',
    desc: 'Медленно томлённое бедро кролика, пюре из тыквы, шалфей и соус из белого вина.',
    weight: 270,
    price: 1990,
    kbju: { protein: 36, fat: 14, carbs: 16, kcal: 335 },
    img: `${BASE}images/rabbit-confit.jpg`,
  },

  // ── Рыбные блюда ──────────────────────────────────────────────────
  {
    id: 'sea-bass',
    category: 'fish',
    name: 'Сибас в соли',
    desc: 'Целый сибас, запечённый в морской соли, с лимоном, фенхелем и оливковым маслом.',
    weight: 420,
    price: 2290,
    kbju: { protein: 42, fat: 12, carbs: 3, kcal: 290 },
    img: `${BASE}images/sea-bass.jpg`,
    badge: 'Хит',
  },
  {
    id: 'black-cod',
    category: 'fish',
    name: 'Чёрная треска мисо',
    desc: 'Филе чёрной трески в глазури из белого мисо с кунжутом и зелёным луком.',
    weight: 210,
    price: 2390,
    kbju: { protein: 34, fat: 16, carbs: 12, kcal: 325 },
    img: `${BASE}images/black-cod.jpg`,
  },
  {
    id: 'salmon',
    category: 'fish',
    name: 'Лосось с берблан',
    desc: 'Стейк лосося на коже, крем из цветной капусты с берблан, шпинат и соус бер-блан.',
    weight: 230,
    price: 1790,
    kbju: { protein: 32, fat: 22, carbs: 8, kcal: 350 },
    img: `${BASE}images/salmon.jpg`,
  },

  // ── Авторские десерты ─────────────────────────────────────────────
  {
    id: 'red-riding-hood',
    category: 'dessert',
    name: '«Красная шапочка»',
    desc: 'Авторский десерт: мусс из малины, бисквит, свежая малина и золотая пыль.',
    weight: 140,
    price: 790,
    kbju: { protein: 5, fat: 16, carbs: 30, kcal: 285 },
    img: `${BASE}images/red-riding-hood.jpg`,
    badge: 'Хит',
  },
  {
    id: 'honey-cake',
    category: 'dessert',
    name: 'Медовик с облепихой',
    desc: 'Классический медовик с кремом из облепихи и хрустящими медовыми коржами.',
    weight: 160,
    price: 690,
    kbju: { protein: 6, fat: 22, carbs: 42, kcal: 390 },
    img: `${BASE}images/honey-cake.jpg`,
  },
  {
    id: 'pear-tart',
    category: 'dessert',
    name: 'Тарт с грушей',
    desc: 'Тёплый тарт с карамелизированной грушей, миндальным кремом и ванильным мороженым.',
    weight: 150,
    price: 690,
    kbju: { protein: 5, fat: 18, carbs: 38, kcal: 330 },
    img: `${BASE}images/pear-tart.jpg`,
  },
  {
    id: 'fondant',
    category: 'dessert',
    name: 'Фондан с солёной карамелью',
    desc: 'Тёплый шоколадный фондан с жидким центром и солёной карамелью.',
    weight: 130,
    price: 790,
    kbju: { protein: 7, fat: 20, carbs: 40, kcal: 365 },
    img: `${BASE}images/fondant.jpg`,
  },

  // ── Фирменные блюда ───────────────────────────────────────────────
  {
    id: 'crab-salad',
    category: 'signature',
    name: 'Зелёный салат с камчатским крабом',
    desc: 'Салат с крабом, авокадо, томатами черри и цитрусовой заправкой.',
    weight: 210,
    price: 1590,
    kbju: { protein: 18, fat: 14, carbs: 9, kcal: 235 },
    img: `${BASE}images/olivier.jpg`,
    badge: 'Фирменное',
  },
  {
    id: 'smelt',
    category: 'signature',
    name: 'Копчёная корюшка с картофельным муссом',
    desc: 'Корюшка холодного копчения, нежный картофельный мусс и огуречный соус.',
    weight: 180,
    price: 1290,
    kbju: { protein: 22, fat: 16, carbs: 18, kcal: 305 },
    img: `${BASE}images/smelt.jpg`,
  },
  {
    id: 'shchi',
    category: 'signature',
    name: 'Щи с копчёной уткой',
    desc: 'Наваристые щи на копчёной утке со сметаной и пирожком из печи.',
    weight: 320,
    price: 890,
    kbju: { protein: 14, fat: 18, carbs: 20, kcal: 300 },
    img: `${BASE}images/shchi.jpg`,
  },
  {
    id: 'veal-cheeks',
    category: 'signature',
    name: 'Щёчки телёнка с трюфельным пюре',
    desc: 'Томлёные щёчки телёнка, трюфельное пюре, глазированная морковь и соус из портвейна.',
    weight: 260,
    price: 1890,
    kbju: { protein: 34, fat: 16, carbs: 20, kcal: 365 },
    img: `${BASE}images/veal-cheeks.jpg`,
  },

  // ── Напитки ───────────────────────────────────────────────────────
  {
    id: 'lemonade',
    category: 'drinks',
    name: 'Лимонад «Белый кролик»',
    desc: 'Авторский лимонад на облепихе с тимьяном и соком лайма.',
    weight: 400,
    unit: 'мл',
    price: 490,
    kbju: { protein: 0, fat: 0, carbs: 24, kcal: 95 },
    img: `${BASE}images/lemonade.jpg`,
    badge: 'Безалкогольный',
  },
  {
    id: 'mocktail',
    category: 'drinks',
    name: 'Коктейль «Московский закат»',
    desc: 'Безалкогольный коктейль: клюква, грейпфрут, розмарин и содовая.',
    weight: 350,
    unit: 'мл',
    price: 590,
    kbju: { protein: 0, fat: 0, carbs: 18, kcal: 70 },
    img: `${BASE}images/mocktail.jpg`,
    badge: 'Безалкогольный',
  },
  {
    id: 'tea',
    category: 'drinks',
    name: 'Чай «Граф Орлов» с чабрецом',
    desc: 'Чёрный чай с бергамотом, чабрецом и мёдом. Подаётся чайником.',
    weight: 600,
    unit: 'мл',
    price: 450,
    kbju: { protein: 0, fat: 0, carbs: 2, kcal: 5 },
    img: `${BASE}images/tea.jpg`,
  },
  {
    id: 'coffee',
    category: 'drinks',
    name: 'Кофе фильтр White Rabbit',
    desc: 'Авторская обжарка: спелые ягоды, тёмный шоколад и карамель.',
    weight: 200,
    unit: 'мл',
    price: 390,
    kbju: { protein: 0, fat: 0, carbs: 3, kcal: 10 },
    img: `${BASE}images/coffee.jpg`,
  },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
export const getDish = (id) => DISHES.find((d) => d.id === id);
export const dishesByCategory = (cat) => DISHES.filter((d) => d.category === cat);
export const formatWeight = (dish) => `${dish.weight} ${dish.unit || 'г'}`;

/** Похожие / дополняющие блюда для блока «С этим товаром покупают» */
export function getPairings(dishId) {
  const dish = getDish(dishId);
  if (!dish) return DISHES.slice(0, 4);
  const others = DISHES.filter((d) => d.id !== dishId);
  const priority = ['Хит', 'Фирменное'];
  const score = (d) => {
    let s = 0;
    if (d.category === dish.category) s += 2;
    if (priority.includes(d.badge)) s += 1;
    if (d.category === 'meat' || d.category === 'fish') s += 0.5;
    return s;
  };
  return [...others].sort((a, b) => score(b) - score(a)).slice(0, 4);
}

/** Случайная выборка блюд для апселла в корзине */
export function getUpsell(cartIds, count = 4) {
  const exclude = new Set(cartIds);
  const pool = DISHES.filter((d) => !exclude.has(d.id));
  const preferred = ['dessert', 'drinks', 'cold', 'signature', 'hot'];
  const ranked = [...pool].sort((a, b) => {
    const ai = preferred.indexOf(a.category);
    const bi = preferred.indexOf(b.category);
    return ai - bi;
  });
  // одна позиция из каждой категории, начиная с десертов и напитков
  const picked = [];
  const usedCats = {};
  for (const d of ranked) {
    if (picked.length >= count) break;
    if ((usedCats[d.category] || 0) >= 1) continue;
    picked.push(d);
    usedCats[d.category] = 1;
  }
  for (const d of ranked) {
    if (picked.length >= count) break;
    if (!picked.includes(d)) picked.push(d);
  }
  return picked;
}
