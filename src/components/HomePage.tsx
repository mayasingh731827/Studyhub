import { useState } from 'react';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import {
  ADMIN_NAME,
  HERO_IMAGE,
  SUBJECTS,
  SUBJECT_METADATA,
  type PageId,
  type StudyHubData,
  type Subject,
} from '../types/studyhub';
import { formatFileSize, formatShortDate } from '../utils/storage';
import { PWAInstallButton } from './PWAInstallButton';

interface HomePageProps {
  data: StudyHubData;
  onNavigate: (page: PageId, subject?: Subject) => void;
}

export function HomePage({ data, onNavigate }: HomePageProps) {
  const [heroError, setHeroError] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const notesCount = data.resources.filter((r) => r.type === 'Notes').length;
  const tasksCount = data.resources.filter(
    (r) => r.type === 'Homework' || r.type === 'Assignment' || r.type === 'Important Questions'
  ).length;
  const videosCount = data.videos.length;
  const updatesCount = data.announcements.length;

  const photoSubjects = SUBJECTS.slice(0, 4);
  const editorialSubjects = SUBJECTS.slice(4);

  const recentResources = [...data.resources].reverse().slice(0, 4);
  const recentAnnouncements = [...data.announcements].reverse().slice(0, 3);

  const countForSubject = (subject: Subject) =>
    data.resources.filter((r) => r.subject === subject).length +
    data.videos.filter((v) => v.subject === subject).length;

  return (
    <div className="space-y-16 sh-animate-in">
      {/* Website Editorial Banner Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-[#060b16] via-[#0f1f44] to-[#2e1760] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch border border-white/10">
        <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
          <p className="text-xs font-semibold text-blue-200 tracking-wide mb-4">
            Class 8 digital classroom · Admin: {ADMIN_NAME}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] max-w-xl">
            Learn better. Grow together.
          </h1>
          <p className="text-base text-blue-100/90 leading-relaxed mt-5 max-w-lg">
            Your complete Class 8 library for New NCERT chapter notes, Science (<em>Curiosity</em>), Social Science (<em>Exploring Society</em>), homework, embedded YouTube lectures, and class updates curated by {ADMIN_NAME}.
          </p>
          <div className="flex flex-wrap items-center gap-3.5 mt-8">
            <button
              type="button"
              onClick={() => onNavigate('subjects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-[#101e3b] text-sm font-bold hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Explore NCERT chapters</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Watch intro video</span>
            </button>
            <PWAInstallButton variant="subtle" />
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[300px] lg:min-h-full bg-[#101e3b]">
          {!heroError ? (
            <img
              src={HERO_IMAGE}
              alt="Sunlit Class 8 study desk with notebooks, textbook, and brass compass"
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#060b16] via-[#1c3570] to-[#3b1c7a] flex items-end p-8">
              <div className="text-white">
                <p className="text-xs font-medium text-blue-200">StudyHub Class 8</p>
                <p className="font-display text-2xl font-bold mt-1">
                  Curated notes &amp; lectures by {ADMIN_NAME}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Full-width KPI Strip */}
      <section
        aria-label="Classroom library summary"
        className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d172b] rounded-2xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-white/10 overflow-hidden"
      >
        <button
          type="button"
          onClick={() => onNavigate('notes')}
          className="text-left p-6 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer border-r border-slate-200 dark:border-white/10 lg:border-r-0"
        >
          <span className="font-display text-3xl font-bold text-slate-900 dark:text-white tabular-nums block">
            {notesCount}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 block">
            Study notes
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('homework')}
          className="text-left p-6 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
        >
          <span className="font-display text-3xl font-bold text-slate-900 dark:text-white tabular-nums block">
            {tasksCount}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 block">
            Homework &amp; tasks
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('videos')}
          className="text-left p-6 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer border-r border-slate-200 dark:border-white/10 lg:border-r-0"
        >
          <span className="font-display text-3xl font-bold text-slate-900 dark:text-white tabular-nums block">
            {videosCount}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 block">
            Video lectures
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('announcements')}
          className="text-left p-6 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
        >
          <span className="font-display text-3xl font-bold text-slate-900 dark:text-white tabular-nums block">
            {updatesCount}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 block">
            Class updates
          </span>
        </button>
      </section>

      {/* Explore Subjects */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Explore subjects
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Class 8 curriculum across all seven core subjects.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('subjects')}
            className="text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            Open NCERT Part 2 →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {photoSubjects.map((subject) => {
            const meta = SUBJECT_METADATA[subject];
            const count = countForSubject(subject);
            const isBroken = failedImages[subject];

            return (
              <button
                key={subject}
                type="button"
                onClick={() => onNavigate('materials', subject)}
                className="group text-left bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden hover:border-blue-400 dark:hover:border-blue-500/60 transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                  {meta.image && !isBroken ? (
                    <img
                      src={meta.image}
                      alt={`${meta.name} textbook study materials`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [subject]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                      <span className="font-display text-3xl font-bold text-slate-300 dark:text-slate-700">
                        {meta.index}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>{meta.index}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>
                      {count} {count === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mt-1.5 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                    {meta.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {meta.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {editorialSubjects.map((subject) => {
            const meta = SUBJECT_METADATA[subject];
            const count = countForSubject(subject);

            return (
              <button
                key={subject}
                type="button"
                onClick={() => onNavigate(subject === 'Social Science' ? 'subjects' : 'materials', subject)}
                className="group text-left bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:border-blue-400 dark:hover:border-blue-500/60 transition-colors cursor-pointer flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>
                      {meta.index}
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      {count} {count === 1 ? 'item' : 'items'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-700 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-2.5 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                    {meta.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {meta.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recently Added & Class Updates */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-2">
        <div className="lg:col-span-7">
          <div className="flex items-end justify-between pb-4 border-b border-slate-200 dark:border-white/10">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Recently added
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('materials')}
              className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              View all →
            </button>
          </div>

          <ul className="divide-y divide-slate-200 dark:divide-white/10 border-b border-slate-200 dark:border-white/10">
            {recentResources.map((item) => (
              <li
                key={item.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-blue-700 dark:text-blue-400 font-medium">{item.subject}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{item.type}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="tabular-nums">{formatShortDate(item.createdAt)}</span>
                    {item.fileSize ? (
                      <>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="font-mono">{formatFileSize(item.fileSize)}</span>
                      </>
                    ) : null}
                  </p>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mt-1 truncate">
                    {item.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {item.fileDataUrl && (
                    <a
                      href={item.fileDataUrl}
                      download={item.fileName || 'studyhub.pdf'}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-500/25 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </a>
                  )}
                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-white/15 transition-colors whitespace-nowrap"
                    >
                      <span>Open link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="flex items-end justify-between pb-4 border-b border-slate-200 dark:border-white/10">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Latest updates
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('announcements')}
              className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              All updates →
            </button>
          </div>

          <ul className="divide-y divide-slate-200 dark:divide-white/10 border-b border-slate-200 dark:border-white/10">
            {recentAnnouncements.map((notice) => (
              <li key={notice.id} className="py-4">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="text-violet-700 dark:text-violet-300 font-medium">{notice.level}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{notice.subject}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="tabular-nums">{formatShortDate(notice.createdAt)}</span>
                </p>
                <p className="text-sm text-slate-800 dark:text-slate-200 mt-1.5 leading-relaxed">
                  {notice.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
