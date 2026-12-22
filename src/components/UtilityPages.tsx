import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  Mail,
  Moon,
  RotateCcw,
  Share2,
  ShieldCheck,
  Star,
  Sun,
} from 'lucide-react';
import { type DisplayMode } from '../hooks/useDisplayMode';
import { type ThemeMode } from '../hooks/useTheme';
import { ADMIN_EMAIL, ADMIN_NAME, SHARED_APP_URL } from '../types/studyhub';
import { ConfirmButton } from './ConfirmButton';
import { PWAInstallButton } from './PWAInstallButton';

export function PrivacyPolicyPage() {
  return (
    <div className="space-y-6 max-w-3xl sh-animate-in">
      <header>
        <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 mb-1.5">
          Legal &amp; transparency
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
          Last updated: 22 December 2026 · Study Hub Class 8
        </p>
      </header>

      <div className="space-y-5 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <section>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
            1. Local data storage
          </h2>
          <p>
            Study Hub currently runs as an installable Progressive Web App (PWA) without a remote cloud database. Notes, PDFs you upload in Admin mode, timetable entries, exam countdown settings, theme preferences, and submitted feedback are stored strictly inside your own device&apos;s browser storage (localStorage and sessionStorage).
          </p>
        </section>

        <section>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
            2. Student privacy &amp; accounts
          </h2>
          <p>
            Students do not need to create an account, enter a phone number, or share personal details to read notes, homework, or lectures. No personal analytics, advertising trackers, or location tracking are used in this app.
          </p>
        </section>

        <section>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
            3. Permissions &amp; third-party links
          </h2>
          <p>
            Study Hub does not request camera, microphone, contacts, or GPS permissions. Video lectures embed YouTube using privacy-enhanced mode (youtube-nocookie.com), and textbook links open official NCERT web pages (ncert.nic.in). File pickers are triggered only when Admin {ADMIN_NAME} manually selects a PDF or JSON backup to import.
          </p>
        </section>

        <section>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
            4. Uploaded content &amp; deletion
          </h2>
          <p>
            All materials added through the Admin panel stay on this browser until cleared via Settings or Admin Backup. Feedback entered in the Rate Our App form is stored locally on the device for Admin review.
          </p>
        </section>

        <section className="pt-4 border-t border-slate-200 dark:border-white/10">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
            5. Contact
          </h2>
          <p>
            Questions about Study Hub? Email Admin {ADMIN_NAME} at{' '}
            <a
              href={`mailto:${ADMIN_EMAIL}`}
              className="text-blue-700 dark:text-blue-400 underline underline-offset-2"
            >
              {ADMIN_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

interface RateAppPageProps {
  onSubmitFeedback: (rating: number, comment: string, studentName?: string) => void;
}

export function RateAppPage({ onSubmitFeedback }: RateAppPageProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [studentName, setStudentName] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitFeedback(rating, comment.trim(), studentName.trim() || undefined);
    setSubmitted(true);
    setComment('');
    setStudentName('');
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto py-12 text-center space-y-4 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-8 sh-animate-in">
        <span className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </span>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Thank you for your feedback
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Your {rating}-star feedback has been saved inside Admin {ADMIN_NAME}&apos;s feedback inbox on this device. You can also email {ADMIN_EMAIL} to share suggestions directly.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white text-xs font-semibold cursor-pointer"
          >
            Send another
          </button>
          <a
            href={`mailto:${ADMIN_EMAIL}?subject=${encodeURIComponent(
              `Study Hub Feedback (${rating}/5)`
            )}`}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
          >
            Email Admin
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl space-y-6 sh-animate-in">
      <header>
        <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 mb-1.5">
          Student feedback
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Rate Study Hub
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
          Tell Admin {ADMIN_NAME} what helps you most or which chapter notes you want next.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-6 space-y-5"
      >
        <div>
          <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
            Your rating
          </span>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= (hoverRating || rating);
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      filled
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-300 dark:text-slate-600'
                    }`}
                  />
                </button>
              );
            })}
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 ml-2 tabular-nums">
              {rating}/5
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="fb-name"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
          >
            Your name (optional)
          </label>
          <input
            id="fb-name"
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="e.g. Aarav, Class 8A"
            className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="fb-comment"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
          >
            Feedback
          </label>
          <textarea
            id="fb-comment"
            required
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share suggestions, missing chapters, or any issue you noticed..."
            className="w-full p-3.5 rounded-xl bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none resize-y"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-semibold transition-all cursor-pointer"
        >
          Submit feedback
        </button>

        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Note: Study Hub is not listed on the Play Store yet, so feedback is sent locally to Admin {ADMIN_NAME}&apos;s feedback manager rather than an external store link.
        </p>
      </form>
    </div>
  );
}

interface HelpSupportPageProps {
  onNotify: (text: string, tone: 'success' | 'error') => void;
}

export function HelpSupportPage({ onNotify }: HelpSupportPageProps) {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ADMIN_EMAIL);
      onNotify('Admin email copied.', 'success');
    } catch {
      onNotify('Please copy the email address manually.', 'error');
    }
  };

  const faqs = [
    [
      'Do students need to log in?',
      'No. Classmates can open Study Hub and browse all notes, NCERT chapters, homework, video lectures, and announcements right away without creating an account.',
    ],
    [
      'How do I install Study Hub on Android or iPhone?',
      'Tap "Install app" on the Home or About screen (or use your browser menu → Add to Home screen). It launches fullscreen with a dark app bar and bottom navigation.',
    ],
    [
      'Why do uploaded notes stay on one device?',
      'Because this version stores uploads in browser storage without a cloud server. Use Admin Vansh → Backup & share to export a JSON file and share it with classmates.',
    ],
    [
      'How can I request a missing chapter or report a broken link?',
      `Use the Rate Our App feedback form or email Admin ${ADMIN_NAME} directly at ${ADMIN_EMAIL}.`,
    ],
  ];

  return (
    <div className="space-y-6 max-w-3xl sh-animate-in">
      <header>
        <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 mb-1.5">
          Student help centre
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Help &amp; Support
        </h1>
      </header>

      <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 overflow-hidden">
        {faqs.map(([q, a]) => (
          <div key={q} className="p-5">
            <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              {q}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              {a}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Need direct help?
          </p>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5 break-all">
            {ADMIN_EMAIL}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={`mailto:${ADMIN_EMAIL}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email Admin</span>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-100 text-xs font-semibold cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface SettingsPageProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  displayMode: DisplayMode;
  onToggleDisplayMode: () => void;
  onReplaySplash: () => void;
  onShare: () => void;
  onClearAll: () => void;
}

export function SettingsPage({
  theme,
  onToggleTheme,
  displayMode,
  onToggleDisplayMode,
  onReplaySplash,
  onShare,
  onClearAll,
}: SettingsPageProps) {
  return (
    <div className="space-y-6 max-w-2xl sh-animate-in">
      <header>
        <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 mb-1.5">
          Preferences
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Settings
        </h1>
      </header>

      <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 overflow-hidden">
        <div className="p-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Appearance theme
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Currently using {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-900 dark:text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-700" />}
            <span>{theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}</span>
          </button>
        </div>

        <div className="p-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Interface layout
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Compare the mobile App shell and full Website portal.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleDisplayMode}
            className="px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            {displayMode === 'app' ? 'Use Website view' : 'Use App view'}
          </button>
        </div>

        <div className="p-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Welcome splash animation
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Preview the 2-second glowing Study Hub startup screen.
            </p>
          </div>
          <button
            type="button"
            onClick={onReplaySplash}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay</span>
          </button>
        </div>

        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Install &amp; share Study Hub
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 break-all">
              {SHARED_APP_URL}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <PWAInstallButton variant="subtle" showGuideWhenUnavailable />
            <button
              type="button"
              onClick={onShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>
        </div>

        <div className="p-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Reset local data
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Clears custom uploads and restores default New NCERT content.
            </p>
          </div>
          <ConfirmButton label="Reset data" onConfirm={onClearAll} />
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
        <span>Study Hub Class 8 · Progressive Web App · Admin: {ADMIN_NAME}</span>
      </div>
    </div>
  );
}
