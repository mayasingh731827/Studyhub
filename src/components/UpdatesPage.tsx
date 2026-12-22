import { useMemo, useState } from 'react';
import {
  ADMIN_NAME,
  ANNOUNCEMENT_LEVELS,
  type Announcement,
  type AnnouncementLevel,
  type PageId,
} from '../types/studyhub';
import { formatDateTime } from '../utils/storage';
import { ConfirmButton } from './ConfirmButton';

interface UpdatesPageProps {
  announcements: Announcement[];
  isAdmin: boolean;
  onDelete: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

export function UpdatesPage({
  announcements,
  isAdmin,
  onDelete,
  onNavigate,
}: UpdatesPageProps) {
  const [levelFilter, setLevelFilter] = useState<'All' | AnnouncementLevel>('All');

  const filtered = useMemo(() => {
    return [...announcements]
      .reverse()
      .filter((a) => levelFilter === 'All' || a.level === levelFilter);
  }, [announcements, levelFilter]);

  return (
    <div className="space-y-7 sh-animate-in">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 tracking-wide mb-2">
          Class notice board
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Announcements
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
          Exam dates, submission deadlines, and important updates posted by Admin {ADMIN_NAME}.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="Filter announcements by type"
        className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-white/5 border border-transparent dark:border-white/10 rounded-xl"
      >
        {(['All', ...ANNOUNCEMENT_LEVELS] as const).map((lvl) => {
          const active = levelFilter === lvl;
          return (
            <button
              key={lvl}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {lvl === 'All' ? 'All updates' : lvl}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center border-t border-b border-slate-200 dark:border-white/10">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {announcements.length === 0
              ? 'No announcements right now'
              : `No ${levelFilter.toLowerCase()} announcements`}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-md mx-auto">
            {announcements.length === 0
              ? `Important class updates posted by ${ADMIN_NAME} will show up on this notice board.`
              : 'Switch to All updates to view every notice.'}
          </p>
          {announcements.length === 0 && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="mt-5 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Open Admin {ADMIN_NAME}
            </button>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-slate-200 dark:divide-white/10 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 overflow-hidden">
          {filtered.map((notice) => (
            <li
              key={notice.id}
              className="px-5 py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="max-w-2xl">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  <span
                    className={
                      notice.level === 'Exam'
                        ? 'font-semibold text-red-700 dark:text-red-400'
                        : notice.level === 'Important'
                        ? 'font-semibold text-amber-700 dark:text-amber-400'
                        : 'font-medium text-blue-700 dark:text-blue-400'
                    }
                  >
                    {notice.level}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{notice.subject}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="tabular-nums">{formatDateTime(notice.createdAt)}</span>
                </div>
                <p className="text-base text-slate-900 dark:text-slate-100 mt-2 leading-relaxed whitespace-pre-line">
                  {notice.text}
                </p>
              </div>
              {isAdmin && (
                <div className="shrink-0">
                  <ConfirmButton onConfirm={() => onDelete(notice.id)} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
