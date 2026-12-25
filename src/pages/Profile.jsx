import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import Modal from '../components/Modal';
import {
  IconArrowRight,
  IconCalendar,
  IconCart,
  IconCheck,
  IconCloche,
  IconClock,
  IconPin,
  IconRabbit,
  IconUsers,
} from '../components/Icons';
import {
  formatBookingDate,
  formatDate,
  formatPhone,
  formatPrice,
  isPhoneValid,
} from '../lib/format';

const STATUS_STYLES = {
  accepted: 'border-gold/45 bg-gold/15 text-gold',
  pending: 'border-sky-300/40 bg-sky-400/10 text-sky-200',
};

export default function Profile() {
  const {
    profile,
    saveProfile,
    orders,
    bookings,
    cartCount,
    repeatOrder,
    toast,
  } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const [name, setName] = useState(profile.name || '');
  const [phone, setPhone] = useState(profile.phone || '');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(location.state?.successOrder || null);

  useEffect(() => {
    setName(profile.name || '');
    setPhone(profile.phone || '');
  }, [profile.name, profile.phone]);

  const closeSuccess = () => {
    setSuccess(null);
    if (location.state?.successOrder) {
      navigate('/profile', { replace: true, state: {} });
    }
  };

  const saveProfileData = (e) => {
    e.preventDefault();
    const errs = {};
    if (name.trim().length < 2) errs.name = 'Укажите имя (минимум 2 символа)';
    if (!isPhoneValid(phone)) errs.phone = 'Введите телефон в формате +7 (999) 123-45-67';
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast('Проверьте, пожалуйста, имя и телефон', 'error');
      return;
    }
    saveProfile({ name: name.trim(), phone });
    toast('Данные профиля сохранены');
  };

  const handleRepeat = (order) => {
    const added = repeatOrder(order);
    if (added > 0) {
      toast(`Блюда из заказа ${order.number} добавлены в корзину`);
    } else {
      toast('Не удалось добавить блюда из этого заказа', 'error');
    }
  };

  const ordersTotal = orders.reduce((acc, o) => acc + (o.total || 0), 0);
  const displayName = profile.name?.trim() || 'Гость White Rabbit';

  return (
    <div className="container-wr pt-9">
      <div className="flex items-end justify-between gap-8">
        <div>
          <div className="eyebrow">Профиль</div>
          <h1 className="mt-4 font-display text-[50px] font-semibold leading-none text-cream">
            Личный кабинет
          </h1>
          <p className="mt-3 text-[14px] text-muted">
            Ваши данные, история заказов и бронирования. Всё хранится в этом браузере.
          </p>
        </div>
        <Link to="/" state={{ scrollToMenu: true }} className="btn-primary">
          <IconCloche size={18} />
          Заказать еду
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-[380px_1fr] items-start gap-8">
        {/* Данные клиента */}
        <aside className="space-y-6">
          <div className="card sticky top-[106px] p-7">
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-gold/45 bg-gold/10 text-gold">
                {profile.name?.trim() ? (
                  <span className="font-display text-[30px] font-semibold">
                    {profile.name.trim()[0].toUpperCase()}
                  </span>
                ) : (
                  <IconRabbit size={36} />
                )}
              </span>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">
                  Постоянный гость
                </div>
                <div className="mt-1 truncate font-display text-[26px] font-semibold leading-tight text-cream">
                  {displayName}
                </div>
                {profile.phone && <div className="mt-0.5 text-[12.5px] text-muted">{profile.phone}</div>}
              </div>
            </div>

            <form onSubmit={saveProfileData} noValidate className="mt-7 space-y-5">
              <div>
                <div className="eyebrow">Данные клиента</div>
              </div>
              <div>
                <label className="field-label" htmlFor="pr-name">
                  Имя
                </label>
                <input
                  id="pr-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors((er) => ({ ...er, name: undefined }));
                  }}
                  placeholder="Как к вам обращаться"
                  className={`field ${errors.name ? 'field-invalid' : ''}`}
                />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>
              <div>
                <label className="field-label" htmlFor="pr-phone">
                  Телефон
                </label>
                <input
                  id="pr-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhone(e.target.value));
                    setErrors((er) => ({ ...er, phone: undefined }));
                  }}
                  onFocus={() => !phone && setPhone('+7 (')}
                  placeholder="+7 (___) ___-__-__"
                  className={`field ${errors.phone ? 'field-invalid' : ''}`}
                />
                {errors.phone && <p className="field-error">{errors.phone}</p>}
              </div>
              <button type="submit" className="btn-primary w-full">
                Сохранить данные
              </button>
            </form>

            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/[0.07] pt-6 text-center">
              <div>
                <div className="font-display text-[28px] font-semibold leading-none text-gold-bright">
                  {orders.length}
                </div>
                <div className="mt-1.5 text-[10.5px] uppercase tracking-[0.14em] text-faint">заказов</div>
              </div>
              <div>
                <div className="font-display text-[28px] font-semibold leading-none text-gold-bright">
                  {ordersTotal > 0 ? `${Math.round(ordersTotal / 1000)}к` : '0'}
                </div>
                <div className="mt-1.5 text-[10.5px] uppercase tracking-[0.14em] text-faint">сумма, ₽</div>
              </div>
              <div>
                <div className="font-display text-[28px] font-semibold leading-none text-gold-bright">
                  {bookings.length}
                </div>
                <div className="mt-1.5 text-[10.5px] uppercase tracking-[0.14em] text-faint">броней</div>
              </div>
            </div>
          </div>
        </aside>

        {/* История заказов и бронирования */}
        <div className="space-y-12">
          <section>
            <div className="flex items-end justify-between gap-6">
              <div>
                <div className="eyebrow">История заказов</div>
                <h2 className="mt-3.5 font-display text-[38px] font-semibold leading-tight text-cream">
                  Заказы White Rabbit
                </h2>
              </div>
              {cartCount > 0 && (
                <Link to="/cart" className="btn-soft">
                  <IconCart size={17} />
                  В корзине: {cartCount}
                </Link>
              )}
            </div>

            {orders.length === 0 ? (
              <div className="card mt-6 flex flex-col items-center px-8 py-16 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full border border-gold/35 bg-gold/[0.08] text-gold">
                  <IconCloche size={34} />
                </span>
                <h3 className="mt-6 font-display text-[34px] font-semibold text-cream">
                  У вас пока нет заказов
                </h3>
                <p className="mt-3 max-w-[420px] text-[14.5px] leading-relaxed text-muted">
                  Выберите блюда из авторского меню — мы приготовим их после подтверждения и
                  доставим по Москве за 60 минут.
                </p>
                <Link to="/" state={{ scrollToMenu: true }} className="btn-primary mt-7">
                  Перейти в меню
                  <IconArrowRight size={18} />
                </Link>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                {orders.map((order) => (
                  <article key={order.id} className="card overflow-hidden">
                    <div className="flex flex-wrap items-center gap-4 border-b border-white/[0.07] px-7 py-5">
                      <div>
                        <div className="font-display text-[28px] font-semibold leading-none text-cream">
                          Заказ №{order.number}
                        </div>
                        <div className="mt-1.5 text-[12.5px] text-faint">
                          {formatDate(order.createdAt, true)}
                        </div>
                      </div>
                      <span
                        className={`ml-auto rounded-full border px-4 py-1.5 text-[12px] font-semibold ${
                          STATUS_STYLES[order.status] || STATUS_STYLES.accepted
                        }`}
                      >
                        {order.statusLabel || 'Принят'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-x-8 gap-y-3.5 px-7 py-6">
                      {order.items.map((it) => (
                        <div key={it.id} className="flex items-center gap-3.5">
                          <img
                            src={it.img}
                            alt={it.name}
                            className="h-[52px] w-[62px] shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="line-clamp-1 text-[14px] font-medium text-cream">
                              {it.name}
                            </div>
                            <div className="mt-0.5 text-[12px] text-faint">
                              {it.qty} × {formatPrice(it.price)}
                              {it.weight ? ` · ${it.weight}` : ''}
                            </div>
                          </div>
                          <div className="shrink-0 text-[14px] font-semibold text-cream">
                            {formatPrice(it.sum ?? it.qty * it.price)}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 border-t border-white/[0.07] px-7 py-5 text-[13px]">
                      <Detail
                        icon={<IconPin size={15} />}
                        label={order.method === 'pickup' ? 'Самовывоз' : 'Доставка'}
                        value={order.address}
                        wide
                      />
                      <Detail
                        icon={<IconClock size={15} />}
                        label="Когда"
                        value={`${order.timingLabel}${order.callLabel ? ` · ${order.callLabel}` : ''}`}
                      />
                      <Detail
                        icon={<IconUsers size={15} />}
                        label="Персоны"
                        value={`${order.persons} · ${order.paymentLabel}${
                          order.cashChange ? ` · сдача с ${formatPrice(order.cashChange)}` : ''
                        }`}
                      />
                      {order.comment && (
                        <Detail
                          icon={<IconCloche size={15} />}
                          label="Комментарий"
                          value={order.comment}
                          wide
                        />
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] bg-white/[0.02] px-7 py-5">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">
                          Сумма заказа
                        </div>
                        <div className="mt-1 flex items-baseline gap-3">
                          <span className="font-display text-[34px] font-semibold leading-none text-gold-bright">
                            {formatPrice(order.total)}
                          </span>
                          <span className="text-[12px] text-faint">
                            доставка:{' '}
                            {order.deliveryFee > 0 ? formatPrice(order.deliveryFee) : 'бесплатно'}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleRepeat(order)}
                          className="btn-primary h-[46px] px-6 text-[13.5px]"
                        >
                          <IconCart size={17} />
                          Повторить заказ
                        </button>
                        <Link to="/cart" className="btn-soft">
                          В корзину
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Мои бронирования */}
          <section>
            <div className="flex items-end justify-between gap-6">
              <div>
                <div className="eyebrow">Бронирования</div>
                <h2 className="mt-3.5 font-display text-[38px] font-semibold leading-tight text-cream">
                  Мои брони стола
                </h2>
              </div>
              <Link to="/contacts#booking" className="btn-soft">
                <IconCalendar size={17} />
                Забронировать стол
              </Link>
            </div>

            {bookings.length === 0 ? (
              <div className="card mt-6 flex items-center gap-5 px-7 py-7">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold">
                  <IconCalendar size={24} />
                </span>
                <div>
                  <h3 className="font-display text-[26px] font-semibold leading-tight text-cream">
                    Броней пока нет
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                    Забронируйте стол на 16 этаже — особенно если планируете ужин в пятницу или
                    субботу.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-5">
                {bookings.map((b) => (
                  <div key={b.id} className="card p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-display text-[28px] font-semibold leading-none text-cream">
                          {formatBookingDate(b.date)} · {b.time}
                        </div>
                        <div className="mt-2 text-[13px] text-muted">
                          {b.guestsLabel} · {b.name}
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-sky-300/40 bg-sky-400/10 px-3.5 py-1.5 text-[11.5px] font-semibold text-sky-200">
                        {b.statusLabel || 'Ожидает подтверждения'}
                      </span>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-[13px] text-muted">
                      <IconPin size={15} className="text-gold" />
                      {b.phone} · Смоленская площадь, 3, 16 этаж
                    </div>
                    {b.wish && (
                      <div className="mt-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-[13px] leading-relaxed text-muted">
                        Пожелания: {b.wish}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Модалка успешного оформления заказа */}
      <Modal open={Boolean(success)} onClose={closeSuccess} labelledBy="order-success-title" maxWidth="max-w-[580px]">
        {success && (
          <div>
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-gold/50 bg-gold/15 text-gold">
                <IconCheck size={30} />
              </span>
              <div>
                <div className="eyebrow">Заказ оформлен</div>
                <h2
                  id="order-success-title"
                  className="mt-2 font-display text-[38px] font-semibold leading-none text-cream"
                >
                  Спасибо! Заказ №{success.number}
                </h2>
              </div>
            </div>

            <p className="mt-6 text-[14.5px] leading-relaxed text-muted">
              {success.method === 'pickup'
                ? 'Заказ принят и уже готовится. Ждём вас по адресу: Москва, Смоленская площадь, 3, 16 этаж — назовите администратору номер заказа.'
                : `Заказ принят и уже готовится. Курьер привезёт его по адресу: ${success.address}.`}{' '}
              Мы сохранили заказ в вашем профиле.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-gold/25 bg-gold/[0.06] p-6 text-[14px]">
              <SuccessRow label="Сумма заказа" value={formatPrice(success.total)} gold />
              <SuccessRow label="Оплата" value={success.paymentLabel} />
              <SuccessRow label="Когда" value={success.timingLabel} />
              <SuccessRow label="Персоны" value={`${success.persons} · ${success.callLabel}`} />
              <SuccessRow label="Статус" value={success.statusLabel || 'Принят'} gold />
            </div>

            <div className="mt-7 flex items-center gap-4">
              <button type="button" onClick={closeSuccess} className="btn-primary flex-1">
                Перейти к заказам
              </button>
              <Link to="/" className="btn-outline" onClick={closeSuccess}>
                На главную
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Detail({ icon, label, value, wide }) {
  return (
    <div className={`flex items-start gap-3 ${wide ? 'col-span-2' : ''}`}>
      <span className="mt-0.5 shrink-0 text-gold/80">{icon}</span>
      <div className="leading-snug">
        <span className="text-faint">{label}: </span>
        <span className="text-cream/90">{value}</span>
      </div>
    </div>
  );
}

function SuccessRow({ label, value, gold }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-muted">{label}</span>
      <span className={`text-right font-medium ${gold ? 'text-gold' : 'text-cream'}`}>{value}</span>
    </div>
  );
}
