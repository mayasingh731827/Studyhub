import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'primary' | 'subtle';
  showGuideWhenUnavailable?: boolean;
}

export function PWAInstallButton({
  variant = 'primary',
  showGuideWhenUnavailable = false,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (!showGuideWhenUnavailable) return null;
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
        <Smartphone className="w-4 h-4" />
        <span>Installed on this device</span>
      </span>
    );
  }

  const buttonClasses =
    variant === 'primary'
      ? 'inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0'
      : 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap shrink-0';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={buttonClasses}>
        <Download className="w-4 h-4" />
        <span>Install app</span>
      </button>
    );
  }

  if (isIOS || showGuideWhenUnavailable) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowGuide(true)}
          className={buttonClasses}
        >
          <Download className="w-4 h-4" />
          <span>{isIOS ? 'Install on iPhone' : 'How to install app'}</span>
        </button>

        {showGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-guide-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          >
            <div className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h2
                  id="install-guide-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Install StudyHub app
                </h2>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Close install guide"
                  className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {isIOS ? (
                <ol className="mt-4 space-y-2 text-sm text-slate-600 list-decimal list-inside leading-relaxed">
                  <li>Tap the <strong>Share</strong> button in Safari.</li>
                  <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                  <li>Tap <strong>Add</strong> to place StudyHub on your phone.</li>
                </ol>
              ) : (
                <ol className="mt-4 space-y-2 text-sm text-slate-600 list-decimal list-inside leading-relaxed">
                  <li>Open your live StudyHub link in <strong>Chrome</strong> or <strong>Edge</strong>.</li>
                  <li>Tap the browser menu (<strong>⋮</strong>).</li>
                  <li>Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
                </ol>
              )}
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="mt-6 w-full py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
