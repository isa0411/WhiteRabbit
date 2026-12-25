import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CATEGORIES, dishesByCategory } from '../data/menu';
import DishCard from '../components/DishCard';
import MapStub from '../components/MapStub';
import {
  IconArrowRight,
  IconCalendar,
  IconChef,
  IconClock,
  IconCloche,
  IconDelivery,
  IconMail,
  IconPanorama,
  IconPhone,
  IconPin,
} from '../components/Icons';
import { RESTAURANT, dishesWord } from '../lib/format';

const TILES = [
  {
    icon: IconCloche,
    title: 'Авторская кухня',
    text: 'Сезонные российские продукты, неожиданные сочетания и безупречная подача от шефа Владимира Мухина.',
  },
  {
    icon: IconPanorama,
    title: 'Панорамный вид',
    text: 'Стеклянный купол и окна в пол: Кремль, высотки и вечерние огни Москвы как на ладони.',
  },
  {
    icon: IconChef,
    title: 'Лучшие повара',
    text: 'Команда White Rabbit — лауреаты главных гастрономических премий и участники мировых рейтингов.',
  },
  {
    icon: IconDelivery,
    title: 'Доставка по Москве',
    text: 'Привезём авторские блюда за 60 минут. Бесплатно при заказе от 2000 ₽.',
  },
];

