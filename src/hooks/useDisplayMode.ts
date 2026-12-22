import { useEffect, useState } from 'react';

export type DisplayMode = 'web' | 'app';

export function useDisplayMode() {
  const [isStandalone, setIsStandalone] = useState(false);
  const [previewMode, setPreviewMode] = useState<DisplayMode | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(display-mode: standalone)');
    const check = () => {
      const iosStandalone =
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      setIsStandalone(mq.matches || iosStandalone);
    };
    check();
    mq.addEventListener?.('change', check);
    return () => mq.removeEventListener?.('change', check);
  }, []);

  const mode: DisplayMode = previewMode ?? (isStandalone ? 'app' : 'web');

  return {
    mode,
    isStandalone,
    isPreviewingApp: previewMode === 'app',
    setPreviewMode,
    togglePreviewMode: () =>
      setPreviewMode((prev) => {
        const current = prev ?? (isStandalone ? 'app' : 'web');
        return current === 'app' ? 'web' : 'app';
      }),
  };
}
