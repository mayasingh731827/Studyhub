import { useMemo, useState } from 'react';
import { ExternalLink, Play, Search, X } from 'lucide-react';
import {
  ADMIN_NAME,
  SUBJECTS,
  type PageId,
  type VideoLecture,
} from '../types/studyhub';
import { extractYouTubeId, formatShortDate } from '../utils/storage';
import { ConfirmButton } from './ConfirmButton';

interface LecturesPageProps {
  videos: VideoLecture[];
  isAdmin: boolean;
  onDelete: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

export function LecturesPage({
  videos,
  isAdmin,
  onDelete,
  onNavigate,
}: LecturesPageProps) {
  const [subject, setSubject] = useState('');
  const [query, setQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState<VideoLecture | null>(null);
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...videos].reverse().filter((v) => {
      if (subject && v.subject !== subject) return false;
      if (q) {
        const hay = `${v.title} ${v.subject} ${v.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [videos, subject, query]);

  const activeYoutubeId = activeVideo ? extractYouTubeId(activeVideo.youtubeUrl) : null;

  return (
    <div className="space-y-7 sh-animate-in">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 tracking-wide mb-2">
          Watch, learn &amp; revise
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Video lectures
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
          Curated YouTube lessons selected by Admin {ADMIN_NAME} covering Class 8 chapters.
        </p>
      </header>

      {/* Filter Row */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-4">
          <label htmlFor="video-subject-filter" className="sr-only">
            Filter lectures by subject
          </label>
          <select
            id="video-subject-filter"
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
          <label htmlFor="video-search" className="sr-only">
            Search lectures
          </label>
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="video-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lecture title or chapter..."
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

      {/* Inline Featured Player */}
      {activeVideo && activeYoutubeId && (
        <section className="bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
          <div className="aspect-video w-full bg-slate-950">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${activeYoutubeId}`}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
          <div className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-blue-700 dark:text-blue-400">{activeVideo.subject}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="tabular-nums">{formatShortDate(activeVideo.createdAt)}</span>
              </p>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-1">
                {activeVideo.title}
              </h2>
              {activeVideo.description && (
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{activeVideo.description}</p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={activeVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-100 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-white/15 transition-colors cursor-pointer"
              >
                Close player
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Lecture Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center border-t border-b border-slate-200 dark:border-white/10">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {videos.length === 0
              ? 'No video lectures added yet'
              : 'No matching lectures found'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-md mx-auto">
            {videos.length === 0
              ? `Admin ${ADMIN_NAME} can paste YouTube lesson links in the Admin panel.`
              : 'Try clearing your search or selecting All subjects.'}
          </p>
          {videos.length === 0 && (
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((video) => {
            const ytId = extractYouTubeId(video.youtubeUrl);
            const showFallback = !ytId || brokenThumbs[video.id];
            const isPlaying = activeVideo?.id === video.id;

            return (
              <article
                key={video.id}
                className={`bg-white dark:bg-[#0d172b] border rounded-2xl overflow-hidden flex flex-col transition-colors ${
                  isPlaying
                    ? 'border-blue-600 dark:border-blue-400'
                    : 'border-slate-200 dark:border-white/10'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="relative aspect-video w-full bg-[#101e3b] overflow-hidden group cursor-pointer text-left"
                >
                  {!showFallback ? (
                    <img
                      src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                      alt={`${video.title} video thumbnail`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenThumbs((prev) => ({ ...prev, [video.id]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0d1933] to-[#3b1c7a] flex flex-col justify-end p-5">
                      <span className="text-xs font-medium text-blue-200">
                        {video.subject}
                      </span>
                      <span className="font-display text-lg font-bold text-white line-clamp-2 mt-0.5">
                        {video.title}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-slate-950/30 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                      <Play className="w-5 h-5 fill-slate-900 ml-0.5" />
                    </span>
                  </div>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-blue-700 dark:text-blue-400">{video.subject}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="tabular-nums">{formatShortDate(video.createdAt)}</span>
                    </div>
                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mt-1">
                      {video.title}
                    </h2>
                    {video.description && (
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                        {video.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-white/10">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="px-3.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-500/25 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {isPlaying ? 'Now playing' : 'Watch here'}
                      </button>
                      <a
                        href={video.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>YouTube</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    {isAdmin && <ConfirmButton onConfirm={() => onDelete(video.id)} />}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
