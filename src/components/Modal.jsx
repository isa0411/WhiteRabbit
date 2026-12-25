import { useEffect } from 'react';
import { IconClose } from './Icons';

export default function Modal({ open, onClose, children, maxWidth = 'max-w-[540px]', labelledBy }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-md animate-fadeIn"
        onClick={onClose}
      />
      <div
        className={`relative w-full ${maxWidth} rounded-[28px] border border-white/10 bg-[#1A1A1A] p-9 shadow-lift animate-rise`}
      >
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="absolute right-5 top-5 grid place-items-center w-10 h-10 rounded-full border border-white/10 text-muted transition-colors hover:border-gold/60 hover:text-gold"
          >
            <IconClose size={18} />
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
