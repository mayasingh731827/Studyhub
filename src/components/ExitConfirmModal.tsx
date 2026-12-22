import { LogOut } from 'lucide-react';

interface ExitConfirmModalProps {
  open: boolean;
  onStay: () => void;
  onConfirmExit: () => void;
}

export function ExitConfirmModal({ open, onStay, onConfirmExit }: ExitConfirmModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
    >
      <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#0f1a33] border border-slate-200 dark:border-white/10 p-6 shadow-2xl sh-animate-in">
        <div className="w-11 h-11 rounded-xl bg-violet-100 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center mb-4">
          <LogOut className="w-5 h-5" />
        </div>
        <h2
          id="exit-dialog-title"
          className="font-display text-lg font-bold text-slate-900 dark:text-white"
        >
          Are you sure you want to leave Study Hub?
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
          Your saved notes, timetable, and exam countdown remain safe on this device.
        </p>

        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            type="button"
            onClick={onStay}
            className="py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Stay in App
          </button>
          <button
            type="button"
            onClick={onConfirmExit}
            className="py-2.5 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors cursor-pointer"
          >
            Exit App
          </button>
        </div>
      </div>
    </div>
  );
}
