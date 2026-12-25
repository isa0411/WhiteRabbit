import { Link } from 'react-router-dom';
import { IconRabbit } from './Icons';

export default function Logo({ compact = false, to = '/' }) {
  return (
    <Link to={to} className="group flex items-center gap-3 shrink-0" aria-label="White Rabbit — на главную">
      <span className="relative grid place-items-center w-11 h-11 rounded-full border border-gold/50 text-gold transition-colors duration-300 group-hover:border-gold group-hover:text-gold-bright">
        <IconRabbit size={28} />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[23px] font-semibold tracking-[0.16em] text-cream whitespace-nowrap">
          WHITE RABBIT
        </span>
        {!compact && (
          <span className="mt-1 block text-[9.5px] font-medium uppercase tracking-[0.34em] text-gold/80">
            ресторан · 16 этаж
          </span>
        )}
      </span>
    </Link>
  );
}
