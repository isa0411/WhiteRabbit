import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import {
  CALL_LABELS,
  DELIVERY_FEE,
  FREE_DELIVERY_FROM,
  PAYMENT_LABELS,
  RESTAURANT,
  digitsOf,
  formatPhone,
  formatPrice,
  formatWeight,
  isPhoneValid,
  itemsWord,
} from '../lib/format';
import Stepper from '../components/Stepper';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconClock,
  IconDelivery,
  IconInfo,
  IconPin,
  IconShield,
  IconUsers,
} from '../components/Icons';

const PAYMENTS = [
  { id: 'online', title: 'Онлайн оплата', sub: 'Visa, MasterCard и МИР на сайте' },
  { id: 'courier_card', title: 'Курьеру картой', sub: 'Терминал при получении' },
  { id: 'cash', title: 'Наличными', sub: 'Курьеру при получении' },
];

const CALLS = [
  { id: 'call', title: 'Позвонить', sub: 'Курьер позвонит у двери' },
  { id: 'call_hour', title: 'Позвонить за час', sub: 'Предупредит о приезде заранее' },
  { id: 'no_call', title: 'Не звонить', sub: 'Без звонков и сообщений' },
];

export default function Checkout() {
  const { cartItems, cartCount, cartTotal, profile, placeOrder, toast } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: profile.name || '',
    phone: profile.phone || '',
    method: 'delivery',
    street: '',
    house: '',
    flat: '',
    entrance: '',
    floor: '',
    comment: '',
    payment: 'online',
    cashChange: '',
    timing: 'asap',
    time: '19:00',
    persons: 2,
    call: 'call_hour',
  });
  const [errors, setErrors] = useState({});

  const fee = form.method === 'pickup' || cartTotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const total = cartTotal + fee;
  const left = Math.max(0, FREE_DELIVERY_FROM - cartTotal);

  const changeDigits = digitsOf(form.cashChange);
  const changeValue = changeDigits ? Number(changeDigits) : 0;

  const summary = useMemo(() => ({ fee, total }), [fee, total]);

  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Укажите имя (минимум 2 символа)';
    if (!isPhoneValid(form.phone)) e.phone = 'Введите телефон в формате +7 (999) 123-45-67';

    if (form.method === 'delivery') {
      if (form.street.trim().length < 3) e.street = 'Укажите улицу';
      if (!form.house.trim()) e.house = 'Укажите дом';
      if (!form.flat.trim()) e.flat = 'Укажите квартиру или офис';
      if (form.entrance.trim() && !/^\d+[а-яa-z]?$/i.test(form.entrance.trim()))
        e.entrance = 'Номер подъезда — цифрой';
      if (form.floor.trim() && !/^-?\d+$/i.test(form.floor.trim())) e.floor = 'Этаж — числом';
    }

    if (form.payment === 'cash' && changeDigits) {
      if (changeValue < total)
        e.cashChange = `Сдача меньше суммы заказа (${formatPrice(total)})`;
    }

    if (form.timing === 'time') {
      if (!form.time) e.time = 'Укажите время';
      else {
        const [h, m] = form.time.split(':').map(Number);
        const mins = h * 60 + m;
        const max = form.method === 'pickup' ? 23 * 60 + 30 : 23 * 60;
        if (mins < 12 * 60 || mins > max) {
          e.time =
            form.method === 'pickup'
              ? 'Ресторан принимает заказы на самовывоз с 12:00 до 23:30'
              : 'Доставка работает с 12:00 до 23:00';
        }
      }
    }
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast('Проверьте, пожалуйста, выделенные поля', 'error');
      setTimeout(() => {
        const el = document.querySelector('[data-invalid="true"]');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      }, 40);
      return;
    }

    const items = cartItems.map(({ dish, qty }) => ({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      qty,
      sum: dish.price * qty,
      img: dish.img,
      weight: formatWeight(dish),
    }));

    const addressStr = [
      form.street.trim(),
      `дом ${form.house.trim()}`,
      `кв./офис ${form.flat.trim()}`,
      form.entrance.trim() ? `подъезд ${form.entrance.trim()}` : '',
      form.floor.trim() ? `этаж ${form.floor.trim()}` : '',
    ]
      .filter(Boolean)
      .join(', ');

    const order = placeOrder({
      items,
      subtotal: cartTotal,
      deliveryFee: summary.fee,
      total: summary.total,
      method: form.method,
      address:
        form.method === 'delivery'
          ? addressStr
          : 'Самовывоз: Москва, Смоленская площадь, 3, 16 этаж',
      comment: form.comment.trim(),
      payment: form.payment,
      paymentLabel: PAYMENT_LABELS[form.payment],
      cashChange: form.payment === 'cash' && changeDigits ? changeValue : null,
      timingLabel: form.timing === 'asap' ? 'Ближайшее время' : `Назначено на ${form.time}`,
      timing: form.timing,
      time: form.timing === 'time' ? form.time : null,
      persons: form.persons,
      call: form.call,
      callLabel: CALL_LABELS[form.call],
      customer: { name: form.name.trim(), phone: form.phone },
    });

    toast('Заказ оформлен! Данные сохранены в профиле');
    navigate('/profile', { state: { successOrder: order } });
  };

  return (
    <div className="container-wr pt-9">
      <div className="flex items-end justify-between gap-8">
        <div>
          <div className="eyebrow">Шаг 2 из 3</div>
          <h1 className="mt-4 font-display text-[50px] font-semibold leading-none text-cream">
            Оформление заказа
          </h1>
        </div>
        <div className="mb-1 flex items-center gap-3 text-[12.5px]">
          <Link to="/cart" className="flex items-center gap-2 text-muted transition-colors hover:text-gold">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gold/20 font-semibold text-gold">
              1
            </span>
            Корзина
          </Link>
          <span className="h-px w-8 bg-white/15" />
          <span className="flex items-center gap-2 font-semibold text-gold">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gold text-ink">2</span>
            Оформление
          </span>
          <span className="h-px w-8 bg-white/15" />
          <span className="flex items-center gap-2 text-faint">
            <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15">
              3
            </span>
            Готово
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-[1fr_400px] items-start gap-8">
        <div className="space-y-6">
          {/* 01 Контакты */}
          <section className="card p-8">
            <SectionHead num="01" title="Контактная информация" sub="Куда позвонить, чтобы подтвердить заказ" />
            <div className="mt-7 grid grid-cols-2 gap-5">
              <div data-invalid={Boolean(errors.name)}>
                <label className="field-label" htmlFor="co-name">
                  Имя <Req />
                </label>
                <input
                  id="co-name"
                  type="text"
                  autoComplete="given-name"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="Например, Анна"
                  className={`field ${errors.name ? 'field-invalid' : ''}`}
                />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>
              <div>
                <label className="field-label" htmlFor="co-phone">
                  Телефон <Req />
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => set('phone', formatPhone(e.target.value))}
                  onFocus={() => !form.phone && set('phone', '+7 (')}
                  placeholder="+7 (___) ___-__-__"
                  className={`field ${errors.phone ? 'field-invalid' : ''}`}
                />
                {errors.phone && <p className="field-error">{errors.phone}</p>}
              </div>
            </div>
          </section>

          {/* 02 Получение */}
          <section className="card p-8">
            <SectionHead num="02" title="Получение заказа" sub="Доставим по Москве или приготовим к вашему приезду" />
            <div className="mt-7 grid grid-cols-2 gap-4">
              <ChoiceCard
                active={form.method === 'delivery'}
                onClick={() => set('method', 'delivery')}
                icon={<IconDelivery size={24} />}
                title="Доставка"
                sub={`По Москве за 60 минут · бесплатно от ${formatPrice(FREE_DELIVERY_FROM)}`}
              />
              <ChoiceCard
                active={form.method === 'pickup'}
                onClick={() => set('method', 'pickup')}
                icon={<IconPin size={24} />}
                title="Самовывоз"
                sub="Смоленская площадь, 3, 16 этаж · бесплатно"
              />
            </div>

            {form.method === 'pickup' ? (
              <div className="mt-6 flex items-start gap-4 rounded-2xl border border-gold/25 bg-gold/[0.06] p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold">
                  <IconPin size={20} />
                </span>
                <div className="text-[14px] leading-relaxed text-cream/85">
                  <div className="font-semibold text-cream">Забрать по адресу: {RESTAURANT.addressFull}</div>
                  <div className="mt-1 text-[13px] text-muted">
                    Заказ будет готов примерно через 40 минут. Ресторан работает с 12:00 до 00:00
                    (пт–сб до 02:00). Скажите администратору номер заказа.
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-7 grid grid-cols-2 gap-5">
                <div className="col-span-2" data-invalid={Boolean(errors.street)}>
                  <label className="field-label" htmlFor="co-street">
                    Улица <Req />
                  </label>
                  <input
                    id="co-street"
                    type="text"
                    value={form.street}
                    onChange={(e) => set('street', e.target.value)}
                    placeholder="Например, улица Арбат"
                    className={`field ${errors.street ? 'field-invalid' : ''}`}
                  />
                  {errors.street && <p className="field-error">{errors.street}</p>}
                </div>
                <div data-invalid={Boolean(errors.house)}>
                  <label className="field-label" htmlFor="co-house">
                    Дом <Req />
                  </label>
                  <input
                    id="co-house"
                    type="text"
                    value={form.house}
                    onChange={(e) => set('house', e.target.value)}
                    placeholder="12, корп. 1"
                    className={`field ${errors.house ? 'field-invalid' : ''}`}
                  />
                  {errors.house && <p className="field-error">{errors.house}</p>}
                </div>
                <div data-invalid={Boolean(errors.flat)}>
                  <label className="field-label" htmlFor="co-flat">
                    Квартира / офис <Req />
                  </label>
                  <input
                    id="co-flat"
                    type="text"
                    value={form.flat}
                    onChange={(e) => set('flat', e.target.value)}
                    placeholder="42"
                    className={`field ${errors.flat ? 'field-invalid' : ''}`}
                  />
                  {errors.flat && <p className="field-error">{errors.flat}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="co-entrance">
                    Подъезд
                  </label>
                  <input
                    id="co-entrance"
                    type="text"
                    value={form.entrance}
                    onChange={(e) => set('entrance', e.target.value)}
                    placeholder="2"
                    className={`field ${errors.entrance ? 'field-invalid' : ''}`}
                  />
                  {errors.entrance && <p className="field-error">{errors.entrance}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="co-floor">
                    Этаж
                  </label>
                  <input
                    id="co-floor"
                    type="text"
                    value={form.floor}
                    onChange={(e) => set('floor', e.target.value)}
                    placeholder="5"
                    className={`field ${errors.floor ? 'field-invalid' : ''}`}
                  />
                  {errors.floor && <p className="field-error">{errors.floor}</p>}
                </div>
                <div className="col-span-2">
                  <label className="field-label" htmlFor="co-comment">
                    Комментарий курьеру
                  </label>
                  <textarea
                    id="co-comment"
                    rows={3}
                    value={form.comment}
                    onChange={(e) => set('comment', e.target.value)}
                    placeholder="Код домофона, как вас найти, пожелания к заказу…"
                    className="field h-auto resize-none py-3.5 leading-relaxed"
                  />
                </div>
              </div>
            )}
          </section>

          {/* 03 Оплата */}
          <section className="card p-8">
            <SectionHead num="03" title="Оплата" sub="Все способы безопасны — выберите удобный" />
            <div className="mt-7 grid grid-cols-3 gap-4">
              {PAYMENTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => set('payment', p.id)}
                  aria-pressed={form.payment === p.id}
                  className={`relative rounded-2xl border p-5 text-left transition-all duration-200 ${
                    form.payment === p.id
                      ? 'border-gold bg-gold/[0.09] shadow-gold'
                      : 'border-white/[0.08] bg-white/[0.02] hover:border-gold/40'
                  }`}
                >
                  <span
                    className={`absolute right-4 top-4 grid h-5 w-5 place-items-center rounded-full border ${
                      form.payment === p.id
                        ? 'border-gold bg-gold text-ink'
                        : 'border-white/20 text-transparent'
                    }`}
                  >
                    <IconCheck size={12} />
                  </span>
                  <span className="block text-[15px] font-semibold text-cream">{p.title}</span>
                  <span className="mt-1.5 block pr-5 text-[12.5px] leading-snug text-muted">{p.sub}</span>
                </button>
              ))}
            </div>

            {form.payment === 'cash' && (
              <div className="mt-6 grid grid-cols-2 items-start gap-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                <div data-invalid={Boolean(errors.cashChange)}>
                  <label className="field-label" htmlFor="co-change">
                    Сдача с
                  </label>
                  <div className="relative">
                    <input
                      id="co-change"
                      type="text"
                      inputMode="numeric"
                      value={changeDigits ? Number(changeDigits).toLocaleString('ru-RU') : ''}
                      onChange={(e) => set('cashChange', digitsOf(e.target.value).slice(0, 7))}
                      placeholder="Например, 5 000"
                      className={`field pr-10 ${errors.cashChange ? 'field-invalid' : ''}`}
                    />
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                      ₽
                    </span>
                  </div>
                  {errors.cashChange ? (
                    <p className="field-error">{errors.cashChange}</p>
                  ) : (
                    <p className="mt-1.5 text-[12px] text-faint">
                      Поле необязательное. У наших курьеров всегда есть разменные деньги.
                    </p>
                  )}
                </div>
                <div className="rounded-xl border border-gold/20 bg-gold/[0.06] px-4 py-3.5 text-[13px] leading-relaxed text-cream/85">
                  {changeDigits && changeValue >= total ? (
                    <>
                      Сумма заказа: <b className="text-cream">{formatPrice(total)}</b>
                      <br />
                      Сдача с {formatPrice(changeValue)}:{' '}
                      <b className="text-gold">{formatPrice(changeValue - total)}</b>
                    </>
                  ) : (
                    <>
                      Сумма к оплате курьеру: <b className="text-gold">{formatPrice(total)}</b>. Если
                      сдача не нужна — просто оставьте поле пустым.
                    </>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* 04 Когда */}
          <section className="card p-8">
            <SectionHead
              num="04"
              title={form.method === 'pickup' ? 'Когда забрать' : 'Когда доставить'}
              sub="Мы готовим сразу после подтверждения заказа"
            />

            <div className="mt-7 grid grid-cols-2 gap-4">
              <ChoiceCard
                active={form.timing === 'asap'}
                onClick={() => set('timing', 'asap')}
                icon={<IconClock size={24} />}
                title="В ближайшее время"
                sub={form.method === 'pickup' ? 'Будет готово через ~40 минут' : 'Курьер приедет в течение 60 минут'}
              />
              <ChoiceCard
                active={form.timing === 'time'}
                onClick={() => set('timing', 'time')}
                icon={<IconCalendar size={24} />}
                title="Назначить время"
                sub={form.method === 'pickup' ? 'Удобное время визита' : 'Удобное время доставки'}
              />
            </div>

            {form.timing === 'time' && (
              <div className="mt-6 flex items-end gap-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                <div className="w-[220px]" data-invalid={Boolean(errors.time)}>
                  <label className="field-label" htmlFor="co-time">
                    Время <Req />
                  </label>
                  <input
                    id="co-time"
                    type="time"
                    value={form.time}
                    min={form.method === 'pickup' ? '12:00' : '12:00'}
                    max={form.method === 'pickup' ? '23:30' : '23:00'}
                    onChange={(e) => set('time', e.target.value)}
                    className={`field ${errors.time ? 'field-invalid' : ''}`}
                  />
                  {errors.time && <p className="field-error">{errors.time}</p>}
                </div>
                <p className="pb-2 text-[13px] leading-relaxed text-muted">
                  {form.method === 'pickup'
                    ? 'Ресторан работает с 12:00 до 00:00 (пт–сб до 02:00). Самовывоз — с 12:00 до 23:30.'
                    : 'Доставка работает с 12:00 до 23:00. Курьер приедет к назначенному времени.'}
                </p>
              </div>
            )}

            <div className="mt-7 grid grid-cols-[auto_1fr] items-center gap-10 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <div>
                <div className="field-label flex items-center gap-2">
                  <IconUsers size={16} className="text-gold" />
                  Кол-во персон
                </div>
                <Stepper
                  size="lg"
                  qty={form.persons}
                  onDec={() => set('persons', Math.max(1, form.persons - 1))}
                  onInc={() => set('persons', Math.min(12, form.persons + 1))}
                  label="Количество персон"
                />
              </div>
              <p className="text-[13px] leading-relaxed text-muted">
                Положим приборы, салфетки и порционные наборы по числу гостей.{' '}
                {form.persons >= 12 ? 'Для компаний от 12 человек позвоните нам — организуем банкет.' : 'Максимум — 12 персон.'}
              </p>
            </div>

            <div className="mt-7">
              <div className="field-label">Ждут ли вас</div>
              <div className="grid grid-cols-3 gap-3">
                {CALLS.map((c) => {
                  const active = form.call === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => set('call', c.id)}
                      aria-pressed={active}
                      className={`rounded-2xl border px-4 py-4 text-left transition-all duration-200 ${
                        active
                          ? 'border-gold/70 bg-gold/[0.08]'
                          : 'border-white/[0.08] bg-white/[0.02] hover:border-gold/35'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-[14px] font-semibold text-cream">
                        <span
                          className={`grid h-4 w-4 place-items-center rounded-full border ${
                            active ? 'border-gold bg-gold text-ink' : 'border-white/25 text-transparent'
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        </span>
                        {c.title}
                      </span>
                      <span className="mt-1.5 block pl-6 text-[12px] leading-snug text-muted">{c.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Итог заказа */}
        <aside className="card sticky top-[106px] p-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[30px] font-semibold text-cream">Ваш заказ</h2>
            <span className="text-[12.5px] text-faint">
              {cartCount} {itemsWord(cartCount)}
            </span>
          </div>

          <div className="no-scrollbar mt-5 max-h-[292px] space-y-3.5 overflow-y-auto pr-1">
            {cartItems.map(({ dish, qty, sum }) => (
              <div key={dish.id} className="flex items-center gap-3">
                <img
                  src={dish.img}
                  alt={dish.name}
                  className="h-[54px] w-[60px] shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="line-clamp-1 text-[13.5px] font-medium text-cream">{dish.name}</div>
                  <div className="mt-0.5 text-[12px] text-faint">
                    {qty} × {formatPrice(dish.price)}
                  </div>
                </div>
                <div className="shrink-0 text-[13.5px] font-semibold text-cream">{formatPrice(sum)}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-5 text-[14px]">
            <div className="flex justify-between">
              <span className="text-muted">Товары</span>
              <span className="font-medium text-cream">{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">
                {form.method === 'pickup' ? 'Самовывоз' : 'Доставка'}
              </span>
              <span className={fee === 0 ? 'font-semibold text-gold' : 'font-medium text-cream'}>
                {form.method === 'pickup' ? 'Бесплатно' : fee === 0 ? 'Бесплатно' : formatPrice(fee)}
              </span>
            </div>
          </div>

          {form.method === 'delivery' && left > 0 && (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-[12.5px] leading-relaxed text-muted">
              <IconInfo size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>
                До бесплатной доставки не хватает{' '}
                <b className="font-semibold text-gold">{formatPrice(left)}</b>. Добавьте блюда в{' '}
                <Link to="/cart" className="text-gold underline-offset-2 hover:underline">
                  корзине
                </Link>
                .
              </span>
            </div>
          )}

          <div className="mt-5 flex items-end justify-between border-t border-white/[0.08] pt-5">
            <span className="pb-1 font-display text-[24px] text-cream">Итого</span>
            <span className="font-display text-[38px] font-semibold leading-none text-gold-bright">
              {formatPrice(total)}
            </span>
          </div>

          <button type="submit" className="btn-primary mt-6 w-full">
            Оформить заказ
            <IconArrowRight size={18} />
          </button>

          <p className="mt-4 flex items-start gap-2 text-[11.5px] leading-relaxed text-faint">
            <IconShield size={15} className="mt-0.5 shrink-0 text-gold/80" />
            Нажимая кнопку, вы соглашаетесь с условиями доставки и обработкой персональных данных.
          </p>

          <Link
            to="/cart"
            className="mt-5 flex items-center justify-center gap-2 text-[13.5px] text-muted transition-colors hover:text-gold"
          >
            <IconArrowLeft size={15} />
            Вернуться в корзину
          </Link>
        </aside>
      </form>
    </div>
  );
}

function Req() {
  return <span className="text-gold">*</span>;
}

function SectionHead({ num, title, sub }) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 font-display text-[26px] font-semibold leading-none text-gold/70">{num}</span>
      <div>
        <h2 className="font-display text-[30px] font-semibold leading-none text-cream">{title}</h2>
        <p className="mt-2 text-[13px] text-muted">{sub}</p>
      </div>
    </div>
  );
}

function ChoiceCard({ active, onClick, icon, title, sub }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200 ${
        active
          ? 'border-gold bg-gold/[0.09] shadow-gold'
          : 'border-white/[0.08] bg-white/[0.02] hover:border-gold/40'
      }`}
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border ${
          active ? 'border-gold/60 bg-gold/15 text-gold' : 'border-white/10 bg-white/[0.03] text-muted'
        }`}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block pr-7 text-[15.5px] font-semibold text-cream">{title}</span>
        <span className="mt-1 block pr-5 text-[12.5px] leading-snug text-muted">{sub}</span>
      </span>
      <span
        className={`absolute right-4 top-4 grid h-5 w-5 place-items-center rounded-full border ${
          active ? 'border-gold bg-gold text-ink' : 'border-white/20 text-transparent'
        }`}
      >
        <IconCheck size={12} />
      </span>
    </button>
  );
}
