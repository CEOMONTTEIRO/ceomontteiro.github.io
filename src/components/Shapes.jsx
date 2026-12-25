// Desenhos em SVG usados no site inteiro.

export const Logo = ({ className }) => (
  <svg viewBox="10 18 44 28" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4">
    <path d="M12 43V21l20 17 20-17v22M20 43V34l12 10 12-10v9" />
  </svg>
);

export const Arrow = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
);

export const Sparkle = ({ className }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="currentColor">
    <path d="M20 0c1.6 12.4 7.6 18.4 20 20-12.4 1.6-18.4 7.6-20 20-1.6-12.4-7.6-18.4-20-20C12.4 18.4 18.4 12.4 20 0Z" />
  </svg>
);

export const Cursor = ({ className }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M4 3 28 14 17.5 17.5 13.5 28Z" fill="#0b0705" stroke="#fff5e8" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

export const Plane = ({ className }) => (
  <svg viewBox="0 0 64 48" className={className} aria-hidden="true" fill="#0b0705">
    <path d="M62 23 4 2l10 19 26 2-26 3L4 46Z" />
  </svg>
);

export const Burst = ({ className }) => (
  <svg viewBox="0 0 120 130" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
    <path d="M108 60 60 8M98 82 8 52M100 104 30 118" />
  </svg>
);

export const HandArrow = ({ className }) => (
  <svg viewBox="0 0 80 60" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M76 6C62 38 38 48 8 44M22 32 7 44l17 10" />
  </svg>
);

const areaDrawings = {
  interface: (
    <>
      <rect x="6" y="12" width="84" height="66" rx="9" />
      <path d="M6 30h84M18 21h.1M28 21h.1M38 21h.1M20 44h26v20H20zM58 44h20M58 54h20M58 64h12" />
    </>
  ),
  servidor: (
    <>
      <rect x="10" y="10" width="76" height="22" rx="7" />
      <rect x="10" y="38" width="76" height="22" rx="7" />
      <rect x="10" y="66" width="76" height="22" rx="7" />
      <path d="M23 21h.1M23 49h.1M23 77h.1M56 21h18M56 49h18M56 77h18" />
    </>
  ),
  dados: (
    <>
      <ellipse cx="48" cy="20" rx="34" ry="12" />
      <path d="M14 20v56c0 6.6 15.2 12 34 12s34-5.4 34-12V20M14 39c0 6.6 15.2 12 34 12s34-5.4 34-12M14 58c0 6.6 15.2 12 34 12s34-5.4 34-12" />
    </>
  ),
  design: (
    <>
      <path d="M48 8 70 50 60 72H36L26 50ZM48 8v38M36 80h24v8H36z" />
      <circle cx="48" cy="52" r="6" />
    </>
  ),
  versoes: (
    <>
      <circle cx="26" cy="18" r="9" />
      <circle cx="26" cy="78" r="9" />
      <circle cx="70" cy="34" r="9" />
      <path d="M26 27v42M70 43c0 18-44 8-44 26" />
    </>
  ),
};

export const AreaDrawing = ({ id, className }) => (
  <svg viewBox="0 0 96 96" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    {areaDrawings[id]}
  </svg>
);
