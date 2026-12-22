import { NEW_NCERT_CLASS8_DATA } from '../data/ncertSeed';
import {
  ADMIN_SESSION_KEY,
  ANNOUNCEMENT_LEVELS,
  RESOURCE_TYPES,
  STORE_KEY,
  SUBJECTS,
  type Announcement,
  type AnnouncementLevel,
  type ResourceType,
  type StudyHubData,
  type StudyResource,
  type Subject,
  type VideoLecture,
} from '../types/studyhub';

export function cloneDefaultData(): StudyHubData {
  const byOldest = <T extends { createdAt: string }>(arr: T[]) =>
    [...arr].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  return {
    resources: byOldest(NEW_NCERT_CLASS8_DATA.resources),
    videos: byOldest(NEW_NCERT_CLASS8_DATA.videos),
    announcements: byOldest(NEW_NCERT_CLASS8_DATA.announcements),
  };
}

export function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sh_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function loadStudyHubData(): StudyHubData {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return cloneDefaultData();
    const parsed = JSON.parse(raw) as Partial<StudyHubData>;
    return {
      resources: Array.isArray(parsed.resources) ? parsed.resources : [],
      videos: Array.isArray(parsed.videos) ? parsed.videos : [],
      announcements: Array.isArray(parsed.announcements) ? parsed.announcements : [],
    };
  } catch {
    return cloneDefaultData();
  }
}

export function saveStudyHubData(data: StudyHubData): { ok: boolean; error?: string } {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(data));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        'Browser storage is full. Try removing old PDF attachments or keeping PDF files smaller.',
    };
  }
}

export function loadAdminSession(): boolean {
  try {
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'yes';
  } catch {
    return false;
  }
}

export function saveAdminSession(active: boolean): void {
  try {
    if (active) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'yes');
    } else {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // Ignore storage unavailability
  }
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatFileSize(bytes?: number | null): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : null;
    }
    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{6,15}$/.test(vParam)) return vParam;
      const parts = parsed.pathname.split('/').filter(Boolean);
      if (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') {
        const id = parts[1];
        return id && /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateImportedData(raw: unknown): StudyHubData | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Record<string, unknown>;
  if (
    !Array.isArray(candidate.resources) ||
    !Array.isArray(candidate.videos) ||
    !Array.isArray(candidate.announcements)
  ) {
    return null;
  }

  const validSubject = (s: unknown): Subject =>
    typeof s === 'string' && (SUBJECTS as readonly string[]).includes(s)
      ? (s as Subject)
      : 'Mathematics';

  const validType = (t: unknown): ResourceType =>
    typeof t === 'string' && (RESOURCE_TYPES as readonly string[]).includes(t)
      ? (t as ResourceType)
      : 'Notes';

  const validLevel = (l: unknown): AnnouncementLevel =>
    typeof l === 'string' && (ANNOUNCEMENT_LEVELS as readonly string[]).includes(l)
      ? (l as AnnouncementLevel)
      : 'General';

  const resources: StudyResource[] = candidate.resources
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      id: typeof item.id === 'string' ? item.id : generateId(),
      title: typeof item.title === 'string' ? item.title.slice(0, 200) : 'Untitled material',
      subject: validSubject(item.subject),
      type: validType(item.type),
      description: typeof item.description === 'string' ? item.description.slice(0, 1000) : '',
      fileDataUrl:
        typeof item.fileDataUrl === 'string' && item.fileDataUrl.startsWith('data:application/pdf')
          ? item.fileDataUrl
          : null,
      fileName: typeof item.fileName === 'string' ? item.fileName.slice(0, 140) : null,
      fileSize: typeof item.fileSize === 'number' ? item.fileSize : null,
      externalUrl:
        typeof item.externalUrl === 'string' && isSafeHttpUrl(item.externalUrl)
          ? item.externalUrl
          : null,
      createdAt:
        typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
    }));

  const videos: VideoLecture[] = candidate.videos
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .filter((item) => typeof item.youtubeUrl === 'string' && extractYouTubeId(item.youtubeUrl))
    .map((item) => ({
      id: typeof item.id === 'string' ? item.id : generateId(),
      title: typeof item.title === 'string' ? item.title.slice(0, 200) : 'Untitled lecture',
      subject: validSubject(item.subject),
      youtubeUrl: item.youtubeUrl as string,
      description: typeof item.description === 'string' ? item.description.slice(0, 600) : '',
      createdAt:
        typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
    }));

  const announcements: Announcement[] = candidate.announcements
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      id: typeof item.id === 'string' ? item.id : generateId(),
      text: typeof item.text === 'string' ? item.text.slice(0, 1000) : '',
      subject:
        item.subject === 'All Subjects'
          ? ('All Subjects' as const)
          : validSubject(item.subject),
      level: validLevel(item.level),
      createdAt:
        typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
    }))
    .filter((a) => a.text.trim().length > 0);

  return { resources, videos, announcements };
}
