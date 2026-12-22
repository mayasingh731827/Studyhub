import { ADMIN_EMAIL, ADMIN_NAME, type PageId } from '../types/studyhub';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a1224] mt-20 transition-colors">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            StudyHub Class 8
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            © {new Date().getFullYear()} StudyHub · Administered by {ADMIN_NAME} ·{' '}
            <a
              href={`mailto:${ADMIN_EMAIL}`}
              className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors underline-offset-2 hover:underline"
            >
              {ADMIN_EMAIL}
            </a>
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400"
        >
          {(
            [
              ['subjects', 'Subjects'],
              ['materials', 'Materials'],
              ['videos', 'Lectures'],
              ['about', 'About'],
              ['privacy', 'Privacy'],
              ['rate', 'Rate App'],
              ['help', 'Help'],
              ['admin', `Admin ${ADMIN_NAME}`],
            ] as [PageId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
