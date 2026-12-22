import { useMemo, useState } from 'react';
import { Download, ExternalLink, Search, X } from 'lucide-react';
import {
  ADMIN_NAME,
  RESOURCE_TYPES,
  SUBJECTS,
  type PageId,
  type ResourceType,
  type StudyResource,
  type Subject,
} from '../types/studyhub';
import { formatFileSize, formatShortDate } from '../utils/storage';
import { ConfirmButton } from './ConfirmButton';

interface ResourcesPageProps {
  mode: 'notes' | 'homework' | 'materials';
  resources: StudyResource[];
  initialSubject: Subject | '';
  isAdmin: boolean;
  onDelete: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

type CategoryFilter = 'All' | ResourceType;

export function ResourcesPage({
  mode,
  resources,
  initialSubject,
  isAdmin,
  onDelete,
  onNavigate,
}: ResourcesPageProps) {
  const defaultFilter: CategoryFilter =
    mode === 'notes' ? 'Notes' : mode === 'homework' ? 'Homework' : 'All';
  const [category, setCategory] = useState<CategoryFilter>(defaultFilter);
  const [subject, setSubject] = useState<string>(initialSubject);
  const [query, setQuery] = useState('');

  const filterOptions: CategoryFilter[] =
    mode === 'materials'
      ? ['All', ...RESOURCE_TYPES]
      : mode === 'notes'
      ? ['Notes', 'Revision Notes', 'NCERT Solutions', 'PDF Books', 'All']
      : ['Homework', 'Assignment', 'Important Questions', 'Previous Test Papers', 'All'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...resources].reverse().filter((item) => {
      if (category !== 'All' && item.type !== category) return false;
      if (subject && item.subject !== subject) return false;
      if (q) {
        const hay = `${item.title} ${item.description} ${item.subject} ${item.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [resources, category, subject, query]);

  const hasFilters = Boolean(subject || query.trim() || category !== defaultFilter);

  const heading =
    mode === 'notes'
      ? 'Study notes'
      : mode === 'homework'
      ? 'Homework & assignments'
      : 'Study material library';

  return (
    <div className="space-y-7 sh-animate-in">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 tracking-wide mb-2">
          Class 8 learning library
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {heading}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
          Browse notes, homework, assignments, NCERT solutions, PDF books, and revision sheets shared by Admin {ADMIN_NAME}.
        </p>
      </header>

      {/* Interactive Filter Controls */}
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label="Filter by material type"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 dark:bg-white/5 border border-transparent dark:border-white/10 rounded-xl w-fit"
        >
          {filterOptions.map((option) => {
            const active = category === option;
            return (
              <button
                key={option}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(option)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {option === 'All' ? 'All materials' : option}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-4">
            <label htmlFor="resource-subject-filter" className="sr-only">
              Filter by subject
            </label>
            <select
              id="resource-subject-filter"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full h-11 px-3.5 bg-white dark:bg-[#0d172b] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="">All subjects</option>
              {SUBJECTS.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-8 relative">
            <label htmlFor="resource-search" className="sr-only">
              Search materials
            </label>
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="resource-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by chapter, title, or topic..."
              className="w-full h-11 pl-10 pr-9 bg-white dark:bg-[#0d172b] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results List */}
      <section aria-live="polite">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
          <span className="tabular-nums">
            Showing {filtered.length} {filtered.length === 1 ? 'material' : 'materials'}
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setCategory(defaultFilter);
                setSubject('');
                setQuery('');
              }}
              className="font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center border-b border-slate-200 dark:border-white/10">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {resources.length === 0
                ? 'No study materials uploaded yet'
                : 'No matching materials found'}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-md mx-auto">
              {resources.length === 0
                ? `When Admin ${ADMIN_NAME} publishes notes or homework, they will appear right here.`
                : 'Try choosing a different subject, category, or search term.'}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              {resources.length === 0 ? (
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Open Admin {ADMIN_NAME}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setSubject('');
                    setQuery('');
                  }}
                  className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Show all materials
                </button>
              )}
            </div>
          </div>
        ) : (
          <ul className="divide-y divide-slate-200 dark:divide-white/10 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 overflow-hidden mt-3">
            {filtered.map((item) => (
              <li
                key={item.id}
                className="px-5 py-5 flex flex-col md:flex-row md:items-start justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-white/[0.03] transition-colors"
              >
                <div className="min-w-0 max-w-2xl">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-blue-700 dark:text-blue-400">{item.subject}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="text-violet-700 dark:text-violet-300">{item.type}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="tabular-nums">{formatShortDate(item.createdAt)}</span>
                    {item.fileSize ? (
                      <>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="font-mono">{formatFileSize(item.fileSize)}</span>
                      </>
                    ) : null}
                  </div>
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mt-1">
                    {item.title}
                  </h2>
                  {item.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed whitespace-pre-line">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {item.fileDataUrl && (
                    <a
                      href={item.fileDataUrl}
                      download={item.fileName || 'studyhub.pdf'}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-500/25 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  )}
                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-100 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-white/15 transition-colors whitespace-nowrap"
                    >
                      <span>Open link</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {isAdmin && <ConfirmButton onConfirm={() => onDelete(item.id)} />}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
