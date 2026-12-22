import { useMemo, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  ClipboardList,
  FlaskConical,
  Globe2,
  GraduationCap,
  Home,
  Layers,
  Mail,
  Moon,
  PlaySquare,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { SCIENCE_CURIOSITY_CHAPTERS, SST_CHAPTERS } from '../data/ncertCurriculum';
import { getQuoteOfTheDay } from '../data/quotes';
import { type ThemeMode } from '../hooks/useTheme';
import {
  ADMIN_EMAIL,
  ADMIN_NAME,
  type PageId,
  type StudyHubData,
  type Subject,
} from '../types/studyhub';
import { formatShortDate } from '../utils/storage';
import { ThreeDotMenu } from './ThreeDotMenu';

interface AppShellProps {
  currentPage: PageId;
  onNavigate: (page: PageId, subject?: Subject) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onShare: () => void;
  onExit: () => void;
  isPreview: boolean;
  onExitPreview: () => void;
  children: ReactNode;
}

const APP_TITLE_MAP: Record<PageId, string> = {
  home: 'STUDY HUB',
  subjects: 'Subjects',
  notes: 'Notes',
  homework: 'Homework',
  videos: 'Videos',
  materials: 'Materials',
  announcements: 'Updates',
  about: 'About Study Hub',
  privacy: 'Privacy Policy',
  rate: 'Rate Our App',
  help: 'Help & Support',
  settings: 'Settings',
  profile: 'Profile',
  admin: `Admin ${ADMIN_NAME}`,
};

const BOTTOM_TABS: { id: PageId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'subjects', label: 'Subjects', icon: Layers },
  { id: 'videos', label: 'Videos', icon: PlaySquare },
  { id: 'materials', label: 'Materials', icon: BookOpen },
  { id: 'profile', label: 'Profile', icon: User },
];

