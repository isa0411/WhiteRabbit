import { Link, useNavigate, useParams } from 'react-router-dom';
import { getCategory, getDish, getPairings } from '../data/menu';
import { useStore } from '../store';
import { formatPrice, formatWeight } from '../lib/format';
import DishCard from '../components/DishCard';
import Stepper from '../components/Stepper';
import {
  IconArrowLeft,
  IconCart,
  IconClock,
  IconDelivery,
  IconScale,
  IconShield,
} from '../components/Icons';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart, inc, dec, toast } = useStore();
  const dish = getDish(id);

  if (!dish) {
    return (
      <div className="container-wr flex flex-col items-center justify-center py-36 text-center">
        <div className="eyebrow">Блюдо не найдено</div>
        <h1 className="mt-5 font-display text-[52px] font-semibold text-cream">
          Такого блюда нет в меню
        </h1>
        <p className="mt-4 max-w-[460px] text-[15px] text-muted">
          Возможно, позиция обновилась. Загляните в полное меню White Rabbit — там 27 авторских
          блюд и напитков.
        </p>
        <Link to="/" state={{ scrollToMenu: true }} className="btn-primary mt-8">
          Перейти в меню
        </Link>
      </div>
    );
  }

  const category = getCategory(dish.category);
  const qty = cart[dish.id] || 0;
  const pairings = getPairings(dish.id);

  const handleAdd = () => {
    addToCart(dish.id, 1);
    toast(`«${dish.name}» — в корзине`);
  };

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  const kbju = [
    { label: 'Белки', value: `${dish.kbju.protein} г` },
    { label: 'Жиры', value: `${dish.kbju.fat} г` },
    { label: 'Углеводы', value: `${dish.kbju.carbs} г` },
    { label: 'Ккал', value: dish.kbju.kcal },
    { label: 'Вес', value: formatWeight(dish) },
  ];

  return (
    <div className="container-wr pt-8">
      {/* Навигация */}
      <div className="flex items-center justify-between gap-6">
        <button type="button" onClick={goBack} className="btn-soft">
          <IconArrowLeft size={17} />
          Вернуться назад
        </button>
        <nav className="flex items-center gap-2 text-[12.5px] text-faint" aria-label="Хлебные крошки">
          <Link to="/" className="transition-colors hover:text-gold">
            Главная
          </Link>
          <span>/</span>
          <Link
            to="/"
            state={{ category: dish.category, scrollToMenu: true }}
            className="transition-colors hover:text-gold"
          >
            {category?.title}
          </Link>
          <span>/</span>
          <span className="text-muted">{dish.name}</span>
        </nav>
      </div>

      {/* Карточка товара */}
      <div className="mt-8 grid grid-cols-[1.08fr_1fr] items-start gap-12">
        <div className="sticky top-[106px]">
          <div className="relative aspect-[4/3.2] overflow-hidden rounded-[32px] border border-white/10 bg-card shadow-lift">
            <img src={dish.img} alt={dish.name} className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
            {dish.badge && (
              <span className="absolute left-6 top-6 rounded-full bg-gold px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink shadow-gold">
                {dish.badge}
              </span>
            )}
            <span className="absolute bottom-6 left-6 rounded-full border border-white/15 bg-black/55 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur">
              {category?.title}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-4">
            <Perk icon={<IconDelivery size={18} />} text="Доставка по Москве за 60 минут" />
            <Perk icon={<IconShield size={18} />} text="Бесплатно при заказе от 2000 ₽" />
            <Perk icon={<IconClock size={18} />} text="Готовим после подтверждения заказа" />
          </div>
        </div>

        <div>
          <div className="eyebrow">{category?.title}</div>
          <h1 className="mt-4 font-display text-[54px] font-semibold leading-[1.04] text-cream">
            {dish.name}
          </h1>
          <p className="mt-5 text-[16px] leading-[1.75] text-muted">{dish.desc}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[13px] text-cream/85">
              <IconScale size={16} className="text-gold" />
              Выход: {formatWeight(dish)}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[13px] text-cream/85">
              Подача: {dish.category === 'drinks' ? 'в фирменном стекле' : 'на авторской посуде'}
            </span>
            <span className="rounded-full border border-gold/30 bg-gold/[0.08] px-4 py-2 text-[13px] text-gold">
              Авторская кухня
            </span>
          </div>

          <div className="mt-8 flex items-end justify-between gap-6 rounded-3xl border border-white/[0.07] bg-card p-7">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-faint">Цена</div>
              <div className="mt-1.5 font-display text-[46px] font-semibold leading-none text-gold-bright">
                {formatPrice(dish.price)}
              </div>
            </div>
            <div className="w-[230px]">
              {qty > 0 ? (
                <div>
                  <Stepper
                    size="lg"
                    qty={qty}
                    onDec={() => dec(dish.id)}
                    onInc={() => inc(dish.id)}
                    label={`Количество: ${dish.name}`}
                  />
                  <div className="mt-2 text-center text-[12.5px] text-muted">
                    В корзине на {formatPrice(qty * dish.price)}
                  </div>
                </div>
              ) : (
                <button type="button" onClick={handleAdd} className="btn-primary h-[56px] w-full text-[15.5px]">
                  <IconCart size={19} />
                  В корзину
                </button>
              )}
            </div>
          </div>

          {/* Таблица КБЖУ */}
          <div className="mt-7">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-[28px] font-semibold text-cream">Пищевая ценность</h2>
              <span className="text-[12px] text-faint">на одну порцию</span>
            </div>
            <div className="mt-4 grid grid-cols-5 overflow-hidden rounded-2xl border border-white/[0.07] bg-card">
              {kbju.map((row, i) => (
                <div
                  key={row.label}
                  className={`px-3 py-5 text-center ${i > 0 ? 'border-l border-white/[0.07]' : ''}`}
                >
                  <div className="font-display text-[26px] font-semibold leading-none text-gold-bright">
                    {row.value}
                  </div>
                  <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-faint">
                    {row.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-faint">
              Данные о пищевой ценности рассчитаны для порции указанного веса и могут незначительно
              отличаться в зависимости от сезонных продуктов.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button type="button" onClick={goBack} className="btn-outline">
              <IconArrowLeft size={18} />
              Вернуться назад
            </button>
            <Link
              to="/"
              state={{ category: dish.category, scrollToMenu: true }}
              className="btn-link"
            >
              Смотреть все блюда категории «{category?.title}»
            </Link>
          </div>
        </div>
      </div>

      {/* С этим товаром покупают */}
      <section className="mt-24">
        <div className="flex items-end justify-between gap-8">
          <div>
            <div className="eyebrow">Гости также выбирают</div>
            <h2 className="mt-4 font-display text-[42px] font-semibold leading-tight text-cream">
              С этим товаром <span className="italic text-gold">покупают</span>
            </h2>
          </div>
          <Link to="/" state={{ scrollToMenu: true }} className="btn-link pb-1.5">
            Всё меню
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-4 gap-6">
          {pairings.map((d) => (
            <DishCard key={d.id} dish={d} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Perk({ icon, text }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-card px-4 py-4">
      <span className="mt-0.5 shrink-0 text-gold">{icon}</span>
      <span className="text-[12.5px] leading-snug text-muted">{text}</span>
    </div>
  );
}
