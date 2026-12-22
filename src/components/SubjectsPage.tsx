import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FlaskConical,
  Globe2,
  Landmark,
  ScrollText,
} from 'lucide-react';
import {
  SCIENCE_CURIOSITY_CHAPTERS,
  SST_CHAPTERS,
  type NCERTChapter,
} from '../data/ncertCurriculum';
import {
  OFFICIAL_NCERT_URL,
  SUBJECTS,
  SUBJECT_METADATA,
  type PageId,
  type StudyHubData,
  type Subject,
} from '../types/studyhub';

interface SubjectsPageProps {
  data: StudyHubData;
  initialTab?: 'all' | 'science' | 'sst';
  onNavigate: (page: PageId, subject?: Subject) => void;
}

type SstBranch = 'History' | 'Geography' | 'Civics';

export function SubjectsPage({
  data,
  initialTab = 'all',
  onNavigate,
}: SubjectsPageProps) {
  const [section, setSection] = useState<'all' | 'science' | 'sst'>(initialTab);
  const [sstBranch, setSstBranch] = useState<SstBranch>('History');
  const [expandedId, setExpandedId] = useState<string | null>('sci-1');

  const filteredSst = SST_CHAPTERS.filter((c) => c.branch === sstBranch);

  const renderChapterList = (chapters: NCERTChapter[]) => (
    <ul className="divide-y divide-slate-200 dark:divide-white/10 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 overflow-hidden">
      {chapters.map((ch) => {
        const isOpen = expandedId === ch.id;
        return (
          <li key={ch.id} className="transition-colors">
            <button
              type="button"
              onClick={() => setExpandedId(isOpen ? null : ch.id)}
              aria-expanded={isOpen}
              className="w-full px-4 sm:px-5 py-4 flex items-start justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-xs font-mono text-blue-700 dark:text-blue-400">
                  {ch.number}
                  {ch.part !== 'Core' ? ` · ${ch.part}` : ''}
                </p>
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {ch.title}
                </h3>
              </div>
              <span className="text-slate-400 shrink-0 mt-1">
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </span>
            </button>

            {isOpen && (
              <div className="px-4 sm:px-5 pb-5 pt-1 space-y-4 bg-slate-50/70 dark:bg-[#091224] border-t border-slate-100 dark:border-white/5">
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-3">
                  {ch.summary}
                </p>

                <div>
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white mb-1.5">
                    Key revision points
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
                    {ch.keyPoints.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white mb-1.5">
                    Important practice questions
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-decimal list-inside">
                    {ch.importantQuestions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-200">Practice tip:</strong>{' '}
                  {ch.practiceTip}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={OFFICIAL_NCERT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Official NCERT PDF</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  {ch.youtubeUrl && (
                    <a
                      href={ch.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Watch lecture</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onNavigate('materials', ch.subject)}
                    className="px-3.5 py-2 rounded-lg bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-100 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Open {ch.subject} notes
                  </button>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="space-y-8 sh-animate-in">
      <header>
        <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 mb-1.5">
          Class 8 – NCERT Part 2 &amp; Core
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Subjects &amp; chapters
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
          Verified official chapters from NCERT Science (<em>Curiosity</em>) and Social Science (<em>Exploring Society: India and Beyond</em>, Parts 1 &amp; 2).
        </p>
      </header>

      {/* Filter Segmented Bar */}
      <div
        role="tablist"
        aria-label="Subject sections"
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-white/5 border border-transparent dark:border-white/10"
      >
        {(
          [
            ['all', 'All subjects'],
            ['science', 'Science (13)'],
            ['sst', 'Social Science (15)'],
          ] as ['all' | 'science' | 'sst', string][]
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={section === id}
            onClick={() => setSection(id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              section === id
                ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* All 7 Subjects Overview */}
      {section === 'all' && (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SUBJECTS.map((sub) => {
            const meta = SUBJECT_METADATA[sub];
            const count =
              data.resources.filter((r) => r.subject === sub).length +
              data.videos.filter((v) => v.subject === sub).length;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  if (sub === 'Science') setSection('science');
                  else if (sub === 'Social Science') setSection('sst');
                  else onNavigate('materials', sub);
                }}
                className="text-left p-4 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>{meta.index} · {meta.book}</span>
                  <span>{count} saved</span>
                </div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mt-1.5">
                  {meta.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {meta.subtitle}
                </p>
              </button>
            );
          })}
        </section>
      )}

      {/* Science (Curiosity) */}
      {(section === 'all' || section === 'science') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                <FlaskConical className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Science — Curiosity
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  All 13 official chapters · Notes, questions &amp; textbook links
                </p>
              </div>
            </div>
          </div>
          {renderChapterList(SCIENCE_CURIOSITY_CHAPTERS)}
        </section>
      )}

      {/* Social Science (History / Geography / Civics) */}
      {(section === 'all' || section === 'sst') && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center shrink-0">
                <Globe2 className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Social Science — Exploring Society
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Parts 1 &amp; 2 organised into History, Geography &amp; Civics
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-white/5">
              {(
                [
                  ['History', ScrollText],
                  ['Geography', Globe2],
                  ['Civics', Landmark],
                ] as [SstBranch, typeof ScrollText][]
              ).map(([branch, Icon]) => (
                <button
                  key={branch}
                  type="button"
                  onClick={() => {
                    setSstBranch(branch);
                    setExpandedId(null);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    sstBranch === branch
                      ? 'bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{branch}</span>
                </button>
              ))}
            </div>
          </div>
          {renderChapterList(filteredSst)}
        </section>
      )}
    </div>
  );
}
