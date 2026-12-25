import { useStore } from '../store';
import { IconCheckCircle, IconClose, IconInfo } from './Icons';

export default function ToastHost() {
  const { toasts, dismissToast } = useStore();
  if (!toasts.length) return null;

  return (
    <div className="fixed right-7 bottom-7 z-[90] flex flex-col gap-3 w-[380px]" aria-live="polite">
      {toasts.map((t) => {
        const error = t.type === 'error';
        return (
          <div
            key={t.id}
            className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-lift animate-toastIn backdrop-blur-xl ${
              error
                ? 'border-red-400/40 bg-[#2A1B1B]/95'
                : 'border-gold/35 bg-[#222222]/95'
            }`}
          >
            <span className={`mt-0.5 shrink-0 ${error ? 'text-red-300' : 'text-gold'}`}>
              {error ? <IconInfo size={20} /> : <IconCheckCircle size={20} />}
            </span>
            <p className="flex-1 text-[13.5px] leading-snug text-cream">{t.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              aria-label="Скрыть уведомление"
              className="shrink-0 text-faint transition-colors hover:text-cream"
            >
              <IconClose size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
