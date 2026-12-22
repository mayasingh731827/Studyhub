import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export function OfflineBanner() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-amber-50 dark:bg-amber-500/15 border-b border-amber-200 dark:border-amber-400/25 px-5 py-2 flex items-center justify-center gap-2 text-xs font-medium text-amber-900 dark:text-amber-200"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline mode — showing saved StudyHub content.</span>
    </div>
  );
}
