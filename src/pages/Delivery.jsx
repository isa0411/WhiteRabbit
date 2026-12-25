import { useState } from 'react';
import { Link } from 'react-router-dom';
import MapStub from '../components/MapStub';
import {
  IconArrowRight,
  IconChevronDown,
  IconCloche,
  IconClock,
  IconDelivery,
  IconPin,
  IconShield,
} from '../components/Icons';
import { FREE_DELIVERY_FROM, RESTAURANT, formatPrice } from '../lib/format';

const FAQ = [
  {
    q: 'У наших курьеров всегда должна быть сдача!',
    a: 'Да, у каждого курьера есть разменные деньги. Если вам удобнее подготовить точную сумму — выберите оплату наличными при оформлении заказа. При желании можно указать, с какой купюры нужна сдача, — курьер подготовится заранее.',
  },
  {
    q: 'Вам что-то не довезли?',
    a: `Проверьте состав заказа при получении. Если чего-то не хватает, позвоните нам по телефону ${RESTAURANT.phone} в течение 24 часов — мы вернём стоимость недостающей позиции или привезём её в ближайшее время за наш счёт.`,
  },
  {
    q: 'Не понравился продукт?',
    a: 'Мы готовим только из свежих продуктов и хотим, чтобы каждое блюдо радовало. Если вкус или качество блюда вам не понравились, сообщите номер заказа по телефону или на почту — мы разберёмся в ситуации, вернём деньги или предложим замену.',
  },
  {
    q: 'Если появились замечания',
    a: `Напишите нам на ${RESTAURANT.email} или позвоните ${RESTAURANT.phone}. Мы читаем обратную связь каждый день с 12:00 до 23:00 и отвечаем в течение 24 часов. Каждое замечание помогает нам готовить лучше.`,
  },
  {
    q: 'Оплата Visa, MasterCard и МИР',
    a: 'Принимаем банковские карты Visa, MasterCard и МИР онлайн на сайте, а также картой через терминал курьера или наличными при получении заказа. Все онлайн-платежи защищены.',
  },
  {
    q: 'Реквизиты',
    a: `White Rabbit — ресторан авторской кухни: ${RESTAURANT.addressFull}. Реквизиты для договоров, корпоративных заказов и оплаты по счёту предоставляем по запросу на ${RESTAURANT.email}.`,
  },
];

const FACTS = [
  { icon: IconClock, title: 'График работы доставки', value: '12:00–23:00', sub: 'ежедневно, без выходных' },
  { icon: IconCloche, title: 'График работы ресторана', value: '12:00–00:00', sub: 'пятница и суббота — до 02:00' },
  { icon: IconDelivery, title: 'Бесплатная доставка', value: `от ${formatPrice(FREE_DELIVERY_FROM)}`, sub: 'ниже суммы — 300 ₽ по Москве' },
  { icon: IconPin, title: 'Зона доставки', value: 'Москва', sub: 'в пределах МКАД, курьером за 60 минут' },
];

export default function Delivery() {
  const [open, setOpen] = useState(0);

  return (
    <div className="container-wr pt-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[34px] border border-white/[0.07] shadow-lift">
        <img
          src="/images/about-table.jpg"
          alt="Сервированные столы у панорамных окон ресторана White Rabbit"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/70 to-black/30" />
        <div className="relative max-w-[720px] px-14 py-16">
          <div className="eyebrow">Доставка White Rabbit</div>
          <h1 className="mt-5 font-display text-[56px] font-semibold leading-[1.02] text-cream">
            Авторская кухня с 16 этажа — <span className="italic text-gold-bright">у вас дома</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-[16.5px] leading-relaxed text-cream/80">
            Бережно упаковываем каждое блюдо и привозим по Москве за 60 минут. Бесплатно при заказе
            от {formatPrice(FREE_DELIVERY_FROM)}.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <Link to="/" state={{ scrollToMenu: true }} className="btn-primary">
              Заказать еду
              <IconArrowRight size={18} />
            </Link>
            <Link to="/contacts#booking" className="btn-outline">
              Забронировать стол
            </Link>
          </div>
        </div>
      </section>

      {/* Факты */}
      <section className="mt-8 grid grid-cols-4 gap-5">
        {FACTS.map((f) => (
          <div key={f.title} className="card p-6">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold">
              <f.icon size={22} />
            </span>
            <div className="mt-5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-faint">
              {f.title}
            </div>
            <div className="mt-2 font-display text-[34px] font-semibold leading-none text-gold-bright">
              {f.value}
            </div>
            <div className="mt-2.5 text-[13px] leading-snug text-muted">{f.sub}</div>
          </div>
        ))}
      </section>

      {/* Условия + карта зоны */}
      <section className="mt-16 grid grid-cols-[1.02fr_0.98fr] items-start gap-8">
        <div className="card p-8">
          <div className="eyebrow">Условия доставки</div>
          <h2 className="mt-4 font-display text-[40px] font-semibold leading-tight text-cream">
            Всё, что важно знать
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Нажмите на вопрос, чтобы раскрыть подробности. Если не нашли ответ — позвоните нам, мы
            на связи каждый день.
          </p>

          <div className="mt-6 border-t border-white/[0.07]">
            {FAQ.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="border-b border-white/[0.07] last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span
                      className={`font-display text-[22px] font-semibold transition-colors ${
                        isOpen ? 'text-gold' : 'text-faint'
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={`flex-1 font-display text-[25px] font-semibold leading-tight transition-colors ${
                        isOpen ? 'text-gold-bright' : 'text-cream'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-180 border-gold bg-gold text-ink'
                          : 'border-white/15 text-muted'
                      }`}
                    >
                      <IconChevronDown size={17} />
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-[46px] pr-10 text-[14.5px] leading-[1.75] text-muted">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <MapStub variant="zone" height="h-[500px]" />

          <div className="card p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold">
                <IconShield size={21} />
              </span>
              <div>
                <h3 className="font-display text-[26px] font-semibold leading-none text-cream">
                  Как проходит доставка
                </h3>
                <p className="mt-1.5 text-[13px] text-muted">Три шага до вкусного вечера</p>
              </div>
            </div>
            <ol className="mt-6 space-y-4">
              {[
                'Выбираете блюда в меню и оформляете заказ на сайте.',
                'Шеф готовит всё после подтверждения — мы не разогреваем заготовки.',
                'Курьер привозит заказ в термобоксе в течение 60 минут.',
              ].map((step, i) => (
                <li key={step} className="flex gap-4 text-[14px] leading-relaxed text-cream/85">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/15 text-[12px] font-bold text-gold">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-6">
              <Link to="/" state={{ scrollToMenu: true }} className="btn-primary">
                Перейти в меню
                <IconArrowRight size={18} />
              </Link>
              <a href={RESTAURANT.phoneHref} className="btn-link">
                {RESTAURANT.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
