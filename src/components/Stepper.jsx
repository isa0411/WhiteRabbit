import { IconMinus, IconPlus } from './Icons';

/**
 * «Крутилка» количества: − qty +
 * size: 'md' (карточки, корзина) | 'lg' (страница товара, оформление)
 */
export default function Stepper({ qty, onDec, onInc, size = 'md', label = 'Количество' }) {
  const lg = size === 'lg';
  const btn = lg ? 'w-12 h-12' : 'w-10 h-10';
  return (
    <div
      className={`inline-flex items-center justify-between rounded-full border border-gold/55 bg-gold/[0.08] ${
        lg ? 'h-14 px-1.5 min-w-[200px]' : 'h-12 px-1 w-full'
      }`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={onDec}
        aria-label="Уменьшить количество"
        className={`grid place-items-center rounded-full ${btn} text-gold transition-colors hover:bg-gold hover:text-ink active:scale-95`}
      >
        <IconMinus size={lg ? 20 : 17} />
      </button>
      <span
        className={`flex-1 text-center font-semibold tabular-nums text-cream ${
          lg ? 'text-[22px] font-display' : 'text-[17px]'
        }`}
        aria-live="polite"
      >
        {qty}
      </span>
      <button
        type="button"
        onClick={onInc}
        aria-label="Увеличить количество"
        className={`grid place-items-center rounded-full ${btn} bg-gold text-ink transition-all hover:bg-gold-bright active:scale-95`}
      >
        <IconPlus size={lg ? 20 : 17} />
      </button>
    </div>
  );
}
