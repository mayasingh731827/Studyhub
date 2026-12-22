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
    <div className="space-y-16">
      {/* Split Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-2">
        <div className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-8">
          <p className="text-xs font-semibold text-blue-700 tracking-wide mb-4">
            Class 8 digital classroom · Admin: {ADMIN_NAME}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.08] max-w-xl">
            Learn better. Grow together.
          </h1>
          <p className="text-base text-slate-600 leading-relaxed mt-5 max-w-lg">
            Everything your Class 8 section needs in one calm, organized space. Browse chapter notes, homework sheets, assignments, video lectures, and class updates curated by {ADMIN_NAME}.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Explore study materials</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Manage as {ADMIN_NAME}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] lg:min-h-[400px] rounded-2xl overflow-hidden bg-slate-200 border border-slate-200/80">
          {!heroError ? (
            <img
              src={HERO_IMAGE}
              alt="Sunlit Class 8 study desk with notebooks, textbook, and brass compass"
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#101e3b] via-[#1c3570] to-[#254edb] flex items-end p-8">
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
      <section aria-label="Classroom library summary" className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200 overflow-hidden">
        <button
          type="button"
          onClick={() => onNavigate('notes')}
          className="text-left p-6 hover:bg-slate-50 transition-colors cursor-pointer border-r border-slate-200 lg:border-r-0"
        >
          <span className="font-display text-3xl font-bold text-slate-900 tabular-nums block">
            {notesCount}
          </span>
          <span className="text-xs font-medium text-slate-500 mt-1 block">
            Study notes
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('homework')}
          className="text-left p-6 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <span className="font-display text-3xl font-bold text-slate-900 tabular-nums block">
            {tasksCount}
          </span>
          <span className="text-xs font-medium text-slate-500 mt-1 block">
            Homework &amp; tasks
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('videos')}
          className="text-left p-6 hover:bg-slate-50 transition-colors cursor-pointer border-r border-slate-200 lg:border-r-0"
        >
          <span className="font-display text-3xl font-bold text-slate-900 tabular-nums block">
            {videosCount}
          </span>
          <span className="text-xs font-medium text-slate-500 mt-1 block">
            Video lectures
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('announcements')}
          className="text-left p-6 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <span className="font-display text-3xl font-bold text-slate-900 tabular-nums block">
            {updatesCount}
          </span>
          <span className="text-xs font-medium text-slate-500 mt-1 block">
            Class updates
          </span>
        </button>
      </section>

      {/* Explore Subjects */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Explore subjects
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Class 8 curriculum across all seven core subjects.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            View full library →
          </button>
        </div>

        {/* 4 Primary Illustrated Subject Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {photoSubjects.map((subject) => {
            const meta = SUBJECT_METADATA[subject];
            const count = countForSubject(subject);
            const isBroken = failedImages[subject];

            return (
              <button
                key={subject}
                type="button"
                onClick={() => onNavigate('notes', subject)}
                className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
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
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                      <span className="font-display text-3xl font-bold text-slate-300">
                        {meta.index}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="text-xs text-slate-500 tabular-nums">
                    <span>{meta.index}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>
                      {count} {count === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 mt-1.5 group-hover:text-blue-700 transition-colors">
                    {meta.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {meta.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* 3 Typographic Language & Humanities Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {editorialSubjects.map((subject) => {
            const meta = SUBJECT_METADATA[subject];
            const count = countForSubject(subject);

            return (
              <button
                key={subject}
                type="button"
                onClick={() => onNavigate('notes', subject)}
                className="group text-left bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-300 transition-colors cursor-pointer flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                    <span>
                      {meta.index}
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      {count} {count === 1 ? 'item' : 'items'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mt-2.5 group-hover:text-blue-700 transition-colors">
                    {meta.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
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
          <div className="flex items-end justify-between pb-4 border-b border-slate-200">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Recently added
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              View all →
            </button>
          </div>

          {recentResources.length === 0 ? (
            <div className="py-12 border-b border-slate-200">
              <p className="text-sm font-medium text-slate-800">
                No study materials uploaded yet.
              </p>
              <p className="text-xs text-slate-500 mt-1 max-w-md leading-relaxed">
                Admin {ADMIN_NAME} can publish chapter notes, PDF worksheets, homework, and important questions from the Admin panel.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
              >
                <span>Open Admin {ADMIN_NAME}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 border-b border-slate-200">
              {recentResources.map((item) => (
                <li
                  key={item.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">
                      <span>{item.subject}</span>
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
                    <h3 className="text-sm font-semibold text-slate-900 mt-1 truncate">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {item.fileDataUrl && (
                      <a
                        href={item.fileDataUrl}
                        download={item.fileName || 'studyhub.pdf'}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100 transition-colors whitespace-nowrap"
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
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors whitespace-nowrap"
                      >
                        <span>Open link</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="flex items-end justify-between pb-4 border-b border-slate-200">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Latest updates
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('announcements')}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              All updates →
            </button>
          </div>

          {recentAnnouncements.length === 0 ? (
            <div className="py-12 border-b border-slate-200">
              <p className="text-sm font-medium text-slate-800">
                No announcements right now.
              </p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Exam notices, timetable reminders, and class updates posted by {ADMIN_NAME} will appear here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 border-b border-slate-200">
              {recentAnnouncements.map((notice) => (
                <li key={notice.id} className="py-4">
                  <p className="text-xs text-slate-500">
                    <span>{notice.level}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{notice.subject}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="tabular-nums">{formatShortDate(notice.createdAt)}</span>
                  </p>
                  <p className="text-sm text-slate-800 mt-1.5 leading-relaxed">
                    {notice.text}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
