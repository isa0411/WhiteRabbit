import { Link } from 'react-router-dom';
import Logo from './Logo';
import { CATEGORIES } from '../data/menu';
import { RESTAURANT } from '../lib/format';
import { IconClock, IconMail, IconPhone, IconPin } from './Icons';

const SOCIALS = [
  { label: 'TG', title: 'Telegram', href: 'https://t.me/white_rabbit_moscow' },
  { label: 'VK', title: 'ВКонтакте', href: 'https://vk.com/white_rabbit_moscow' },
  { label: 'YT', title: 'YouTube', href: 'https://www.youtube.com/results?search_query=white+rabbit+moscow' },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/[0.06] bg-[#0E0E0E]">
      <div className="container-wr py-16">
        <div className="grid grid-cols-[1.35fr_0.9fr_0.8fr_1.15fr] gap-12">
          <div>
            <Logo />
            <p className="mt-5 max-w-[340px] text-[14px] leading-relaxed text-muted">
              Авторская кухня Владимира Мухина на высоте 16 этажа Смоленского пассажа. Панорамный
              вид на Москву и доставка по городу за 60 минут.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.title}
                  className="grid place-items-center w-10 h-10 rounded-full border border-white/10 text-[11px] font-bold tracking-wider text-muted transition-all hover:border-gold hover:text-gold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Меню</h4>
            <ul className="mt-5 space-y-2.5 text-[14px] text-muted">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link
                    to="/"
                    state={{ category: c.id, scrollToMenu: true }}
                    className="transition-colors hover:text-cream"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Информация
            </h4>
            <ul className="mt-5 space-y-2.5 text-[14px] text-muted">
              <li>
                <Link to="/delivery" className="transition-colors hover:text-cream">
                  Доставка и оплата
                </Link>
              </li>
              <li>
                <Link to="/contacts" className="transition-colors hover:text-cream">
                  Контакты и бронирование
                </Link>
              </li>
              <li>
                <Link to="/profile" className="transition-colors hover:text-cream">
                  Личный кабинет
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-cream">
                  Корзина
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Контакты
            </h4>
            <ul className="mt-5 space-y-3.5 text-[14px] text-muted">
              <li className="flex gap-3">
                <IconPin size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  {RESTAURANT.address}
                  <br />
                  <span className="text-faint">Смоленский пассаж</span>
                </span>
              </li>
              <li className="flex gap-3">
                <IconPhone size={17} className="mt-0.5 shrink-0 text-gold" />
                <a href={RESTAURANT.phoneHref} className="transition-colors hover:text-cream">
                  {RESTAURANT.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <IconMail size={17} className="mt-0.5 shrink-0 text-gold" />
                <a href={`mailto:${RESTAURANT.email}`} className="transition-colors hover:text-cream">
                  {RESTAURANT.email}
                </a>
              </li>
              <li className="flex gap-3">
                <IconClock size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  Ресторан: 12:00–00:00, пт–сб до 02:00
                  <br />
                  <span className="text-faint">Доставка: 12:00–23:00</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-white/[0.06] flex items-center justify-between gap-6 text-[12px] text-faint">
          <span>© 2010–2026 White Rabbit. Все права защищены.</span>
          <span>Смоленская площадь, 3 · 16 этаж · Москва · Fine dining</span>
          <span>Фото интерьера: Wikimedia Commons, CC BY-SA 4.0</span>
        </div>
      </div>
    </footer>
  );
}
