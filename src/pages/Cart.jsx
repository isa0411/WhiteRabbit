import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useStore } from '../store';
import { getUpsell } from '../data/menu';
import {
  FREE_DELIVERY_FROM,
  dishesWord,
  formatPrice,
  formatWeight,
  positionsWord,
} from '../lib/format';
import Modal from '../components/Modal';
import Stepper from '../components/Stepper';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCart,
  IconCheck,
  IconPlus,
  IconTrash,
} from '../components/Icons';

export default function Cart() {
  const {
    cart,
    cartItems,
    cartCount,
    cartTotal,
    inc,
    dec,
    addToCart,
    removeFromCart,
    toast,
  } = useStore();
  const navigate = useNavigate();
  const [confirmClear, setConfirmClear] = useState(false);

  const isEmpty = cartItems.length === 0;

  if (isEmpty) {
    return (
      <>
        <div className="container-wr pt-10" aria-hidden="true">
          <div className="h-6 w-28 rounded-full bg-white/5" />
          <div className="mt-5 h-14 w-[340px] rounded-2xl bg-white/5" />
          <div className="mt-10 grid grid-cols-[1fr_390px] gap-8">
            <div className="space-y-4">
              <div className="h-[148px] rounded-3xl bg-white/[0.04]" />
              <div className="h-[148px] rounded-3xl bg-white/[0.04]" />
            </div>
            <div className="h-[330px] rounded-[28px] bg-white/[0.04]" />
          </div>
        </div>

        <Modal open onClose={() => navigate('/')} labelledBy="empty-cart-title">
          <div className="text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
              <IconCart size={34} />
            </div>
            <h2
              id="empty-cart-title"
              className="mt-6 font-display text-[40px] font-semibold leading-tight text-cream"
            >
              Корзина пуста
            </h2>
            <p className="mx-auto mt-3 max-w-[380px] text-[14.5px] leading-relaxed text-muted">
              Загляните в меню White Rabbit — там 27 авторских блюд и напитков. Доставим по Москве за
              60 минут, бесплатно при заказе от 2000 ₽.
            </p>
            <button
              type="button"
              onClick={() => navigate('/', { state: { scrollToMenu: true } })}
              className="btn-primary mt-7 w-full"
            >
              Посмотреть меню
              <IconArrowRight size={18} />
            </button>
          </div>
        </Modal>
      </>
    );
  }

  const fee = cartTotal >= FREE_DELIVERY_FROM ? 0 : 300;
  const left = Math.max(0, FREE_DELIVERY_FROM - cartTotal);
  const progress = Math.min(100, Math.round((cartTotal / FREE_DELIVERY_FROM) * 100));
  const upsell = getUpsell(Object.keys(cart), 4);

  return (
    <div className="container-wr pt-9">
      <div className="flex items-end justify-between gap-8">
        <div>
          <div className="eyebrow">Корзина</div>
          <h1 className="mt-4 font-display text-[50px] font-semibold leading-none text-cream">
            Ваш заказ
          </h1>
          <p className="mt-3 text-[14px] text-muted">
            {cartCount} {dishesWord(cartCount)} · {cartItems.length} {positionsWord(cartItems.length)} в корзине
          </p>
        </div>
        <Link to="/" state={{ scrollToMenu: true }} className="btn-soft">
          <IconArrowLeft size={17} />
          Продолжить покупки
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-[1fr_392px] items-start gap-8">
        {/* Список блюд */}
        <div>
          <div className="card divide-y divide-white/[0.06] overflow-hidden">
            {cartItems.map(({ dish, qty, sum }) => (
              <div key={dish.id} className="flex gap-5 p-5">
                <Link
                  to={`/product/${dish.id}`}
                  className="relative h-[118px] w-[150px] shrink-0 overflow-hidden rounded-2xl bg-[#1B1B1B]"
                >
                  <img
                    src={dish.img}
                    alt={dish.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <Link
                        to={`/product/${dish.id}`}
                        className="font-display text-[24px] font-semibold leading-tight text-cream transition-colors hover:text-gold"
                      >
                        {dish.name}
                      </Link>
                      <p className="mt-1 line-clamp-1 text-[13px] text-muted">{dish.desc}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-display text-[27px] font-semibold leading-none text-gold-bright">
                        {formatPrice(sum)}
                      </div>
                      <div className="mt-1.5 text-[12px] text-faint">
                        {qty} × {formatPrice(dish.price)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-4 pt-4">
                    <div className="flex items-center gap-4">
                      <div className="w-[146px]">
                        <Stepper
                          qty={qty}
                          onDec={() => dec(dish.id)}
                          onInc={() => inc(dish.id)}
                          label={`Количество: ${dish.name}`}
                        />
                      </div>
                      <span className="text-[12.5px] text-faint">{formatWeight(dish)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removeFromCart(dish.id);
                        toast(`«${dish.name}» удалено из корзины`, 'info');
                      }}
                      className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-[12.5px] text-faint transition-colors hover:bg-red-400/10 hover:text-red-300"
                    >
                      <IconTrash size={16} />
                      Удалить
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between px-1">
            <span className="text-[12.5px] text-faint">
              Цены указаны в рублях. Состав и вес блюд могут уточняться при подтверждении заказа.
            </span>
            {confirmClear ? (
              <span className="flex items-center gap-3 text-[12.5px]">
                <span className="text-muted">Очистить корзину?</span>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmClear(false);
                    cartItems.forEach((it) => removeFromCart(it.dish.id));
                    toast('Корзина очищена', 'info');
                  }}
                  className="font-semibold text-red-300 hover:text-red-200"
                >
                  Да, очистить
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="text-muted hover:text-cream"
                >
                  Отмена
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="shrink-0 text-[12.5px] text-faint underline-offset-4 transition-colors hover:text-red-300 hover:underline"
              >
                Очистить корзину
              </button>
            )}
          </div>

          {/* Добавить к заказу */}
          <section className="mt-14">
            <div className="flex items-end justify-between">
              <div>
                <div className="eyebrow">Дополните заказ</div>
                <h2 className="mt-3.5 font-display text-[36px] font-semibold leading-tight text-cream">
                  Добавить к заказу
                </h2>
              </div>
              <span className="pb-1 text-[12.5px] text-faint">Десерты и напитки — к столу</span>
            </div>
            <div className="mt-6 grid grid-cols-4 gap-5">
              {upsell.map((d) => {
                const q = cart[d.id] || 0;
                return (
                  <div
                    key={d.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-card transition-colors hover:border-gold/35"
                  >
                    <Link to={`/product/${d.id}`} className="block aspect-[16/10] overflow-hidden">
                      <img
                        src={d.img}
                        alt={d.name}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-4">
                      <Link
                        to={`/product/${d.id}`}
                        className="line-clamp-2 min-h-[44px] font-display text-[19px] font-semibold leading-tight text-cream transition-colors hover:text-gold"
                      >
                        {d.name}
                      </Link>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[11.5px] text-faint">{formatWeight(d)}</span>
                        <span className="font-display text-[21px] font-semibold text-gold-bright">
                          {formatPrice(d.price)}
                        </span>
                      </div>
                      <div className="mt-3">
                        {q > 0 ? (
                          <Stepper
                            qty={q}
                            onDec={() => dec(d.id)}
                            onInc={() => inc(d.id)}
                            label={`Количество: ${d.name}`}
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(d.id, 1);
                              toast(`«${d.name}» добавлено к заказу`);
                            }}
                            className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-gold/50 bg-gold/[0.06] text-[13px] font-semibold text-gold transition-colors hover:bg-gold hover:text-ink"
                          >
                            <IconPlus size={15} />
                            Добавить
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Итог */}
        <aside className="card sticky top-[106px] p-7">
          <h2 className="font-display text-[30px] font-semibold text-cream">Итог заказа</h2>

          <div className="mt-6 space-y-3.5 text-[14.5px]">
            <div className="flex items-center justify-between">
              <span className="text-muted">Товары ({cartCount})</span>
              <span className="font-medium text-cream">{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Доставка</span>
              <span className={fee === 0 ? 'font-semibold text-gold' : 'font-medium text-cream'}>
                {fee === 0 ? 'Бесплатно' : formatPrice(fee)}
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
            {left > 0 ? (
              <>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-muted">До бесплатной доставки</span>
                  <span className="font-semibold text-gold">{formatPrice(left)}</span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold-dim to-gold-bright transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-faint">
                  Бесплатная доставка при заказе от {formatPrice(FREE_DELIVERY_FROM)}. Добавьте ещё
                  пару позиций — и доставка станет бесплатной.
                </p>
              </>
            ) : (
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                  <IconCheck size={14} />
                </span>
                <p className="text-[12.5px] leading-relaxed text-cream/85">
                  <span className="font-semibold text-gold">Доставка бесплатно</span> — ваш заказ от{' '}
                  {formatPrice(FREE_DELIVERY_FROM)}. Курьер приедет в течение 60 минут.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex items-end justify-between border-t border-white/[0.08] pt-5">
            <span className="pb-1 font-display text-[24px] text-cream">Итого</span>
            <span className="font-display text-[38px] font-semibold leading-none text-gold-bright">
              {formatPrice(cartTotal + fee)}
            </span>
          </div>
          <p className="mt-2 text-[12px] text-faint">
            Самовывоз со Смоленской площади, 3 — всегда бесплатно.
          </p>

          <Link to="/checkout" className="btn-primary mt-6 w-full">
            Оформить заказ
            <IconArrowRight size={18} />
          </Link>
          <Link
            to="/"
            state={{ scrollToMenu: true }}
            className="mt-4 flex items-center justify-center gap-2 text-[13.5px] text-muted transition-colors hover:text-gold"
          >
            <IconArrowLeft size={15} />
            Вернуться в меню
          </Link>
        </aside>
      </div>
    </div>
  );
}
