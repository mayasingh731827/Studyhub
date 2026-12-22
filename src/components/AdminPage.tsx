import { useRef, useState, type FormEvent } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  FileUp,
  LogOut,
  Star,
  Upload,
  X,
} from 'lucide-react';
import {
  ADMIN_NAME,
  ANNOUNCEMENT_LEVELS,
  DEMO_ADMIN_PASSWORD,
  MAX_PDF_BYTES,
  RESOURCE_TYPES,
  SUBJECTS,
  type Announcement,
  type AnnouncementLevel,
  type ResourceType,
  type StudyHubData,
  type StudyResource,
  type Subject,
  type VideoLecture,
} from '../types/studyhub';
import {
  cloneDefaultData,
  extractYouTubeId,
  formatDateTime,
  formatFileSize,
  formatShortDate,
  generateId,
  isSafeHttpUrl,
  validateImportedData,
} from '../utils/storage';
import { ConfirmButton } from './ConfirmButton';

interface AdminPageProps {
  data: StudyHubData;
  isAdmin: boolean;
  onLogin: () => void;
  onLogout: () => void;
  onAddResource: (item: StudyResource) => boolean;
  onAddVideo: (item: VideoLecture) => boolean;
  onAddAnnouncement: (item: Announcement) => boolean;
  onDeleteResource: (id: string) => void;
  onDeleteVideo: (id: string) => void;
  onDeleteAnnouncement: (id: string) => void;
  onDeleteFeedback: (id: string) => void;
  onReplaceAllData: (nextData: StudyHubData) => boolean;
  onNotify: (text: string, tone: 'success' | 'error') => void;
}

type AdminTab = 'material' | 'video' | 'announcement' | 'manage' | 'feedback' | 'backup';
type ManageTab = 'resources' | 'videos' | 'announcements' | 'activity';

