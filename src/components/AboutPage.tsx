import { useState } from 'react';
import { Check, Copy, Mail, Smartphone } from 'lucide-react';
import { type DisplayMode } from '../hooks/useDisplayMode';
import { ADMIN_EMAIL, ADMIN_NAME, type PageId } from '../types/studyhub';
import { PromoVideoPlayer } from './PromoVideoPlayer';
import { PWAInstallButton } from './PWAInstallButton';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onNotify: (text: string, tone: 'success' | 'error') => void;
  displayMode: DisplayMode;
  onToggleDisplayMode: () => void;
}

export function AboutPage({
  onNavigate,
  onNotify,
  displayMode,
  onToggleDisplayMode,
}: AboutPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ADMIN_EMAIL);
      setCopied(true);
      onNotify('Email ID copied.', 'success');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify('Could not copy automatically. Please copy the email directly.', 'error');
    }
  };

  return (
    <div className="space-y-10 max-w-4xl sh-animate-in">
      <header className="space-y-2.5">
        <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 tracking-wide">
          About this app
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          About Study Hub Class 8
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          Study Hub is a Class 8 digital classroom app curated by Admin {ADMIN_NAME}. It organizes chapter notes, Science (<em>Curiosity</em>), Social Science (<em>Exploring Society</em>), homework practice sets, YouTube video lectures, and announcements.
        </p>
      </header>

      {/* Animated Intro Video for Students */}
      <section className="space-y-3.5">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Intro video for students
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Play this 22-second walkthrough or download it to share with your classmates on WhatsApp.
          </p>
        </div>
        <PromoVideoPlayer onNotify={onNotify} />
      </section>

      {/* Contact & Admin */}
      <section className="bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Admin &amp; contact
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {ADMIN_NAME}
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2 break-all">
            <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <a
              href={`mailto:${ADMIN_EMAIL}`}
              className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors underline-offset-2 hover:underline"
            >
              {ADMIN_EMAIL}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={`mailto:${ADMIN_EMAIL}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#101e3b] dark:bg-blue-600 text-white text-xs font-semibold hover:bg-[#1a2f5c] dark:hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email {ADMIN_NAME}</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 text-slate-800 dark:text-slate-100 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Install as App & Android APK Guide */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
              <Smartphone className="w-4 h-4" />
              <span className="text-xs font-semibold">Mobile &amp; desktop app</span>
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Install Study Hub right now
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Study Hub is built as an installable Progressive Web App with offline support and a dedicated mobile app interface.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <PWAInstallButton variant="primary" showGuideWhenUnavailable />
            <button
              type="button"
              onClick={onToggleDisplayMode}
              className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 text-slate-800 dark:text-slate-100 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              {displayMode === 'app' ? 'Switch to Website view' : 'Preview App view'}
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 space-y-3">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Android APK / AAB packaging
          </p>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            How to package an APK from Study Hub
          </h2>
          <ol className="text-sm text-slate-600 dark:text-slate-300 list-decimal list-inside space-y-2 leading-relaxed">
            <li>Publish Study Hub so your live HTTPS link is updated.</li>
            <li>Open <strong>pwabuilder.com</strong> and paste your live Study Hub URL.</li>
            <li>Select <strong>Package for stores → Android</strong> to download a signed <strong>.apk</strong> and <strong>.aab</strong> bundle.</li>
          </ol>
        </div>
      </section>

      <section className="border-t border-slate-200 dark:border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4 text-xs font-semibold text-blue-700 dark:text-blue-400">
          <button type="button" onClick={() => onNavigate('privacy')} className="hover:underline cursor-pointer">
            Privacy Policy
          </button>
          <button type="button" onClick={() => onNavigate('rate')} className="hover:underline cursor-pointer">
            Rate Our App
          </button>
          <button type="button" onClick={() => onNavigate('help')} className="hover:underline cursor-pointer">
            Help &amp; Support
          </button>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('subjects')}
          className="px-4 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-500/25 transition-colors cursor-pointer whitespace-nowrap"
        >
          Browse NCERT chapters
        </button>
      </section>
    </div>
  );
}
