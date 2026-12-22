import { useCallback, useEffect, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { AdminPage } from './components/AdminPage';
import { AppHomeView, AppShell } from './components/AppShell';
import { ExitConfirmModal } from './components/ExitConfirmModal';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { LecturesPage } from './components/LecturesPage';
import { Navbar } from './components/Navbar';
import { OfflineBanner } from './components/OfflineBanner';
import { ProfilePage } from './components/ProfilePage';
import { ResourcesPage } from './components/ResourcesPage';
import { SplashScreen } from './components/SplashScreen';
import { SubjectsPage } from './components/SubjectsPage';
import { shareStudyHubLink } from './components/ThreeDotMenu';
import { Toast, type ToastMessage } from './components/Toast';
import { UpdatesPage } from './components/UpdatesPage';
import {
  HelpSupportPage,
  PrivacyPolicyPage,
  RateAppPage,
  SettingsPage,
} from './components/UtilityPages';
import { useDisplayMode } from './hooks/useDisplayMode';
import { useTheme } from './hooks/useTheme';
import type {
  Announcement,
  ExamCountdown,
  FeedbackEntry,
  PageId,
  StudyHubData,
  StudyResource,
  Subject,
  TimetableSlot,
  VideoLecture,
} from './types/studyhub';
import {
  appendActivity,
  cloneDefaultData,
  generateId,
  loadAdminSession,
  loadExamCountdown,
  loadStudyHubData,
  loadTimetable,
  saveAdminSession,
  saveExamCountdown,
  saveStudyHubData,
  saveTimetable,
} from './utils/storage';

export default function App() {
  const { mode, isPreviewingApp, setPreviewMode, togglePreviewMode } = useDisplayMode();
  const { theme, toggleTheme } = useTheme();
  const [data, setData] = useState<StudyHubData>(() => loadStudyHubData());
  const [timetable, setTimetable] = useState<TimetableSlot[]>(() => loadTimetable());
  const [countdown, setCountdown] = useState<ExamCountdown>(() => loadExamCountdown());
  const [isAdmin, setIsAdmin] = useState<boolean>(() => loadAdminSession());
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedSubject, setSelectedSubject] = useState<Subject | ''>('');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [showSplash, setShowSplash] = useState<boolean>(() => mode === 'app');
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [appExited, setAppExited] = useState(false);

  const notify = useCallback((text: string, tone: 'success' | 'error') => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  const persistData = useCallback(
    (next: StudyHubData): boolean => {
      const result = saveStudyHubData(next);
      if (!result.ok) {
        notify(result.error || 'Could not save to browser storage.', 'error');
        return false;
      }
      setData(next);
      return true;
    },
    [notify]
  );

  const navigate = useCallback((page: PageId, subject?: Subject | string) => {
    setCurrentPage(page);
    setSelectedSubject((subject as Subject) || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const pageTitles: Record<PageId, string> = {
      home: 'Study Hub Class 8 — Admin Vansh',
      subjects: 'Subjects (NCERT Part 2) — Study Hub Class 8',
      notes: 'Notes — Study Hub Class 8',
      homework: 'Homework & Assignments — Study Hub Class 8',
      videos: 'Video Lectures — Study Hub Class 8',
      materials: 'Study Material Library — Study Hub Class 8',
      announcements: 'Announcements — Study Hub Class 8',
      about: 'About — Study Hub Class 8',
      privacy: 'Privacy Policy — Study Hub Class 8',
      rate: 'Rate Our App — Study Hub Class 8',
      help: 'Help & Support — Study Hub Class 8',
      settings: 'Settings — Study Hub Class 8',
      profile: 'Profile — Study Hub Class 8',
      admin: 'Admin Vansh — Study Hub Class 8',
    };
    document.title = pageTitles[currentPage];
  }, [currentPage]);

  const handleLogin = () => {
    setIsAdmin(true);
    saveAdminSession(true);
    persistData({
      ...data,
      activity: appendActivity(data.activity, 'Admin Vansh signed in'),
    });
  };

  const handleLogout = () => {
    setIsAdmin(false);
    saveAdminSession(false);
    persistData({
      ...data,
      activity: appendActivity(data.activity, 'Admin Vansh signed out'),
    });
    notify('Signed out of Admin dashboard.', 'success');
  };

  const handleAddResource = (item: StudyResource): boolean => {
    const ok = persistData({
      ...data,
      resources: [...data.resources, item],
      activity: appendActivity(data.activity, `Published ${item.type}: ${item.title}`),
    });
    if (ok) notify(`Published "${item.title}".`, 'success');
    return ok;
  };

  const handleAddVideo = (item: VideoLecture): boolean => {
    const ok = persistData({
      ...data,
      videos: [...data.videos, item],
      activity: appendActivity(data.activity, `Added lecture: ${item.title}`),
    });
    if (ok) notify(`Added lecture "${item.title}".`, 'success');
    return ok;
  };

  const handleAddAnnouncement = (item: Announcement): boolean => {
    const ok = persistData({
      ...data,
      announcements: [...data.announcements, item],
      activity: appendActivity(data.activity, `Posted ${item.level} announcement`),
    });
    if (ok) notify('Announcement published.', 'success');
    return ok;
  };

  const handleDeleteResource = (id: string) => {
    const target = data.resources.find((r) => r.id === id);
    const ok = persistData({
      ...data,
      resources: data.resources.filter((r) => r.id !== id),
      activity: appendActivity(
        data.activity,
        `Deleted material: ${target?.title || id}`
      ),
    });
    if (ok) notify('Material deleted.', 'success');
  };

  const handleDeleteVideo = (id: string) => {
    const target = data.videos.find((v) => v.id === id);
    const ok = persistData({
      ...data,
      videos: data.videos.filter((v) => v.id !== id),
      activity: appendActivity(
        data.activity,
        `Deleted video: ${target?.title || id}`
      ),
    });
    if (ok) notify('Video lecture deleted.', 'success');
  };

  const handleDeleteAnnouncement = (id: string) => {
    const ok = persistData({
      ...data,
      announcements: data.announcements.filter((a) => a.id !== id),
      activity: appendActivity(data.activity, 'Deleted an announcement'),
    });
    if (ok) notify('Announcement deleted.', 'success');
  };

  const handleSubmitFeedback = (
    rating: number,
    comment: string,
    studentName?: string
  ) => {
    const entry: FeedbackEntry = {
      id: generateId(),
      rating,
      comment,
      studentName,
      createdAt: new Date().toISOString(),
    };
    const ok = persistData({
      ...data,
      feedback: [...data.feedback, entry],
      activity: appendActivity(data.activity, `Received ${rating}-star feedback`),
    });
    if (ok) notify('Thank you! Your feedback has been saved.', 'success');
  };

  const handleDeleteFeedback = (id: string) => {
    const ok = persistData({
      ...data,
      feedback: data.feedback.filter((f) => f.id !== id),
      activity: appendActivity(data.activity, 'Removed a feedback entry'),
    });
    if (ok) notify('Feedback deleted.', 'success');
  };

  const handleSaveTimetable = (slots: TimetableSlot[]) => {
    setTimetable(slots);
    saveTimetable(slots);
    notify('Study timetable updated.', 'success');
  };

  const handleSaveCountdown = (next: ExamCountdown) => {
    setCountdown(next);
    saveExamCountdown(next);
    notify('Exam countdown updated.', 'success');
  };

  const handleShare = useCallback(() => {
    void shareStudyHubLink(notify);
  }, [notify]);

  const handleConfirmExit = () => {
    setExitModalOpen(false);
    try {
      window.close();
    } catch {
      // Browser may block closing a tab not opened via script
    }
    setAppExited(true);
  };

  const handleResetLocalData = () => {
    const fresh = cloneDefaultData();
    const ok = persistData(fresh);
    if (ok) {
      notify('Default New NCERT Class 8 data restored.', 'success');
    }
  };

  const handleFinishSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  if (appExited) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#060b16] text-white px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center mb-5 shadow-[0_0_30px_rgba(59,130,246,0.35)]">
          <GraduationCap className="w-8 h-8 text-white" />
        </div>
        <h1 className="font-display text-2xl font-extrabold">
          You left Study Hub
        </h1>
        <p className="text-sm text-slate-300 mt-2 max-w-sm leading-relaxed">
          You can close this tab or reopen Study Hub anytime. Your saved materials remain stored on this device.
        </p>
        <button
          type="button"
          onClick={() => setAppExited(false)}
          className="mt-6 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          Return to Study Hub
        </button>
      </div>
    );
  }

  const pageContent = (
    <>
      {currentPage === 'home' &&
        (mode === 'app' ? (
          <AppHomeView data={data} onNavigate={navigate} />
        ) : (
          <HomePage data={data} onNavigate={navigate} />
        ))}

      {currentPage === 'subjects' && (
        <SubjectsPage data={data} onNavigate={navigate} />
      )}

      {currentPage === 'notes' && (
        <ResourcesPage
          key={`notes-${selectedSubject}`}
          mode="notes"
          resources={data.resources}
          initialSubject={selectedSubject}
          isAdmin={isAdmin}
          onDelete={handleDeleteResource}
          onNavigate={navigate}
        />
      )}

      {currentPage === 'homework' && (
        <ResourcesPage
          key={`homework-${selectedSubject}`}
          mode="homework"
          resources={data.resources}
          initialSubject={selectedSubject}
          isAdmin={isAdmin}
          onDelete={handleDeleteResource}
          onNavigate={navigate}
        />
      )}

      {currentPage === 'materials' && (
        <ResourcesPage
          key={`materials-${selectedSubject}`}
          mode="materials"
          resources={data.resources}
          initialSubject={selectedSubject}
          isAdmin={isAdmin}
          onDelete={handleDeleteResource}
          onNavigate={navigate}
        />
      )}

      {currentPage === 'videos' && (
        <LecturesPage
          videos={data.videos}
          isAdmin={isAdmin}
          onDelete={handleDeleteVideo}
          onNavigate={navigate}
        />
      )}

      {currentPage === 'announcements' && (
        <UpdatesPage
          announcements={data.announcements}
          isAdmin={isAdmin}
          onDelete={handleDeleteAnnouncement}
          onNavigate={navigate}
        />
      )}

      {currentPage === 'about' && (
        <AboutPage
          onNavigate={navigate}
          onNotify={notify}
          displayMode={mode}
          onToggleDisplayMode={togglePreviewMode}
        />
      )}

      {currentPage === 'privacy' && <PrivacyPolicyPage />}

      {currentPage === 'rate' && (
        <RateAppPage onSubmitFeedback={handleSubmitFeedback} />
      )}

      {currentPage === 'help' && <HelpSupportPage onNotify={notify} />}

      {currentPage === 'settings' && (
        <SettingsPage
          theme={theme}
          onToggleTheme={toggleTheme}
          displayMode={mode}
          onToggleDisplayMode={togglePreviewMode}
          onReplaySplash={() => setShowSplash(true)}
          onShare={handleShare}
          onClearAll={handleResetLocalData}
        />
      )}

      {currentPage === 'profile' && (
        <ProfilePage
          data={data}
          isAdmin={isAdmin}
          theme={theme}
          onToggleTheme={toggleTheme}
          timetable={timetable}
          onSaveTimetable={handleSaveTimetable}
          countdown={countdown}
          onSaveCountdown={handleSaveCountdown}
          onNavigate={navigate}
        />
      )}

      {currentPage === 'admin' && (
        <AdminPage
          data={data}
          isAdmin={isAdmin}
          onLogin={handleLogin}
          onLogout={handleLogout}
          onAddResource={handleAddResource}
          onAddVideo={handleAddVideo}
          onAddAnnouncement={handleAddAnnouncement}
          onDeleteResource={handleDeleteResource}
          onDeleteVideo={handleDeleteVideo}
          onDeleteAnnouncement={handleDeleteAnnouncement}
          onDeleteFeedback={handleDeleteFeedback}
          onReplaceAllData={persistData}
          onNotify={notify}
        />
      )}
    </>
  );

  if (mode === 'app') {
    return (
      <>
        {showSplash && <SplashScreen onFinish={handleFinishSplash} />}
        <OfflineBanner />
        <AppShell
          currentPage={currentPage}
          onNavigate={navigate}
          theme={theme}
          onToggleTheme={toggleTheme}
          onShare={handleShare}
          onExit={() => setExitModalOpen(true)}
          isPreview={isPreviewingApp}
          onExitPreview={() => setPreviewMode('web')}
        >
          {pageContent}
        </AppShell>
        <ExitConfirmModal
          open={exitModalOpen}
          onStay={() => setExitModalOpen(false)}
          onConfirmExit={handleConfirmExit}
        />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f6fb] dark:bg-[#060b16] text-[#152238] dark:text-slate-100 transition-colors">
      {showSplash && <SplashScreen onFinish={handleFinishSplash} />}
      <OfflineBanner />
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        isAdmin={isAdmin}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-10">
        {pageContent}
      </main>

      <Footer onNavigate={navigate} />

      <ExitConfirmModal
        open={exitModalOpen}
        onStay={() => setExitModalOpen(false)}
        onConfirmExit={handleConfirmExit}
      />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
