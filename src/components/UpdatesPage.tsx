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
    <div className="space-y-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">
          Class notice board
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Announcements
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
          Exam dates, submission deadlines, and important updates posted by Admin {ADMIN_NAME}.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="Filter announcements by type"
        className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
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
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lvl === 'All' ? 'All updates' : lvl}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center border-t border-b border-slate-200">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {announcements.length === 0
              ? 'No announcements right now'
              : `No ${levelFilter.toLowerCase()} announcements`}
          </h2>
          <p className="text-sm text-slate-500 mt-1.5 max-w-md mx-auto">
            {announcements.length === 0
              ? `Important class updates posted by ${ADMIN_NAME} will show up on this notice board.`
              : 'Switch to All updates to view every notice.'}
          </p>
          {announcements.length === 0 && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="mt-5 px-4 py-2 rounded-lg bg-[#101e3b] text-white text-xs font-semibold hover:bg-[#1a2f5c] transition-colors cursor-pointer"
            >
              Open Admin {ADMIN_NAME}
            </button>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white">
          {filtered.map((notice) => (
            <li
              key={notice.id}
              className="px-5 py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="max-w-2xl">
                <div className="text-xs text-slate-500">
                  <span
                    className={
                      notice.level === 'Exam'
                        ? 'font-semibold text-red-700'
                        : notice.level === 'Important'
                        ? 'font-semibold text-amber-700'
                        : 'font-medium text-blue-700'
                    }
                  >
                    {notice.level}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{notice.subject}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="tabular-nums">{formatDateTime(notice.createdAt)}</span>
                </div>
                <p className="text-base text-slate-900 mt-2 leading-relaxed whitespace-pre-line">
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
