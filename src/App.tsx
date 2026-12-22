import { useCallback, useEffect, useState } from 'react';
import { AdminPage } from './components/AdminPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { LecturesPage } from './components/LecturesPage';
import { Navbar } from './components/Navbar';
import { ResourcesPage } from './components/ResourcesPage';
import { Toast, type ToastMessage } from './components/Toast';
import { UpdatesPage } from './components/UpdatesPage';
import type {
  Announcement,
  PageId,
  StudyHubData,
  StudyResource,
  Subject,
  VideoLecture,
} from './types/studyhub';
import {
  loadAdminSession,
  loadStudyHubData,
  saveAdminSession,
  saveStudyHubData,
} from './utils/storage';

export default function App() {
  const [data, setData] = useState<StudyHubData>(() => loadStudyHubData());
  const [isAdmin, setIsAdmin] = useState<boolean>(() => loadAdminSession());
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedSubject, setSelectedSubject] = useState<Subject | ''>('');
  const [toast, setToast] = useState<ToastMessage | null>(null);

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
      home: 'StudyHub Class 8 — Admin Vansh',
      notes: 'Notes — StudyHub Class 8',
      homework: 'Homework & Assignments — StudyHub Class 8',
      videos: 'Video Lectures — StudyHub Class 8',
      announcements: 'Announcements — StudyHub Class 8',
      admin: 'Admin Vansh — StudyHub Class 8',
    };
    document.title = pageTitles[currentPage];
  }, [currentPage]);

  const handleLogin = () => {
    setIsAdmin(true);
    saveAdminSession(true);
  };

  const handleLogout = () => {
    setIsAdmin(false);
    saveAdminSession(false);
    notify('Signed out of Admin dashboard.', 'success');
  };

  const handleAddResource = (item: StudyResource): boolean => {
    const ok = persistData({
      ...data,
      resources: [...data.resources, item],
    });
    if (ok) notify(`Published "${item.title}".`, 'success');
    return ok;
  };

  const handleAddVideo = (item: VideoLecture): boolean => {
    const ok = persistData({
      ...data,
      videos: [...data.videos, item],
    });
    if (ok) notify(`Added lecture "${item.title}".`, 'success');
    return ok;
  };

  const handleAddAnnouncement = (item: Announcement): boolean => {
    const ok = persistData({
      ...data,
      announcements: [...data.announcements, item],
    });
    if (ok) notify('Announcement published.', 'success');
    return ok;
  };

  const handleDeleteResource = (id: string) => {
    const ok = persistData({
      ...data,
      resources: data.resources.filter((r) => r.id !== id),
    });
    if (ok) notify('Material deleted.', 'success');
  };

  const handleDeleteVideo = (id: string) => {
    const ok = persistData({
      ...data,
      videos: data.videos.filter((v) => v.id !== id),
    });
    if (ok) notify('Video lecture deleted.', 'success');
  };

  const handleDeleteAnnouncement = (id: string) => {
    const ok = persistData({
      ...data,
      announcements: data.announcements.filter((a) => a.id !== id),
    });
    if (ok) notify('Announcement deleted.', 'success');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8fb] text-[#152238]">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        isAdmin={isAdmin}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-10">
        {currentPage === 'home' && (
          <HomePage data={data} onNavigate={navigate} />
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
            onReplaceAllData={persistData}
            onNotify={notify}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
