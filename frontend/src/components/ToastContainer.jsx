import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const typeStyles = {
  success: {
    border: 'border-[#38D9FF]/60',
    icon: <CheckCircle2 className="w-5 h-5 text-[#38D9FF] shrink-0" />,
    glow: 'shadow-[0_0_24px_rgba(56,217,255,0.28)]',
  },
  error: {
    border: 'border-rose-500/70',
    icon: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
    glow: 'shadow-[0_0_24px_rgba(244,63,94,0.28)]',
  },
  info: {
    border: 'border-[#9B5CFF]/60',
    icon: <Info className="w-5 h-5 text-[#9B5CFF] shrink-0" />,
    glow: 'shadow-[0_0_24px_rgba(155,92,255,0.28)]',
  },
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[100] flex flex-col gap-3 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const style = typeStyles[toast.type] || typeStyles.info;
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto glass-card ${style.border} ${style.glow} rounded-xl p-4 flex items-start gap-3 transition-all duration-300`}
          >
            {style.icon}
            <div className="flex-1 min-w-0">
              {toast.title && (
                <p className="font-display text-xs uppercase tracking-wider font-bold text-white">
                  {toast.title}
                </p>
              )}
              <p className="text-sm text-[#A4ACC4] mt-0.5 leading-snug">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#A4ACC4] hover:text-white transition-colors p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
