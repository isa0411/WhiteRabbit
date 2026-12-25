import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';
import MapStub from '../components/MapStub';
import {
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
  IconUsers,
} from '../components/Icons';
import {
  RESTAURANT,
  formatBookingDate,
  formatPhone,
  guestsWord,
  isPhoneValid,
  todayISO,
} from '../lib/format';

const TIMES = (() => {
  const out = [];
  for (let m = 12 * 60; m <= 23 * 60; m += 30) {
    const h = String(Math.floor(m / 60)).padStart(2, '0');
    const mm = String(m % 60).padStart(2, '0');
    out.push(`${h}:${mm}`);
  }
  return out;
})();

const GUESTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export default function Contacts() {
  const { profile, addBooking, toast } = useStore();
  const [form, setForm] = useState({
    date: todayISO(),
    time: '19:00',
    guests: '2',
    name: profile.name || '',
    phone: profile.phone || '',
    wish: '',
  });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  const validate = () => {
    const e = {};
    if (!form.date) e.date = 'Выберите дату визита';
    else if (form.date < todayISO()) e.date = 'Дата уже прошла — выберите сегодня или позже';
    if (!form.time) e.time = 'Выберите время';
    if (form.name.trim().length < 2) e.name = 'Укажите имя';
    if (!isPhoneValid(form.phone)) e.phone = 'Введите телефон в формате +7 (999) 123-45-67';
    return e;
  };

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast('Проверьте, пожалуйста, поля формы бронирования', 'error');
      return;
    }
    const booking = addBooking({
      date: form.date,
      time: form.time,
      guests: form.guests,
      guestsLabel: `${form.guests} ${guestsWord(Number(form.guests))}`,
      name: form.name.trim(),
      phone: form.phone,
      wish: form.wish.trim(),
    });
    setDone(booking);
    toast(`Заявка на бронирование отправлена: ${formatBookingDate(form.date)} в ${form.time}`);
    setForm((f) => ({ ...f, wish: '' }));
  };

  return (
    <div className="container-wr pt-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[34px] border border-white/[0.07] shadow-lift">
        <img
          src="/images/moscow-night.jpg"
          alt="Вечерняя Москва — вид с высоты 16 этажа"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
        <div className="relative max-w-[760px] px-14 py-16">
          <div className="eyebrow">Контакты и бронирование</div>
          <h1 className="mt-5 font-display text-[56px] font-semibold leading-[1.02] text-cream">
            White Rabbit <span className="italic text-gold-bright">на Смоленской площади</span>
          </h1>
          <p className="mt-5 max-w-[540px] text-[16.5px] leading-relaxed text-cream/80">
            16 этаж Смоленского пассажа, стеклянный купол и панорама вечерней Москвы. Забронируйте
            стол онлайн — мы перезвоним и подтвердим бронь.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <button type="button" onClick={scrollToBooking} className="btn-primary">
              <IconCalendar size={18} />
              Забронировать стол
            </button>
            <a href={RESTAURANT.mapUrl} target="_blank" rel="noreferrer" className="btn-outline">
              <IconPin size={18} />
              Проложить маршрут
            </a>
          </div>
        </div>
      </section>

      {/* Контактные карточки */}
      <section className="mt-8 grid grid-cols-4 gap-5">
        <InfoCard icon={<IconPin size={21} />} title="Адрес">
          {RESTAURANT.address}
          <span className="mt-1 block text-[12.5px] text-faint">Смоленский пассаж, 16 этаж</span>
        </InfoCard>
        <InfoCard icon={<IconPhone size={21} />} title="Телефон">
          <a href={RESTAURANT.phoneHref} className="transition-colors hover:text-gold">
            {RESTAURANT.phone}
          </a>
          <span className="mt-1 block text-[12.5px] text-faint">Бронирование и доставка</span>
        </InfoCard>
        <InfoCard icon={<IconMail size={21} />} title="Email">
          <a href={`mailto:${RESTAURANT.email}`} className="transition-colors hover:text-gold">
            {RESTAURANT.email}
          </a>
          <span className="mt-1 block text-[12.5px] text-faint">Банкеты и сотрудничество</span>
        </InfoCard>
        <InfoCard icon={<IconClock size={21} />} title="Часы работы">
          12:00–00:00
          <span className="mt-1 block text-[12.5px] text-faint">
            Пятница и суббота — до 02:00. Доставка: 12:00–23:00
          </span>
        </InfoCard>
      </section>

      {/* Карта + форма бронирования */}
      <section className="mt-16 grid grid-cols-[1.02fr_0.98fr] items-start gap-8">
        <div className="space-y-6">
          <MapStub height="h-[470px]" />

          <div className="card p-7">
            <h2 className="font-display text-[30px] font-semibold text-cream">Как добраться</h2>
            <ul className="mt-5 space-y-4">
              {[
                ['На метро', 'Станция «Смоленская» (Арбатско-Покровская и Филевская линии) — 3 минуты пешком до Смоленского пассажа.'],
                ['На лифте', 'Войдите в Смоленский пассаж со стороны Смоленской площади и поднимитесь на стеклянном лифте на 16 этаж.'],
                ['На автомобиле', 'Есть платная парковка в Смоленском пассаже. Встреча гостей — на стойке ресепшн у лифтов.'],
              ].map(([title, text]) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold">
                    <IconArrowRight size={16} />
                  </span>
                  <div className="text-[14px] leading-relaxed text-muted">
                    <span className="font-semibold text-cream">{title}.</span> {text}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Форма бронирования */}
        <div id="booking" className="card scroll-mt-28 p-8">
          {done ? (
            <div>
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/50 bg-gold/15 text-gold">
                  <IconCheck size={26} />
                </span>
                <div>
                  <h2 className="font-display text-[34px] font-semibold leading-none text-cream">
                    Заявка отправлена!
                  </h2>
                  <p className="mt-2 text-[13.5px] text-muted">
                    Мы свяжемся с вами в течение 15 минут, чтобы подтвердить бронь.
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-3 rounded-2xl border border-gold/25 bg-gold/[0.06] p-6 text-[14px]">
                <Row label="Дата" value={formatBookingDate(done.date)} />
                <Row label="Время" value={done.time} />
                <Row label="Гости" value={done.guestsLabel} />
                <Row label="Имя" value={done.name} />
                <Row label="Телефон" value={done.phone} />
                {done.wish && <Row label="Пожелания" value={done.wish} />}
                <Row label="Статус" value="Ожидает подтверждения" gold />
              </div>

              <p className="mt-5 text-[13px] leading-relaxed text-muted">
                Бронь сохранена в вашем профиле. Если планы изменились — просто позвоните нам:{' '}
                <a href={RESTAURANT.phoneHref} className="text-gold hover:text-gold-bright">
                  {RESTAURANT.phone}
                </a>
                .
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button type="button" onClick={() => setDone(null)} className="btn-primary">
                  Забронировать ещё
                </button>
                <Link to="/profile" className="btn-outline">
                  Мои бронирования
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="eyebrow">Бронирование стола</div>
              <h2 className="mt-4 font-display text-[40px] font-semibold leading-tight text-cream">
                Забронировать стол
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                Оставьте заявку — администратор перезвонит, подтвердит время и ответит на вопросы.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-5">
                <div>
                  <label className="field-label" htmlFor="bk-date">
                    Дата <span className="text-gold">*</span>
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    min={todayISO()}
                    value={form.date}
                    onChange={(e) => set('date', e.target.value)}
                    className={`field ${errors.date ? 'field-invalid' : ''}`}
                  />
                  {errors.date && <p className="field-error">{errors.date}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="bk-time">
                    Время <span className="text-gold">*</span>
                  </label>
                  <select
                    id="bk-time"
                    value={form.time}
                    onChange={(e) => set('time', e.target.value)}
                    className={`field appearance-none ${errors.time ? 'field-invalid' : ''}`}
                  >
                    {TIMES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {errors.time && <p className="field-error">{errors.time}</p>}
                </div>

                <div className="col-span-2">
                  <span className="field-label">Количество гостей</span>
                  <div className="grid grid-cols-6 gap-2.5">
                    {GUESTS.map((g) => {
                      const active = form.guests === String(g);
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => set('guests', String(g))}
                          aria-pressed={active}
                          className={`h-11 rounded-xl border text-[14px] font-semibold transition-all ${
                            active
                              ? 'border-gold bg-gold text-ink shadow-gold'
                              : 'border-white/10 bg-[#1B1B1B] text-cream hover:border-gold/50'
                          }`}
                        >
                          {g}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 flex items-center gap-2 text-[12px] text-faint">
                    <IconUsers size={14} className="text-gold" />
                    {form.guests} {guestsWord(Number(form.guests))}. Для компаний больше 12 человек
                    позвоните нам — организуем банкет.
                  </p>
                </div>

                <div>
                  <label className="field-label" htmlFor="bk-name">
                    Имя <span className="text-gold">*</span>
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    placeholder="Как к вам обращаться"
                    className={`field ${errors.name ? 'field-invalid' : ''}`}
                  />
                  {errors.name && <p className="field-error">{errors.name}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="bk-phone">
                    Телефон <span className="text-gold">*</span>
                  </label>
                  <input
                    id="bk-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set('phone', formatPhone(e.target.value))}
                    onFocus={() => !form.phone && set('phone', '+7 (')}
                    placeholder="+7 (___) ___-__-__"
                    className={`field ${errors.phone ? 'field-invalid' : ''}`}
                  />
                  {errors.phone && <p className="field-error">{errors.phone}</p>}
                </div>

                <div className="col-span-2">
                  <label className="field-label" htmlFor="bk-wish">
                    Пожелания
                  </label>
                  <textarea
                    id="bk-wish"
                    rows={3}
                    value={form.wish}
                    onChange={(e) => set('wish', e.target.value)}
                    placeholder="Столик у окна, повод визита, день рождения, аллергии…"
                    className="field h-auto resize-none py-3.5 leading-relaxed"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary mt-7 w-full">
                <IconCalendar size={18} />
                Забронировать стол
              </button>
              <p className="mt-4 text-[11.5px] leading-relaxed text-faint">
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных. Бронь считается
                подтверждённой после звонка администратора.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

function InfoCard({ icon, title, children }) {
  return (
    <div className="card p-6">
      <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold">
        {icon}
      </span>
      <div className="mt-5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-faint">
        {title}
      </div>
      <div className="mt-2 text-[15.5px] font-medium leading-relaxed text-cream">{children}</div>
    </div>
  );
}

function Row({ label, value, gold }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-muted">{label}</span>
      <span className={`text-right font-medium ${gold ? 'text-gold' : 'text-cream'}`}>{value}</span>
    </div>
  );
}
