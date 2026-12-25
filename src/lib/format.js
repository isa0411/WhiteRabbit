export const FREE_DELIVERY_FROM = 2000;
export const DELIVERY_FEE = 300;

export const RESTAURANT = {
  name: 'White Rabbit',
  address: 'Москва, Смоленская площадь, 3, 16 этаж',
  addressFull: 'Москва, Смоленская площадь, 3, 16 этаж (Смоленский пассаж)',
  phone: '+7 (495) 995-99-99',
  phoneHref: 'tel:+74959959999',
  email: 'info@wrf.su',
  hours: '12:00–00:00, пт–сб до 02:00',
  deliveryHours: '12:00–23:00',
  mapUrl:
    'https://yandex.ru/maps/?text=' +
    encodeURIComponent('Москва, Смоленская площадь, 3, Смоленский пассаж'),
};

const priceFmt = new Intl.NumberFormat('ru-RU');

export function formatPrice(value) {
  return `${priceFmt.format(Math.round(value))} ₽`;
}

export function plural(n, one, few, many) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export function dishesWord(n) {
  return plural(n, 'блюдо', 'блюда', 'блюд');
}

export function itemsWord(n) {
  return plural(n, 'товар', 'товара', 'товаров');
}

export function guestsWord(n) {
  return plural(n, 'гость', 'гостя', 'гостей');
}

export function positionsWord(n) {
  return plural(n, 'позиция', 'позиции', 'позиций');
}

/** Оставляет только цифры */
export const digitsOf = (v) => String(v || '').replace(/\D/g, '');

/** Форматирует российский номер: +7 (999) 123-45-67 */
export function formatPhone(value) {
  let d = digitsOf(value);
  if (!d) return '';
  if (d[0] === '8') d = '7' + d.slice(1);
  if (d[0] !== '7') d = '7' + d;
  d = d.slice(0, 11);
  const p = d.slice(1);
  let out = '+7';
  if (p.length > 0) out += ` (${p.slice(0, 3)}`;
  if (p.length >= 3) out += ')';
  if (p.length > 3) out += ` ${p.slice(3, 6)}`;
  if (p.length > 6) out += `-${p.slice(6, 8)}`;
  if (p.length > 8) out += `-${p.slice(8, 10)}`;
  return out;
}

export const isPhoneValid = (value) => digitsOf(value).length === 11;

export const formatWeight = (dish) => `${dish.weight} ${dish.unit || 'г'}`;

export function formatDate(iso, withTime = false) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const date = d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  if (!withTime) return date;
  const time = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  return `${date}, ${time}`;
}

export function formatBookingDate(ymd) {
  if (!ymd) return '';
  const [y, m, d] = ymd.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function deliveryFeeFor(method, subtotal) {
  if (method === 'pickup') return 0;
  return subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
}

export const PAYMENT_LABELS = {
  online: 'Онлайн оплата',
  courier_card: 'Курьеру картой',
  cash: 'Наличными',
};

export const CALL_LABELS = {
  call: 'Позвонить',
  call_hour: 'Позвонить за час',
  no_call: 'Не звонить',
};
