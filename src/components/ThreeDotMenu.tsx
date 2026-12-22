import { useEffect, useRef, useState } from 'react';
import {
  HelpCircle,
  Home,
  Info,
  LogOut,
  Mail,
  MoreVertical,
  Settings,
  Share2,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { ADMIN_EMAIL, SHARED_APP_URL, type PageId } from '../types/studyhub';

interface ThreeDotMenuProps {
  onNavigate: (page: PageId) => void;
  onShare: () => void;
  onExit: () => void;
}

export function ThreeDotMenu({ onNavigate, onShare, onExit }: ThreeDotMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const select = (action: () => void) => {
    setOpen(false);
    action();
  };

  const items: { label: string; icon: typeof Home; action: () => void; danger?: boolean }[] = [
    { label: 'Home', icon: Home, action: () => onNavigate('home') },
    { label: 'About Study Hub', icon: Info, action: () => onNavigate('about') },
    { label: 'Privacy Policy', icon: ShieldCheck, action: () => onNavigate('privacy') },
    { label: 'Rate Our App', icon: Star, action: () => onNavigate('rate') },
    { label: 'Share App', icon: Share2, action: onShare },
    {
      label: 'Contact Admin',
      icon: Mail,
      action: () => {
        window.location.href = `mailto:${ADMIN_EMAIL}?subject=${encodeURIComponent(
          'Study Hub Class 8 Support'
        )}`;
      },
    },
    { label: 'Help & Support', icon: HelpCircle, action: () => onNavigate('help') },
    { label: 'Settings', icon: Settings, action: () => onNavigate('settings') },
    { label: 'Exit App', icon: LogOut, action: onExit, danger: true },
  ];

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="More options"
        aria-expanded={open}
        aria-haspopup="menu"
        className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
      >
        <MoreVertical className="w-5 h-5" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-[#0f1a33] border border-slate-200 dark:border-white/10 shadow-2xl py-2 z-50"
        >
          {items.map(({ label, icon: Icon, action, danger }) => (
            <button
              key={label}
              role="menuitem"
              type="button"
              onClick={() => select(action)}
              className={`w-full px-4 py-2.5 flex items-center gap-3 text-sm font-medium text-left transition-colors cursor-pointer ${
                danger
                  ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 border-t border-slate-100 dark:border-white/10 mt-1 pt-3'
                  : 'text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export async function shareStudyHubLink(
  onNotify: (text: string, tone: 'success' | 'error') => void
) {
  const shareData = {
    title: 'Study Hub Class 8',
    text: 'Class 8 New NCERT notes, homework, video lectures & announcements.',
    url: SHARED_APP_URL,
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }
  } catch {
    // Fallback to copy below if share cancelled/unsupported
  }
  try {
    await navigator.clipboard.writeText(SHARED_APP_URL);
    onNotify('Study Hub link copied. Share it with your classmates!', 'success');
  } catch {
    onNotify('Could not copy automatically. Copy the link from the About page.', 'error');
  }
}
