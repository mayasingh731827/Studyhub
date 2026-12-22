import { useState } from 'react';
import {
  CalendarClock,
  GraduationCap,
  Moon,
  Plus,
  Settings,
  Shield,
  Star,
  Sun,
  Trash2,
  Video,
} from 'lucide-react';
import { getQuoteOfTheDay } from '../data/quotes';
import { type ThemeMode } from '../hooks/useTheme';
import {
  ADMIN_EMAIL,
  ADMIN_NAME,
  SUBJECTS,
  type ExamCountdown,
  type PageId,
  type StudyHubData,
  type Subject,
  type TimetableSlot,
} from '../types/studyhub';
import { generateId } from '../utils/storage';

interface ProfilePageProps {
  data: StudyHubData;
  isAdmin: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  timetable: TimetableSlot[];
  onSaveTimetable: (slots: TimetableSlot[]) => void;
  countdown: ExamCountdown;
  onSaveCountdown: (next: ExamCountdown) => void;
  onNavigate: (page: PageId) => void;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function ProfilePage({
  data,
  isAdmin,
  theme,
  onToggleTheme,
  timetable,
  onSaveTimetable,
  countdown,
  onSaveCountdown,
  onNavigate,
}: ProfilePageProps) {
  const quote = getQuoteOfTheDay();
  const [day, setDay] = useState('Monday');
  const [subject, setSubject] = useState<Subject>('Mathematics');
  const [time, setTime] = useState('5:00 PM – 6:00 PM');

  const daysLeft = (() => {
    const target = new Date(`${countdown.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return Number.isNaN(diff) ? 0 : Math.max(0, diff);
  })();

  const handleAddSlot = () => {
    if (!time.trim()) return;
    onSaveTimetable([
      ...timetable,
      { id: generateId(), day, subject, time: time.trim() },
    ]);
  };

  return (
    <div className="space-y-6 sh-animate-in">
      {/* Header Card */}
      <section className="rounded-2xl bg-gradient-to-br from-[#0d1933] via-[#132248] to-[#2e1a63] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
            <GraduationCap className="w-7 h-7 text-blue-200" />
          </div>
          <div>
            <h1 className="font-display text-xl font-extrabold">
              Class 8 Student Hub
            </h1>
            <p className="text-xs text-blue-100/80 mt-0.5 break-all">
              Admin: {ADMIN_NAME} · {ADMIN_EMAIL}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>{isAdmin ? `Admin (${ADMIN_NAME})` : 'Admin'}</span>
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-4 text-center">
          <span className="font-display text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
            {data.resources.length}
          </span>
          <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Materials
          </span>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-4 text-center">
          <span className="font-display text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
            {data.videos.length}
          </span>
          <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Lectures
          </span>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-4 text-center">
          <span className="font-display text-2xl font-extrabold text-blue-700 dark:text-violet-300 tabular-nums">
            {daysLeft}
          </span>
          <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Days to exam
          </span>
        </div>
      </section>

      {/* Daily Motivation */}
      <section className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-5">
        <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 mb-1.5">
          Quote of the Day
        </p>
        <p className="font-display text-base font-bold text-slate-900 dark:text-white leading-snug">
          “{quote.text}”
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
          — {quote.author}
        </p>
      </section>

      {/* Exam Countdown */}
      <section className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white">
            <CalendarClock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h2 className="font-display text-base font-bold">Exam countdown</h2>
          </div>
          <span className="text-sm font-extrabold text-blue-700 dark:text-violet-300 tabular-nums">
            {daysLeft} days left
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            aria-label="Exam name"
            value={countdown.title}
            onChange={(e) =>
              onSaveCountdown({ ...countdown, title: e.target.value })
            }
            className="h-10 px-3 rounded-xl bg-slate-50 dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 text-sm text-slate-900 dark:text-white"
          />
          <input
            type="date"
            aria-label="Exam date"
            value={countdown.date}
            onChange={(e) =>
              onSaveCountdown({ ...countdown, date: e.target.value })
            }
            className="h-10 px-3 rounded-xl bg-slate-50 dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 text-sm text-slate-900 dark:text-white"
          />
        </div>
      </section>

      {/* Study Timetable */}
      <section className="rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 p-5 space-y-4">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Study timetable
        </h2>

        <ul className="divide-y divide-slate-100 dark:divide-white/10">
          {timetable.map((slot) => (
            <li
              key={slot.id}
              className="py-2.5 flex items-center justify-between gap-3 text-sm"
            >
              <div className="min-w-0">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {slot.day}
                </span>
                <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>
                <span className="text-blue-700 dark:text-blue-400 font-medium">
                  {slot.subject}
                </span>
                <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {slot.time}
                </span>
              </div>
              <button
                type="button"
                aria-label={`Remove ${slot.day} slot`}
                onClick={() =>
                  onSaveTimetable(timetable.filter((item) => item.id !== slot.id))
                }
                className="p-1.5 text-slate-400 hover:text-red-500 cursor-pointer shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-slate-100 dark:border-white/10">
          <select
            aria-label="Day"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="sm:col-span-3 h-10 px-2.5 rounded-xl bg-slate-50 dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 text-xs text-slate-900 dark:text-white"
          >
            {DAYS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <select
            aria-label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value as Subject)}
            className="sm:col-span-4 h-10 px-2.5 rounded-xl bg-slate-50 dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 text-xs text-slate-900 dark:text-white"
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <input
            type="text"
            aria-label="Study time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            placeholder="5:00 PM – 6:00 PM"
            className="sm:col-span-3 h-10 px-2.5 rounded-xl bg-slate-50 dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 text-xs text-slate-900 dark:text-white"
          />
          <button
            type="button"
            onClick={handleAddSlot}
            className="sm:col-span-2 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </section>

      {/* Quick Shortcuts */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="p-4 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 hover:border-blue-400 transition-colors flex items-center gap-3 text-left cursor-pointer"
        >
          <Video className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            Intro video
          </span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('rate')}
          className="p-4 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 hover:border-blue-400 transition-colors flex items-center gap-3 text-left cursor-pointer"
        >
          <Star className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            Rate Study Hub
          </span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('settings')}
          className="p-4 rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 hover:border-blue-400 transition-colors flex items-center gap-3 text-left cursor-pointer"
        >
          <Settings className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            Settings
          </span>
        </button>
      </section>
    </div>
  );
}
