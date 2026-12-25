import { IconPin } from './Icons';

/**
 * Стилизованная карта-заглушка (тёмная схема) с меткой White Rabbit
 * у Смоленской площади. variant="zone" добавляет радиус зоны доставки.
 */
export default function MapStub({ variant = 'point', height = 'h-[420px]', className = '' }) {
  const zone = variant === 'zone';
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-[#151515] ${height} ${className}`}
      role="img"
      aria-label="Схема расположения ресторана White Rabbit: Москва, Смоленская площадь, 3"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 800 520"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="mapGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#C8A97E" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#C8A97E" stopOpacity="0" />
          </radialGradient>
          <pattern id="mapGrid" width="46" height="46" patternUnits="userSpaceOnUse">
            <path d="M46 0H0V46" fill="none" stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="800" height="520" fill="#141414" />
        <rect width="800" height="520" fill="url(#mapGrid)" />
        <rect width="800" height="520" fill="url(#mapGlow)" />

        {/* Кварталы */}
        <g fill="#1D1D1D" stroke="#2A2A2A" strokeWidth="1">
          <rect x="60" y="70" width="150" height="95" rx="8" />
          <rect x="232" y="52" width="120" height="116" rx="8" />
          <rect x="372" y="78" width="165" height="86" rx="8" />
          <rect x="560" y="58" width="170" height="110" rx="8" />
          <rect x="78" y="210" width="120" height="96" rx="8" />
          <rect x="486" y="208" width="112" height="104" rx="8" />
          <rect x="622" y="216" width="120" height="98" rx="8" />
          <rect x="110" y="422" width="170" height="70" rx="8" />
          <rect x="520" y="420" width="190" height="72" rx="8" />
        </g>

        {/* Москва-река */}
        <path
          d="M-20 420 C 140 380, 250 462, 410 430 S 660 352, 830 396"
          fill="none"
          stroke="#1B2B34"
          strokeWidth="34"
          strokeLinecap="round"
        />
        <path
          d="M-20 420 C 140 380, 250 462, 410 430 S 660 352, 830 396"
          fill="none"
          stroke="#27414E"
          strokeWidth="2"
          strokeDasharray="3 10"
          strokeLinecap="round"
        />

        {/* Улицы */}
        <g fill="none" strokeLinecap="round">
          <path d="M-20 330 L 820 250" stroke="#3A3A3A" strokeWidth="14" />
          <path d="M-20 330 L 820 250" stroke="#4A4A4A" strokeWidth="1.2" strokeDasharray="10 12" />
          <path d="M300 -20 L 470 540" stroke="#333333" strokeWidth="11" />
          <path d="M300 -20 L 470 540" stroke="#444444" strokeWidth="1.2" strokeDasharray="9 12" />
          <path d="M80 -20 L 250 540" stroke="#2B2B2B" strokeWidth="8" />
          <path d="M560 -20 L 690 540" stroke="#2B2B2B" strokeWidth="8" />
          <path d="M-20 180 L 820 150" stroke="#2A2A2A" strokeWidth="7" />
        </g>

        {/* Садовое кольцо — дуга */}
        <path
          d="M120 -30 C 420 90, 640 260, 560 560"
          fill="none"
          stroke="#3D3528"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M120 -30 C 420 90, 640 260, 560 560"
          fill="none"
          stroke="#C8A97E"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="6 10"
        />

        {/* Зона доставки */}
        {zone && (
          <>
            <circle cx="400" cy="262" r="205" fill="#C8A97E" fillOpacity="0.07" />
            <circle
              cx="400"
              cy="262"
              r="205"
              fill="none"
              stroke="#C8A97E"
              strokeOpacity="0.7"
              strokeWidth="1.6"
              strokeDasharray="8 9"
            />
            <circle cx="400" cy="262" r="120" fill="#C8A97E" fillOpacity="0.05" />
            <circle
              cx="400"
              cy="262"
              r="120"
              fill="none"
              stroke="#C8A97E"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="3 7"
            />
          </>
        )}

        {/* Пульсирующая метка */}
        <g transform="translate(400 262)">
          {[0, 1].map((i) => (
            <circle key={i} cx="0" cy="0" r="26" fill="none" stroke="#C8A97E" strokeOpacity="0.5">
              <animate
                attributeName="r"
                values="14;62"
                dur="2.8s"
                begin={`${i * 1.4}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="stroke-opacity"
                values="0.55;0"
                dur="2.8s"
                begin={`${i * 1.4}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>
      </svg>

      {/* Подписи на карте */}
      <span className="pointer-events-none absolute left-[9%] top-[62%] rotate-[-7deg] text-[12px] font-medium italic text-white/35">
        Москва-река
      </span>
      <span className="pointer-events-none absolute left-[38%] top-[16%] -rotate-6 text-[12px] font-medium uppercase tracking-[0.16em] text-white/35">
        Смоленский бульвар
      </span>
      <span className="pointer-events-none absolute left-[62%] top-[70%] rotate-[4deg] text-[12px] font-medium italic text-white/30">
        ул. Арбат
      </span>
      <span className="pointer-events-none absolute left-[10%] top-[40%] text-[12px] font-medium uppercase tracking-[0.16em] text-white/30">
        Садовое кольцо
      </span>

      {/* Чип адреса */}
      <div className="absolute left-5 top-5 flex items-center gap-2.5 rounded-full border border-white/10 bg-black/60 px-4 py-2 text-[12.5px] text-cream backdrop-blur">
        <IconPin size={15} className="text-gold" />
        Смоленская площадь, 3
      </div>

      {zone && (
        <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-gold/40 bg-black/60 px-4 py-2 text-[12px] text-gold backdrop-blur">
          <span className="inline-block h-2 w-2 rounded-full bg-gold" />
          Область доставки — Москва
        </div>
      )}

      {/* Метка White Rabbit */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 rounded-full border border-gold/60 bg-[#121212]/95 px-4 py-2 shadow-gold backdrop-blur">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gold text-ink">
              <IconPin size={16} />
            </span>
            <span className="leading-tight whitespace-nowrap">
              <span className="block text-[12.5px] font-semibold text-cream">White Rabbit</span>
              <span className="block text-[10px] uppercase tracking-[0.14em] text-gold">
                {zone ? 'ресторан · 16 этаж' : 'Мы здесь!'}
              </span>
            </span>
          </div>
          <div className="-mt-1 h-5 w-px bg-gold/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_0_5px_rgba(200,169,126,0.25)]" />
        </div>
      </div>

      <div className="absolute bottom-4 right-5 rounded-full bg-black/55 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.16em] text-white/40 backdrop-blur">
        Схема · заглушка
      </div>
    </div>
  );
}
