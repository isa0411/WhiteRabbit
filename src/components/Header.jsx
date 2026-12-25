import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { IconArrowRight, IconCart, IconPhone, IconPin } from './Icons';
import { useStore } from '../store';
import { RESTAURANT } from '../lib/format';

const NAV = [
  { to: '/delivery', label: 'Доставка' },
  { to: '/contacts', label: 'Контакты и бронирование' },
  { to: '/profile', label: 'Профиль' },
];

export default function Header() {
  const { cartCount, address, setAddress, toast } = useStore();
  const [addr, setAddr] = useState(address);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setAddr(address);
  }, [address]);

  const submitAddress = (e) => {
    e.preventDefault();
    const value = addr.trim();
    if (value.length < 5) {
      toast('Укажите адрес доставки: улица, дом и квартира', 'error');
      return;
    }
    setAddress(value);
    toast(`Адрес доставки сохранён: ${value}`);
  };

  const goMenu = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      window.dispatchEvent(new CustomEvent('wr:menu'));
    } else {
      navigate('/', { state: { scrollToMenu: true } });
    }
  };

  return (
    <>
      {/* Верхняя информационная полоса */}
      <div className="bg-[#0C0C0C] border-b border-white/[0.05] text-[12.5px] text-muted">
        <div className="container-wr flex items-center justify-between h-10">
          <div className="flex items-center gap-2">
            <IconPin size={14} className="text-gold" />
            <span>Москва, Смоленская площадь, 3 · 16 этаж</span>
            <span className="text-faint">·</span>
            <span>Доставка 12:00–23:00</span>
          </div>
          <nav className="flex items-center gap-7">
            <a href="/" onClick={goMenu} className="transition-colors hover:text-gold">
              Меню
            </a>
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `transition-colors hover:text-gold ${isActive ? 'text-gold' : ''}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Основная шапка */}
      <header className="sticky top-0 z-40 bg-[#121212]/92 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="container-wr flex items-center gap-6 h-[82px]">
          <Logo />

          <form onSubmit={submitAddress} className="relative flex-1 max-w-[380px] ml-4" role="search">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold/80">
              <IconPin size={18} />
            </span>
            <input
              type="text"
              value={addr}
              onChange={(e) => setAddr(e.target.value)}
              placeholder="Введите адрес доставки"
              aria-label="Адрес доставки"
              className="w-full h-12 rounded-full bg-[#1C1C1C] border border-white/[0.08] pl-11 pr-[52px] text-[14px] text-cream placeholder:text-faint outline-none transition-colors focus:border-gold/60 focus:bg-[#202020]"
            />
            <button
              type="submit"
              aria-label="Сохранить адрес доставки"
              title="Сохранить адрес"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-gold/15 text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              <IconArrowRight size={17} />
            </button>
          </form>

          <div className="ml-auto flex items-center gap-6">
            <a href={RESTAURANT.phoneHref} className="group flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-full border border-gold/30 text-gold transition-colors group-hover:border-gold group-hover:bg-gold/10">
                <IconPhone size={18} />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] uppercase tracking-[0.14em] text-faint">
                  Бронь и доставка
                </span>
                <span className="block text-[15px] font-semibold text-cream transition-colors group-hover:text-gold">
                  {RESTAURANT.phone}
                </span>
              </span>
            </a>

            <Link
              to="/cart"
              className="group relative flex items-center gap-3 h-12 pl-5 pr-2.5 rounded-full bg-gold text-ink font-semibold text-[14.5px] shadow-gold transition-all duration-300 hover:bg-gold-bright hover:-translate-y-px"
            >
              <IconCart size={19} />
              <span>Корзина</span>
              <span
                key={cartCount}
                className={`grid place-items-center min-w-[30px] h-8 px-2 rounded-full text-[13px] font-bold animate-pop ${
                  cartCount > 0 ? 'bg-ink text-gold' : 'bg-ink/15 text-ink/70'
                }`}
              >
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
