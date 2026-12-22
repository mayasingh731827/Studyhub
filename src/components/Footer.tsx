import { ADMIN_NAME, type PageId } from '../types/studyhub';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white mt-20">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-sm font-bold text-slate-900">
            StudyHub Class 8
          </p>
          <p className="text-xs text-slate-500 mt-1">
            © {new Date().getFullYear()} StudyHub · Administered by {ADMIN_NAME} · Stored locally in this browser
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Notes
          </button>
          <button
            type="button"
            onClick={() => onNavigate('homework')}
            className="hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Homework
          </button>
          <button
            type="button"
            onClick={() => onNavigate('videos')}
            className="hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Lectures
          </button>
          <button
            type="button"
            onClick={() => onNavigate('announcements')}
            className="hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Updates
          </button>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Admin {ADMIN_NAME}
          </button>
        </nav>
      </div>
    </footer>
  );
}