export function AdminPage({
  data,
  isAdmin,
  onLogin,
  onLogout,
  onAddResource,
  onAddVideo,
  onAddAnnouncement,
  onDeleteResource,
  onDeleteVideo,
  onDeleteAnnouncement,
  onDeleteFeedback,
  onReplaceAllData,
  onNotify,
}: AdminPageProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [tab, setTab] = useState<AdminTab>('material');
  const [manageTab, setManageTab] = useState<ManageTab>('resources');
  const [manageQuery, setManageQuery] = useState('');

  // Resource form state
  const [rTitle, setRTitle] = useState('');
  const [rSubject, setRSubject] = useState<Subject>('Mathematics');
  const [rType, setRType] = useState<ResourceType>('Notes');
  const [rDesc, setRDesc] = useState('');
  const [rExternalUrl, setRExternalUrl] = useState('');
  const [rFile, setRFile] = useState<File | null>(null);
  const [rError, setRError] = useState('');
  const [rSubmitting, setRSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Video form state
  const [vTitle, setVTitle] = useState('');
  const [vSubject, setVSubject] = useState<Subject>('Mathematics');
  const [vUrl, setVUrl] = useState('');
  const [vDesc, setVDesc] = useState('');
  const [vError, setVError] = useState('');

  // Announcement form state
  const [aText, setAText] = useState('');
  const [aSubject, setASubject] = useState<Subject | 'All Subjects'>('All Subjects');
  const [aLevel, setALevel] = useState<AnnouncementLevel>('General');
  const [aError, setAError] = useState('');

  const importInputRef = useRef<HTMLInputElement | null>(null);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password === DEMO_ADMIN_PASSWORD) {
      setLoginError('');
      setPassword('');
      onLogin();
      onNotify(`Signed in as Admin ${ADMIN_NAME}.`, 'success');
    } else {
      setLoginError('Incorrect password. Please try again.');
    }
  };

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto py-8 sm:py-14 sh-animate-in">
        <header className="mb-6">
          <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 tracking-wide mb-2">
            Owner control centre
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Admin {ADMIN_NAME} sign in
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
            Publish notes, homework sheets, YouTube lectures, and manage student feedback.
          </p>
        </header>

        <form
          onSubmit={handleLoginSubmit}
          className="bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 space-y-5"
        >
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
            >
              Admin password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (loginError) setLoginError('');
                }}
                required
                placeholder="Enter admin password"
                className="w-full h-11 px-3.5 pr-11 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {loginError && (
              <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400 mt-2">
                {loginError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-semibold transition-all cursor-pointer"
          >
            Sign in to Admin dashboard
          </button>

          <div className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Changes saved here apply in this browser only. For true password security and live updates across all classmates&apos; devices, connect a cloud backend such as Firebase.
          </div>
        </form>
      </div>
    );
  }

  const handleResourceFileChange = (file: File | null) => {
    setRError('');
    if (!file) {
      setRFile(null);
      return;
    }
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setRError('Only PDF files are supported for direct upload.');
      setRFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setRError('Please choose a PDF smaller than 3 MB, or paste a share link instead.');
      setRFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setRFile(file);
  };

  const handleResourceSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setRError('');

    const title = rTitle.trim();
    if (!title) {
      setRError('Please enter a title for this material.');
      return;
    }

    const link = rExternalUrl.trim();
    if (link && !isSafeHttpUrl(link)) {
      setRError('External link must start with https:// or http://.');
      return;
    }

    setRSubmitting(true);
    try {
      let dataUrl: string | null = null;
      if (rFile) {
        dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('Could not read the selected PDF file.'));
          reader.readAsDataURL(rFile);
        });
      }

      const saved = onAddResource({
        id: generateId(),
        title,
        subject: rSubject,
        type: rType,
        description: rDesc.trim(),
        fileDataUrl: dataUrl,
        fileName: rFile?.name ?? null,
        fileSize: rFile?.size ?? null,
        externalUrl: link || null,
        createdAt: new Date().toISOString(),
      });

      if (saved) {
        setRTitle('');
        setRDesc('');
        setRExternalUrl('');
        setRFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    } catch {
      setRError('Could not read the PDF file. Please try again.');
    } finally {
      setRSubmitting(false);
    }
  };

  const previewYoutubeId = vUrl.trim() ? extractYouTubeId(vUrl.trim()) : null;

  const handleVideoSubmit = (e: FormEvent) => {
    e.preventDefault();
    setVError('');
    const title = vTitle.trim();
    const url = vUrl.trim();
    if (!title) {
      setVError('Please enter a lecture title.');
      return;
    }
    if (!extractYouTubeId(url)) {
      setVError('Please enter a valid YouTube link (youtube.com or youtu.be).');
      return;
    }
    const saved = onAddVideo({
      id: generateId(),
      title,
      subject: vSubject,
      youtubeUrl: url,
      description: vDesc.trim(),
      createdAt: new Date().toISOString(),
    });
    if (saved) {
      setVTitle('');
      setVUrl('');
      setVDesc('');
    }
  };

  const handleAnnouncementSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAError('');
    const text = aText.trim();
    if (!text) {
      setAError('Please write an announcement message.');
      return;
    }
    const saved = onAddAnnouncement({
      id: generateId(),
      text,
      subject: aSubject,
      level: aLevel,
      createdAt: new Date().toISOString(),
    });
    if (saved) {
      setAText('');
    }
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studyhub-class8-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Backup file downloaded.', 'success');
  };

  const handleImportBackup = async (file: File | null) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const validated = validateImportedData(parsed);
      if (!validated) {
        onNotify('Invalid StudyHub backup file.', 'error');
        return;
      }
      const saved = onReplaceAllData(validated);
      if (saved) {
        onNotify('StudyHub backup restored successfully.', 'success');
      }
    } catch {
      onNotify('Could not read backup JSON file.', 'error');
    } finally {
      if (importInputRef.current) importInputRef.current.value = '';
    }
  };

  const mq = manageQuery.trim().toLowerCase();
  const filteredResources = [...data.resources].reverse().filter(
    (r) => !mq || `${r.title} ${r.subject} ${r.type}`.toLowerCase().includes(mq)
  );
  const filteredVideos = [...data.videos].reverse().filter(
    (v) => !mq || `${v.title} ${v.subject} ${v.description}`.toLowerCase().includes(mq)
  );
  const filteredAnnouncements = [...data.announcements].reverse().filter(
    (a) => !mq || `${a.text} ${a.subject} ${a.level}`.toLowerCase().includes(mq)
  );

  return (
    <div className="space-y-8 sh-animate-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
        <div>
          <p className="text-xs font-semibold text-blue-700 dark:text-violet-300 tracking-wide mb-1.5">
            Admin control centre
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Welcome, {ADMIN_NAME}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 tabular-nums">
            {data.resources.length} materials · {data.videos.length} lectures · {data.announcements.length} updates · {data.feedback.length} feedback
          </p>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white text-xs font-semibold hover:bg-slate-200 dark:hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Log out</span>
        </button>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Admin workspace sections"
        className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-white/5 border border-transparent dark:border-white/10 rounded-xl w-fit"
      >
        {(
          [
            ['material', 'Publish material'],
            ['video', 'Add lecture'],
            ['announcement', 'Post update'],
            ['manage', 'Manage & activity'],
            ['feedback', `Feedback (${data.feedback.length})`],
            ['backup', 'Backup & share'],
          ] as [AdminTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
              tab === id
                ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'material' && (
        <section className="max-w-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Publish notes, homework or study material
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Attach a PDF up to 3 MB or paste an external link such as a Google Drive document.
          </p>

          <form onSubmit={handleResourceSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="res-title" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Title
                </label>
                <input
                  id="res-title"
                  type="text"
                  required
                  value={rTitle}
                  onChange={(e) => setRTitle(e.target.value)}
                  placeholder="e.g. Curiosity Ch 10 — Ray Diagrams"
                  className="w-full h-11 px-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="res-subject" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Subject
                </label>
                <select
                  id="res-subject"
                  value={rSubject}
                  onChange={(e) => setRSubject(e.target.value as Subject)}
                  className="w-full h-11 px-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="res-type" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Category
                </label>
                <select
                  id="res-type"
                  value={rType}
                  onChange={(e) => setRType(e.target.value as ResourceType)}
                  className="w-full h-11 px-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                >
                  {RESOURCE_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="res-link" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  External link (optional)
                </label>
                <input
                  id="res-link"
                  type="url"
                  value={rExternalUrl}
                  onChange={(e) => setRExternalUrl(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="w-full h-11 px-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="res-pdf" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                Attach PDF (optional, max 3 MB)
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <label
                  htmlFor="res-pdf"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
                >
                  <FileUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>{rFile ? 'Change PDF' : 'Choose PDF file'}</span>
                </label>
                <input
                  ref={fileInputRef}
                  id="res-pdf"
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => handleResourceFileChange(e.target.files?.[0] ?? null)}
                  className="sr-only"
                />
                {rFile && (
                  <div className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200">
                    <span className="font-medium truncate max-w-[200px]">{rFile.name}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">{formatFileSize(rFile.size)}</span>
                    <button
                      type="button"
                      onClick={() => handleResourceFileChange(null)}
                      aria-label="Remove PDF"
                      className="text-slate-400 hover:text-red-500 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="res-desc" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                Description or instructions
              </label>
              <textarea
                id="res-desc"
                rows={4}
                value={rDesc}
                onChange={(e) => setRDesc(e.target.value)}
                placeholder="Add chapter notes, submission deadline, or exercises to complete..."
                className="w-full p-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none resize-y"
              />
            </div>

            {rError && <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">{rError}</p>}

            <button
              type="submit"
              disabled={rSubmitting}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {rSubmitting ? 'Publishing...' : 'Publish material'}
            </button>
          </form>
        </section>
      )}

      {tab === 'video' && (
        <section className="max-w-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Add a video lecture
          </h2>
          <form onSubmit={handleVideoSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="vid-title" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Lecture title
                </label>
                <input
                  id="vid-title"
                  type="text"
                  required
                  value={vTitle}
                  onChange={(e) => setVTitle(e.target.value)}
                  className="w-full h-11 px-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="vid-subject" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Subject
                </label>
                <select
                  id="vid-subject"
                  value={vSubject}
                  onChange={(e) => setVSubject(e.target.value as Subject)}
                  className="w-full h-11 px-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="vid-url" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                YouTube URL
              </label>
              <input
                id="vid-url"
                type="url"
                required
                value={vUrl}
                onChange={(e) => {
                  setVUrl(e.target.value);
                  if (vError) setVError('');
                }}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full h-11 px-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
              />
            </div>
            {previewYoutubeId && (
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-white/10">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${previewYoutubeId}`}
                  title="Lecture preview"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            )}
            <div>
              <label htmlFor="vid-desc" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                Short note (optional)
              </label>
              <textarea
                id="vid-desc"
                rows={3}
                value={vDesc}
                onChange={(e) => setVDesc(e.target.value)}
                className="w-full p-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none resize-y"
              />
            </div>
            {vError && <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">{vError}</p>}
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer"
            >
              Add lecture
            </button>
          </form>
        </section>
      )}

      {tab === 'announcement' && (
        <section className="max-w-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Post a class announcement
          </h2>
          <form onSubmit={handleAnnouncementSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ann-subject" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Subject
                </label>
                <select
                  id="ann-subject"
                  value={aSubject}
                  onChange={(e) => setASubject(e.target.value as Subject | 'All Subjects')}
                  className="w-full h-11 px-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="All Subjects">All Subjects</option>
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ann-level" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Notice type
                </label>
                <select
                  id="ann-level"
                  value={aLevel}
                  onChange={(e) => setALevel(e.target.value as AnnouncementLevel)}
                  className="w-full h-11 px-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                >
                  {ANNOUNCEMENT_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="ann-text" className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                Message
              </label>
              <textarea
                id="ann-text"
                rows={4}
                required
                value={aText}
                onChange={(e) => setAText(e.target.value)}
                className="w-full p-3.5 bg-white dark:bg-[#070e1d] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none resize-y"
              />
            </div>
            {aError && <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">{aError}</p>}
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer"
            >
              Publish announcement
            </button>
          </form>
        </section>
      )}

      {tab === 'manage' && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 dark:border-white/10 w-full sm:w-auto">
              {(
                [
                  ['resources', `Resources (${data.resources.length})`],
                  ['videos', `Lectures (${data.videos.length})`],
                  ['announcements', `Updates (${data.announcements.length})`],
                  ['activity', `Activity (${data.activity.length})`],
                ] as [ManageTab, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setManageTab(id)}
                  className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    manageTab === id
                      ? 'border-blue-600 text-blue-700 dark:text-blue-400'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {manageTab !== 'activity' && (
              <input
                type="text"
                value={manageQuery}
                onChange={(e) => setManageQuery(e.target.value)}
                placeholder="Filter items..."
                className="h-10 px-3.5 bg-white dark:bg-[#0d172b] border border-slate-300 dark:border-white/15 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 sm:w-60"
              />
            )}
          </div>

          <div className="bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl divide-y divide-slate-200 dark:divide-white/10 overflow-hidden">
            {manageTab === 'resources' &&
              (filteredResources.length === 0 ? (
                <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">No resources to manage.</p>
              ) : (
                filteredResources.map((r) => (
                  <div key={r.id} className="px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {r.subject} · {r.type} · <span className="tabular-nums">{formatShortDate(r.createdAt)}</span>
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5 truncate">{r.title}</p>
                    </div>
                    <ConfirmButton onConfirm={() => onDeleteResource(r.id)} />
                  </div>
                ))
              ))}

            {manageTab === 'videos' &&
              (filteredVideos.length === 0 ? (
                <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">No video lectures to manage.</p>
              ) : (
                filteredVideos.map((v) => (
                  <div key={v.id} className="px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {v.subject} · <span className="tabular-nums">{formatShortDate(v.createdAt)}</span>
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5 truncate">{v.title}</p>
                    </div>
                    <ConfirmButton onConfirm={() => onDeleteVideo(v.id)} />
                  </div>
                ))
              ))}

            {manageTab === 'announcements' &&
              (filteredAnnouncements.length === 0 ? (
                <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">No announcements to manage.</p>
              ) : (
                filteredAnnouncements.map((a) => (
                  <div key={a.id} className="px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0 max-w-2xl">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {a.level} · {a.subject} · <span className="tabular-nums">{formatDateTime(a.createdAt)}</span>
                      </p>
                      <p className="text-sm text-slate-900 dark:text-slate-100 mt-0.5">{a.text}</p>
                    </div>
                    <ConfirmButton onConfirm={() => onDeleteAnnouncement(a.id)} />
                  </div>
                ))
              ))}

            {manageTab === 'activity' &&
              (data.activity.length === 0 ? (
                <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">No activity recorded yet.</p>
              ) : (
                [...data.activity].reverse().map((act) => (
                  <div key={act.id} className="px-4 py-3.5 flex items-center justify-between gap-3">
                    <p className="text-sm text-slate-800 dark:text-slate-200">{act.action}</p>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                      {formatDateTime(act.createdAt)}
                    </span>
                  </div>
                ))
              ))}
          </div>
        </section>
      )}

      {tab === 'feedback' && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Student feedback inbox
          </h2>
          {data.feedback.length === 0 ? (
            <p className="py-12 text-center rounded-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 text-sm text-slate-500 dark:text-slate-400">
              No student ratings or feedback submitted yet.
            </p>
          ) : (
            <div className="bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl divide-y divide-slate-200 dark:divide-white/10 overflow-hidden">
              {[...data.feedback].reverse().map((fb) => (
                <div key={fb.id} className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        {fb.rating}/5
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{fb.studentName || 'Anonymous student'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatDateTime(fb.createdAt)}</span>
                    </div>
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {fb.comment || 'No comment added.'}
                    </p>
                  </div>
                  <ConfirmButton onConfirm={() => onDeleteFeedback(fb.id)} />
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === 'backup' && (
        <section className="max-w-2xl bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-8 space-y-8">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Export &amp; import classroom data
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Download a backup JSON file to share with classmates or restore on another device.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export backup JSON</span>
            </button>
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>Import backup JSON</span>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                onChange={(e) => handleImportBackup(e.target.files?.[0] ?? null)}
                className="sr-only"
              />
            </label>
          </div>
          <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Restore default NCERT Class 8 library</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Reloads preloaded New NCERT notes, homework, lectures, and announcements.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const ok = onReplaceAllData(cloneDefaultData());
                if (ok) onNotify('Default New NCERT Class 8 library restored.', 'success');
              }}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              Restore defaults
            </button>
          </div>
          <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Clear all local data</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Removes every note, video lecture, announcement, and feedback saved in this browser.
              </p>
            </div>
            <ConfirmButton
              label="Clear all"
              onConfirm={() => {
                const ok = onReplaceAllData({
                  resources: [],
                  videos: [],
                  announcements: [],
                  feedback: [],
                  activity: [],
                });
                if (ok) onNotify('All StudyHub local data cleared.', 'success');
              }}
            />
          </div>
        </section>
      )}
    </div>
  );
}