const SOCIALS = [
  { label: 'TG', href: 'https://t.me/white_rabbit_moscow', title: 'Telegram' },
  { label: 'VK', href: 'https://vk.com/white_rabbit_moscow', title: 'ВКонтакте' },
  { label: 'YT', href: 'https://www.youtube.com/results?search_query=white+rabbit+moscow', title: 'YouTube' },
];

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState(location.state?.category || 'all');

  const scrollToMenu = useCallback(() => {
    const el = document.getElementById('menu');
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 92;
    window.scrollTo({ top, behavior: 'instant' });
  }, []);

  // Переходы из футера/шапки: выбрать категорию и прокрутить к меню
  useEffect(() => {
    const st = location.state;
    if (st?.category || st?.scrollToMenu) {
      if (st.category) setActiveCat(st.category);
      else if (st.scrollToMenu) setActiveCat('all');
      const t = setTimeout(scrollToMenu, 90);
      return () => clearTimeout(t);
    }
  }, [location.key, location.state, scrollToMenu]);

  // Клик по «Меню» в верхней полосе, когда мы уже на главной
  useEffect(() => {
    const handler = () => {
      setActiveCat('all');
      setTimeout(scrollToMenu, 40);
    };
    window.addEventListener('wr:menu', handler);
    return () => window.removeEventListener('wr:menu', handler);
  }, [scrollToMenu]);

  const selectCategory = (id) => {
    setActiveCat(id);
    setTimeout(scrollToMenu, 30);
  };

  const shownCategories = activeCat === 'all' ? CATEGORIES : CATEGORIES.filter((c) => c.id === activeCat);
  const totalDishes = shownCategories.reduce((acc, c) => acc + dishesByCategory(c.id).length, 0);

  return (
    <div className="pb-4">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="pt-8">
        <div className="container-wr">
          <div className="relative h-[668px] overflow-hidden rounded-[34px] border border-white/[0.07] shadow-lift">
            <img
              src="/images/hero.jpg"
              alt="Панорамный зал ресторана White Rabbit на 16 этаже с видом на вечернюю Москву"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/66 to-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/35" />

            {/* Карточка-плашка справа сверху */}
            <div className="absolute right-10 top-10 w-[250px] rounded-3xl border border-white/10 bg-black/45 p-6 backdrop-blur-md">
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-gold">
                Fine dining · $$$$
              </div>
              <div className="mt-3 font-display text-[30px] font-semibold leading-none text-cream">
                16 этаж
              </div>
              <div className="mt-2 text-[13px] leading-relaxed text-cream/70">
                Смоленский пассаж
                <br />
                Панорамный вид на Москву
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-[12.5px] text-cream/80">
                <IconClock size={15} className="text-gold" />
                Сегодня: 12:00–00:00
              </div>
            </div>

            <div className="relative z-10 flex h-full flex-col justify-end p-14 pb-16">
              <div className="eyebrow">Москва · Смоленская площадь, 3</div>
              <h1 className="mt-5 max-w-[860px] font-display text-[64px] font-semibold leading-[1.02] text-cream">
                White Rabbit — авторская кухня{' '}
                <span className="italic text-gold-bright">на высоте 16 этажа</span>.
              </h1>
              <p className="mt-6 max-w-[560px] text-[19px] leading-relaxed text-cream/85">
                Доставка по Москве за 60 минут. Панорамный вид на город, сезонные продукты и
                блюда, ради которых стоит подняться под самую крышу.
              </p>
              <div className="mt-9 flex items-center gap-4">
                <button type="button" onClick={scrollToMenu} className="btn-primary h-[56px] px-9 text-[15.5px]">
                  Заказать еду
                  <IconArrowRight size={19} />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contacts#booking')}
                  className="btn-outline h-[56px] px-9 text-[15.5px]"
                >
                  <IconCalendar size={19} />
                  Забронировать стол
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Меню ─────────────────────────────────────────────────── */}
      <section id="menu" className="container-wr scroll-mt-24 pt-20">
        <div className="flex items-end justify-between gap-8">
          <div>
            <div className="eyebrow">Меню ресторана</div>
            <h2 className="mt-4 max-w-[760px] font-display text-[46px] font-semibold leading-[1.08] text-cream">
              Авторская кухня <span className="italic text-gold">White Rabbit</span>
            </h2>
          </div>
          <p className="max-w-[380px] pb-1.5 text-[14.5px] leading-relaxed text-muted">
            Выберите категорию — или посмотрите всё меню сразу. Все блюда готовим после заказа и
            бережно упаковываем для доставки.
          </p>
        </div>

        {/* Вкладки категорий */}
        <div className="sticky top-[82px] z-30 -mx-8 mt-8 border-b border-white/[0.07] bg-[#121212]/92 px-8 py-4 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3" role="tablist" aria-label="Категории меню">
            <TabButton active={activeCat === 'all'} onClick={() => selectCategory('all')}>
              Всё меню
            </TabButton>
            {CATEGORIES.map((c) => (
              <TabButton key={c.id} active={activeCat === c.id} onClick={() => selectCategory(c.id)}>
                {c.title}
              </TabButton>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-7 text-[12.5px] text-faint">
          <span>
            {activeCat === 'all' ? 'Все категории' : CATEGORIES.find((c) => c.id === activeCat)?.title}
          </span>
          <span>
            {totalDishes} {dishesWord(totalDishes)}
          </span>
        </div>

        {/* Секции категорий */}
        <div className="space-y-16 pt-8">
          {shownCategories.map((c) => {
            const dishes = dishesByCategory(c.id);
            return (
              <div key={c.id} id={`cat-${c.id}`} className="scroll-mt-40">
                <div className="mb-7 flex items-center gap-4">
                  <span className="h-9 w-1 rounded-full bg-gold" />
                  <h3 className="font-display text-[36px] font-semibold leading-none text-cream">
                    {c.title}
                  </h3>
                  <span className="ml-auto text-[12.5px] uppercase tracking-[0.18em] text-faint">
                    {dishes.length} {dishesWord(dishes.length)}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-6">
                  {dishes.map((d) => (
                    <DishCard key={d.id} dish={d} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── О ресторане ──────────────────────────────────────────── */}
      <section id="about" className="container-wr scroll-mt-28 pt-28">
        <div className="grid grid-cols-[1.04fr_1fr] items-center gap-16">
          <div className="relative pb-10">
            <div className="aspect-[4/3.25] overflow-hidden rounded-[32px] border border-white/10 shadow-lift">
              <img
                src="/images/about-interior.jpg"
                alt="Зал ресторана White Rabbit под стеклянным куполом с панорамным видом на Москву"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-0 right-2 w-[250px] rotate-[3deg] overflow-hidden rounded-3xl border-[5px] border-[#121212] shadow-lift">
              <img
                src="/images/about-table.jpg"
                alt="Сервировка стола в ресторане White Rabbit"
                className="h-[168px] w-full object-cover"
              />
            </div>
            <div className="absolute left-6 top-6 rounded-full border border-gold/35 bg-black/55 px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur">
              Смоленский пассаж · 16 этаж
            </div>
          </div>

          <div>
            <div className="eyebrow">О ресторане White Rabbit</div>
            <h2 className="mt-4 font-display text-[46px] font-semibold leading-[1.06] text-cream">
              Панорамный вид, авторская кухня и{' '}
              <span className="italic text-gold">высота 16 этажа</span>
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-muted">
              <p>
                White Rabbit расположен на 16 этаже Смоленского пассажа — под самой крышей
                исторического центра Москвы. Из панорамных окон и стеклянного купола открывается
                вид на Кремль, сталинские высотки и вечерние огни города.
              </p>
              <p>
                Кухней руководит шеф Владимир Мухин: авторские блюда из сезонных российских
                продуктов, знакомые вкусы в неожиданных сочетаниях и безупречная подача. Каждое
                блюдо — маленькая история, которую хочется повторить.
              </p>
              <p>
                Мы принимаем гостей каждый день с 12:00 до 00:00, а по пятницам и субботам — до
                02:00. Любимые блюда можно заказать с доставкой по Москве за 60 минут.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-8 border-t border-white/[0.08] pt-7">
              <div>
                <div className="font-display text-[34px] font-semibold leading-none text-gold-bright">16</div>
                <div className="mt-1.5 text-[11.5px] uppercase tracking-[0.16em] text-faint">этаж</div>
              </div>
              <div className="h-10 w-px bg-white/10" />
              <div>
                <div className="font-display text-[34px] font-semibold leading-none text-gold-bright">60</div>
                <div className="mt-1.5 text-[11.5px] uppercase tracking-[0.16em] text-faint">минут доставка</div>
              </div>
              <div className="h-10 w-px bg-white/10" />
              <div>
                <div className="font-display text-[34px] font-semibold leading-none text-gold-bright">12–00</div>
                <div className="mt-1.5 text-[11.5px] uppercase tracking-[0.16em] text-faint">работаем ежедневно</div>
              </div>
            </div>
            <p className="mt-6 font-display text-[19px] italic text-cream/80">
              «Мы хотим, чтобы вкус запоминался так же, как и вид из окна».
              <span className="mt-1 block text-[12px] font-sans not-italic uppercase tracking-[0.18em] text-gold">
                Владимир Мухин · бренд-шеф White Rabbit
              </span>
            </p>
          </div>
        </div>

        {/* 4 плитки преимуществ */}
        <div className="relative mt-24 overflow-hidden rounded-[32px] border border-white/[0.07]">
          <img
            src="/images/about-table.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0C0C0C]/90" />
          <div className="relative grid grid-cols-4 gap-6 p-8">
            {TILES.map((t) => (
              <div
                key={t.title}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:bg-white/[0.08]"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold">
                  <t.icon size={27} />
                </span>
                <h3 className="mt-6 font-display text-[25px] font-semibold leading-tight text-cream">
                  {t.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-cream/65">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Контакты ─────────────────────────────────────────────── */}
      <section id="contacts" className="container-wr scroll-mt-28 pt-28">
        <div className="card grid grid-cols-[0.92fr_1.08fr] overflow-hidden">
          <div className="flex flex-col p-12">
            <div className="eyebrow">Контакты</div>
            <h2 className="mt-4 font-display text-[44px] font-semibold leading-[1.06] text-cream">
              Ждём вас на <span className="italic text-gold">16 этаже</span>
            </h2>
            <p className="mt-4 max-w-[430px] text-[14.5px] leading-relaxed text-muted">
              Поднимитесь на стеклянном лифте Смоленского пассажа — и окажетесь над Москвой.
              Бронируйте стол заранее, особенно на вечер и выходные.
            </p>

            <ul className="mt-8 space-y-5">
              <ContactRow icon={<IconPin size={19} />} title="Адрес">
                {RESTAURANT.address}
                <br />
                <span className="text-faint">Смоленский пассаж, 16 этаж</span>
              </ContactRow>
              <ContactRow icon={<IconPhone size={19} />} title="Телефон">
                <a href={RESTAURANT.phoneHref} className="transition-colors hover:text-gold">
                  {RESTAURANT.phone}
                </a>
              </ContactRow>
              <ContactRow icon={<IconMail size={19} />} title="Email">
                <a href={`mailto:${RESTAURANT.email}`} className="transition-colors hover:text-gold">
                  {RESTAURANT.email}
                </a>
              </ContactRow>
              <ContactRow icon={<IconClock size={19} />} title="Часы работы">
                Ресторан: 12:00–00:00, пт–сб до 02:00
                <br />
                <span className="text-faint">Доставка: 12:00–23:00</span>
              </ContactRow>
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/contacts#booking" className="btn-primary">
                <IconCalendar size={18} />
                Забронировать стол
              </Link>
              <a href={RESTAURANT.mapUrl} target="_blank" rel="noreferrer" className="btn-outline">
                <IconPin size={18} />
                Проложить маршрут
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="text-[12px] uppercase tracking-[0.18em] text-faint">Мы в соцсетях</span>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.title}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-[11px] font-bold tracking-wider text-muted transition-all hover:border-gold hover:text-gold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="p-5 pl-0">
            <MapStub height="h-full min-h-[540px]" />
          </div>
        </div>
      </section>
    </div>
  );
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`relative pb-1.5 text-[14px] transition-colors duration-200 ${
        active ? 'font-semibold text-gold' : 'font-medium text-muted hover:text-cream'
      }`}
    >
      {children}
      <span
        className={`absolute -bottom-[17px] left-0 right-0 h-[2px] rounded-full bg-gold transition-opacity duration-200 ${
          active ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </button>
  );
}

function ContactRow({ icon, title, children }) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/[0.07] text-gold">
        {icon}
      </span>
      <div className="text-[14.5px] leading-relaxed text-cream/90">
        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">{title}</div>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  );
}