export function AppShell({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
  onShare,
  onExit,
  isPreview,
  onExitPreview,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f1f4fa] dark:bg-[#060b16] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Futuristic Dark/Light App Header */}
      <header className="sticky top-0 z-30 h-14 px-4 bg-white/90 dark:bg-[#0a1224]/90 backdrop-blur border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          {currentPage !== 'home' ? (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Back to Home"
              className="w-9 h-9 -ml-1.5 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-4 h-4" />
            </span>
          )}
          <span className="font-display text-base font-extrabold tracking-tight truncate">
            {APP_TITLE_MAP[currentPage]}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {isPreview && (
            <button
              type="button"
              onClick={onExitPreview}
              className="px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-white/10 text-blue-700 dark:text-blue-200 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
            >
              Web view
            </button>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('announcements')}
            aria-label="Announcements"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
          </button>
          <ThreeDotMenu
            onNavigate={onNavigate}
            onShare={onShare}
            onExit={onExit}
          />
        </div>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-5 pb-24">
        {children}
      </main>

      {/* Bottom Navigation Bar: Home, Subjects, Videos, Materials, Profile */}
      <nav
        aria-label="App bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#0a1224]/95 backdrop-blur border-t border-slate-200 dark:border-white/10 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="max-w-3xl mx-auto grid grid-cols-5 h-15">
          {BOTTOM_TABS.map(({ id, label, icon: Icon }) => {
            const active =
              currentPage === id ||
              (id === 'materials' && (currentPage === 'notes' || currentPage === 'homework'));
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  active
                    ? 'text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] leading-none whitespace-nowrap">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

interface AppHomeViewProps {
  data: StudyHubData;
  onNavigate: (page: PageId, subject?: Subject) => void;
}

export function AppHomeView({ data, onNavigate }: AppHomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const quote = getQuoteOfTheDay();

  const notesCount = data.resources.filter((r) => r.type === 'Notes').length;
  const hwCount = data.resources.filter((r) => r.type === 'Homework' || r.type === 'Assignment').length;
  const latestNotes = [...data.resources].filter((r) => r.type === 'Notes').reverse().slice(0, 3);
  const latestHw = [...data.resources]
    .filter((r) => r.type === 'Homework' || r.type === 'Assignment')
    .reverse()
    .slice(0, 2);
  const latestVideos = [...data.videos].reverse().slice(0, 2);
  const latestAnnouncements = [...data.announcements].reverse().slice(0, 2);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const resources = data.resources.filter((r) =>
      `${r.title} ${r.subject} ${r.type} ${r.description}`.toLowerCase().includes(q)
    );
    const videos = data.videos.filter((v) =>
      `${v.title} ${v.subject} ${v.description}`.toLowerCase().includes(q)
    );
    const chapters = [...SCIENCE_CURIOSITY_CHAPTERS, ...SST_CHAPTERS].filter((c) =>
      `${c.title} ${c.subject} ${c.branch ?? ''} ${c.summary}`.toLowerCase().includes(q)
    );
    return { resources, videos, chapters };
  }, [data, searchQuery]);

  return (
    <div className="space-y-6 sh-animate-in">
      {/* 2. Welcome Back Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0d1933] via-[#13254f] to-[#311c6b] text-white p-6 border border-white/10">
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-blue-500/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -left-10 -bottom-12 w-44 h-44 rounded-full bg-violet-600/25 blur-3xl"
        />
        <div className="relative">
          <p className="text-xs font-semibold text-blue-200 tracking-wide">
            Class 8 · Admin {ADMIN_NAME}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mt-1.5">
            WELCOME BACK TO STUDY HUB!
          </h1>
          <p className="text-sm text-blue-100/90 mt-1">
            Your Learning Journey Starts Here.
          </p>
        </div>
      </section>

      {/* 3. Search Everything */}
      <section className="relative">
        <label htmlFor="app-global-search" className="sr-only">
          Search notes, chapters, homework, and videos
        </label>
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id="app-global-search"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search notes, NCERT chapters, homework, or videos..."
          className="w-full h-12 pl-11 pr-4 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
        />
      </section>

      {/* Instant Search Results */}
      {searchResults ? (
        <section className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white tabular-nums">
              {searchResults.resources.length +
                searchResults.videos.length +
                searchResults.chapters.length}{' '}
              results for “{searchQuery}”
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-blue-700 dark:text-blue-400 cursor-pointer"
            >
              Clear
            </button>
          </div>
          {searchResults.chapters.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                NCERT Chapters
              </p>
              {searchResults.chapters.slice(0, 4).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onNavigate('subjects')}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 text-sm text-slate-900 dark:text-white cursor-pointer"
                >
                  <span className="text-xs text-blue-600 dark:text-blue-400 mr-1.5">
                    {c.subject} · {c.number}
                  </span>
                  {c.title}
                </button>
              ))}
            </div>
          )}
          {searchResults.resources.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Study Materials
              </p>
              {searchResults.resources.slice(0, 4).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => onNavigate('materials', r.subject)}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 text-sm text-slate-900 dark:text-white cursor-pointer"
                >
                  <span className="text-xs text-violet-600 dark:text-violet-400 mr-1.5">
                    {r.type}
                  </span>
                  {r.title}
                </button>
              ))}
            </div>
          )}
          {searchResults.videos.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Video Lectures
              </p>
              {searchResults.videos.slice(0, 3).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onNavigate('videos')}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 text-sm text-slate-900 dark:text-white cursor-pointer"
                >
                  {v.title}
                </button>
              ))}
            </div>
          )}
          {searchResults.resources.length === 0 &&
            searchResults.videos.length === 0 &&
            searchResults.chapters.length === 0 && (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No matching items found.
              </p>
            )}
        </section>
      ) : (
        <>
          {/* 4. Quick Access Cards */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'notes' as PageId, label: 'Notes', count: notesCount, icon: BookOpen, color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/15' },
              { id: 'homework' as PageId, label: 'Homework', count: hwCount, icon: ClipboardList, color: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/15' },
              { id: 'videos' as PageId, label: 'Videos', count: data.videos.length, icon: PlaySquare, color: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-500/15' },
              { id: 'announcements' as PageId, label: 'Updates', count: data.announcements.length, icon: Bell, color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/15' },
            ].map(({ id, label, count, icon: Icon, color }) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className="text-left p-4 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500/50 transition-colors cursor-pointer"
              >
                <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
                  <Icon className="w-4 h-4" />
                </span>
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white block mt-3">
                  {label}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {count} items
                </span>
              </button>
            ))}
          </section>

          {/* 5, 6, 7. CLASS 8 – NCERT PART 2 (Science & Social Science) */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Class 8 – NCERT Part 2
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('subjects')}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 cursor-pointer"
              >
                View all →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('subjects')}
                className="text-left p-5 rounded-2xl bg-gradient-to-br from-blue-600/10 to-indigo-600/10 dark:from-blue-600/15 dark:to-indigo-600/10 border border-blue-200 dark:border-blue-500/30 hover:border-blue-400 transition-colors cursor-pointer"
              >
                <FlaskConical className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mt-3">
                  Science — Curiosity
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  13 official chapters · Notes, summaries &amp; questions
                </p>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('subjects')}
                className="text-left p-5 rounded-2xl bg-gradient-to-br from-violet-600/10 to-purple-600/10 dark:from-violet-600/15 dark:to-purple-600/10 border border-violet-200 dark:border-violet-500/30 hover:border-violet-400 transition-colors cursor-pointer"
              >
                <Globe2 className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mt-3">
                  Social Science (SST)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  History, Geography &amp; Civics · Parts 1 &amp; 2
                </p>
              </button>
            </div>
          </section>

          {/* 8. Video Lectures */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Video lectures
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('videos')}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 cursor-pointer"
              >
                Watch all →
              </button>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 overflow-hidden">
              {latestVideos.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onNavigate('videos')}
                  className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-blue-600 dark:text-blue-400">{v.subject}</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate mt-0.5">
                      {v.title}
                    </p>
                  </div>
                  <PlaySquare className="w-5 h-5 text-violet-600 dark:text-violet-400 shrink-0" />
                </button>
              ))}
            </div>
          </section>

          {/* 9, 10, 11. Latest Notes & Homework */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Latest notes &amp; tasks
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('materials')}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 cursor-pointer"
              >
                Library →
              </button>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 overflow-hidden">
              {[...latestNotes, ...latestHw].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate('materials', item.subject)}
                  className="w-full p-4 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-blue-600 dark:text-blue-400 font-medium">{item.subject}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{item.type}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="tabular-nums">{formatShortDate(item.createdAt)}</span>
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5 truncate">
                    {item.title}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* 12. Daily Motivation */}
          <section className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-5">
            <p className="text-xs font-semibold text-violet-700 dark:text-violet-300">
              Daily motivation
            </p>
            <p className="font-display text-base font-bold text-slate-900 dark:text-white mt-1.5 leading-snug">
              “{quote.text}”
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              — {quote.author}
            </p>
          </section>

          {/* 13. Announcements */}
          {latestAnnouncements.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Announcements
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('announcements')}
                  className="text-xs font-semibold text-blue-700 dark:text-blue-400 cursor-pointer"
                >
                  All updates →
                </button>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 overflow-hidden">
                {latestAnnouncements.map((a) => (
                  <div key={a.id} className="p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="text-blue-600 dark:text-blue-400 font-medium">{a.level}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{a.subject}</span>
                    </p>
                    <p className="text-sm text-slate-800 dark:text-slate-200 mt-1 leading-relaxed">
                      {a.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 14. Contact Admin */}
          <section className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Contact Admin {ADMIN_NAME}
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate mt-0.5">
                {ADMIN_EMAIL}
              </p>
            </div>
            <a
              href={`mailto:${ADMIN_EMAIL}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </section>
        </>
      )}
    </div>
  );
}
