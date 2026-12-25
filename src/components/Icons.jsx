const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export const IconCart = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M3 4h2.2l2.1 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.55L20.5 8H6.1" />
    <circle cx="9.5" cy="19.5" r="1.3" />
    <circle cx="17" cy="19.5" r="1.3" />
  </svg>
);

export const IconPin = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 21s7-5.6 7-11.5A7 7 0 0 0 5 9.5C5 15.4 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.4" />
  </svg>
);

export const IconPhone = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M5.2 3.5h3.1l1.5 4-2 1.4a12.6 12.6 0 0 0 5.9 5.9l1.4-2 4 1.5v3.1a2 2 0 0 1-2.2 2A15.6 15.6 0 0 1 3.2 5.7a2 2 0 0 1 2-2.2Z" />
  </svg>
);

export const IconClock = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const IconMail = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" />
    <path d="m4.5 7 7.5 6 7.5-6" />
  </svg>
);

export const IconPlus = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconMinus = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2} {...p}>
    <path d="M5 12h14" />
  </svg>
);

export const IconTrash = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 7h16M9.5 7V4.8h5V7M6.5 7l.9 12.2a1.8 1.8 0 0 0 1.8 1.6h5.6a1.8 1.8 0 0 0 1.8-1.6L17.5 7M10 11v6M14 11v6" />
  </svg>
);

export const IconArrowLeft = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const IconArrowRight = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const IconCheck = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IconClose = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconChevronDown = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const IconScale = ({ size = 16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0L5 8ZM19 8l-2.5 6a3 3 0 0 0 5 0L19 8Z" />
  </svg>
);

export const IconUsers = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="9" cy="8.5" r="3.2" />
    <path d="M3.5 19.5c.5-3.4 2.7-5.3 5.5-5.3s5 1.9 5.5 5.3M16 5.6a3 3 0 0 1 0 5.8M17.6 14.6c1.6.6 2.7 2.2 3 4.9" />
  </svg>
);

export const IconCalendar = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="2.4" />
    <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
  </svg>
);

export const IconClockBig = IconClock;

export const IconCloche = ({ size = 26, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M3 17.5h18M4.5 17a7.5 7.5 0 0 1 15 0M12 9.5V7.5" />
    <circle cx="12" cy="6.5" r="1" />
    <path d="M2 20.5h20" />
  </svg>
);

export const IconPanorama = ({ size = 26, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 15.5h18M7.5 9.5h2M12 9.5h2M16.5 9.5h1M7 15.5V13h2.5v2.5M12 15.5V11h3v4.5M16.5 15.5v-2h1.5v2" />
  </svg>
);

export const IconChef = ({ size = 26, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M7 13.5a4 4 0 0 1-1-7.8 4.2 4.2 0 0 1 7-2.2 4.2 4.2 0 0 1 7 2.2 4 4 0 0 1-1 7.8V19a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-5.5Z" />
    <path d="M7 16h10" />
  </svg>
);

export const IconDelivery = ({ size = 26, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M3 6.5h11v10H3zM14 9.5h4l3 3.2v3.8h-7" />
    <circle cx="7" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
    <path d="M8.8 17.5h6.4" />
  </svg>
);

export const IconRabbit = ({ size = 30, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" {...p}>
    <path
      d="M23.5 25c-2.8-4.4-4.2-10.6-2.4-15.2.9-2.3 3-2.6 4.3-.5 2 3.3 3 8.4 2.7 13.5"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M40.5 25c2.8-4.4 4.2-10.6 2.4-15.2-.9-2.3-3-2.6-4.3-.5-2 3.3-3 8.4-2.7 13.5"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M32 25.5c-7.3 0-13 5.6-13 12.6 0 4.4 2 7.7 5 10.4 1.6 1.4 2 2.6 2.2 4.5h11.6c.2-1.9.6-3.1 2.2-4.5 3-2.7 5-6 5-10.4 0-7-5.7-12.6-13-12.6Z"
      fill="currentColor"
    />
    <circle cx="27" cy="37.5" r="1.7" fill="#121212" />
    <circle cx="37" cy="37.5" r="1.7" fill="#121212" />
    <path d="M29 42.5c1.8 1.6 4.2 1.6 6 0" stroke="#121212" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const IconCheckCircle = ({ size = 26, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.3 2.8 2.8L16.2 9.5" />
  </svg>
);

export const IconInfo = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5.5M12 7.6v.2" />
  </svg>
);

export const IconShield = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 3.5 19 6v5.6c0 4.4-2.8 7.6-7 8.9-4.2-1.3-7-4.5-7-8.9V6l7-2.5Z" />
    <path d="m9 12 2.2 2.2L15.2 10" />
  </svg>
);
