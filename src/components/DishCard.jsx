import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { formatPrice, formatWeight } from '../lib/format';
import { IconCart, IconScale } from './Icons';
import Stepper from './Stepper';

export default function DishCard({ dish }) {
  const { cart, addToCart, inc, dec, toast } = useStore();
  const qty = cart[dish.id] || 0;

  const handleAdd = () => {
    addToCart(dish.id, 1);
    toast(`«${dish.name}» — в корзине`);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift">
      <Link
        to={`/product/${dish.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#1B1B1B]"
        aria-label={dish.name}
      >
        <img
          src={dish.img}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/10" />
        {dish.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink shadow-gold">
            {dish.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link to={`/product/${dish.id}`} className="block">
          <h3 className="font-display text-[23px] font-semibold leading-[1.12] text-cream transition-colors duration-200 group-hover:text-gold-bright">
            {dish.name}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-muted">{dish.desc}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <span className="inline-flex items-center gap-1.5 text-[12.5px] text-faint">
            <IconScale size={15} />
            {formatWeight(dish)}
          </span>
          <span className="font-display text-[27px] font-semibold leading-none text-gold-bright">
            {formatPrice(dish.price)}
          </span>
        </div>

        <div className="mt-4">
          {qty > 0 ? (
            <Stepper
              qty={qty}
              onDec={() => dec(dish.id)}
              onInc={() => inc(dish.id)}
              label={`Количество: ${dish.name}`}
            />
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-gold text-[14.5px] font-semibold text-ink transition-all duration-200 hover:bg-gold-bright hover:shadow-gold active:scale-[0.98]"
            >
              <IconCart size={18} />
              В корзину
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
