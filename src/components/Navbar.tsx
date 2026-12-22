import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { type ThemeMode } from '../hooks/useTheme';
import { ADMIN_NAME, type PageId } from '../types/studyhub';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, subject?: string) => void;
  isAdmin: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'subjects', label: 'Subjects' },
  { id: 'materials', label: 'Materials' },
  { id: 'videos', label: 'Lectures' },
  { id: 'announcements', label: 'Updates' },
  { id: 'about', label: 'About' },
];

export function Navbar({
  currentPage,
  onNavigate,
  isAdmin,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0a1224]/95 backdrop-blur border-b border-slate-200/80 dark:border-white/10 transition-colors">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          StudyHub
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              currentPage === item.id ||
              (item.id === 'materials' && (currentPage === 'notes' || currentPage === 'homework'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-blue-700 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[19px] h-0.5 bg-blue-700 dark:bg-blue-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + theme toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleNav('admin')}
            className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'admin'
                ? 'bg-blue-700 text-white'
                : 'bg-[#101e3b] dark:bg-blue-600 text-white hover:bg-[#1a2f5c] dark:hover:bg-blue-700'
            }`}
          >
            {isAdmin ? `Admin · ${ADMIN_NAME}` : `Admin ${ADMIN_NAME}`}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white dark:bg-[#0a1224] border-t border-slate-200 dark:border-white/10 px-5 py-4 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              currentPage === 'home'
                ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5'
            }`}
          >
            Home
          </button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === item.id
                  ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 mt-2 border-t border-slate-100 dark:border-white/10 space-y-2">
            <div className="flex">
              <PWAInstallButton variant="subtle" />
            </div>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="w-full px-4 py-2.5 rounded-lg bg-[#101e3b] dark:bg-blue-600 text-white text-sm font-semibold hover:bg-[#1a2f5c] dark:hover:bg-blue-700 transition-colors cursor-pointer"
            >
              {isAdmin ? `Admin Dashboard (${ADMIN_NAME})` : `Admin ${ADMIN_NAME}`}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
