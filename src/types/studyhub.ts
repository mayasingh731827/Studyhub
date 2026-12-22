export const SUBJECTS = [
  'Mathematics',
  'Science',
  'English',
  'Hindi',
  'Social Science',
  'Sanskrit',
  'Computer',
] as const;

export type Subject = (typeof SUBJECTS)[number];

export const RESOURCE_TYPES = [
  'Notes',
  'Homework',
  'Assignment',
  'NCERT Solutions',
  'Important Questions',
  'PDF Books',
  'Revision Notes',
  'Previous Test Papers',
] as const;

export type ResourceType = (typeof RESOURCE_TYPES)[number];

export const ANNOUNCEMENT_LEVELS = ['General', 'Important', 'Exam'] as const;

export type AnnouncementLevel = (typeof ANNOUNCEMENT_LEVELS)[number];

export type PageId =
  | 'home'
  | 'subjects'
  | 'notes'
  | 'homework'
  | 'videos'
  | 'materials'
  | 'announcements'
  | 'about'
  | 'privacy'
  | 'rate'
  | 'help'
  | 'settings'
  | 'profile'
  | 'admin';

export interface StudyResource {
  id: string;
  title: string;
  subject: Subject;
  type: ResourceType;
  description: string;
  chapter?: string | null;
  fileDataUrl?: string | null;
  fileName?: string | null;
  fileSize?: number | null;
  externalUrl?: string | null;
  createdAt: string;
}

export interface VideoLecture {
  id: string;
  title: string;
  subject: Subject;
  youtubeUrl: string;
  description: string;
  chapter?: string | null;
  createdAt: string;
}

export interface Announcement {
  id: string;
  text: string;
  subject: Subject | 'All Subjects';
  level: AnnouncementLevel;
  createdAt: string;
}

export interface FeedbackEntry {
  id: string;
  rating: number;
  comment: string;
  studentName?: string;
  createdAt: string;
}

export interface ActivityEntry {
  id: string;
  action: string;
  createdAt: string;
}

export interface StudyHubData {
  resources: StudyResource[];
  videos: VideoLecture[];
  announcements: Announcement[];
  feedback: FeedbackEntry[];
  activity: ActivityEntry[];
}

export interface TimetableSlot {
  id: string;
  day: string;
  subject: Subject;
  time: string;
}

export interface ExamCountdown {
  title: string;
  date: string;
}

export interface SubjectMeta {
  name: Subject;
  subtitle: string;
  book: string;
  image?: string;
  index: string;
}

export const HERO_IMAGE = '/src/assets/images/studyhub_hero_classroom_1797955000203.jpg';

export const SUBJECT_METADATA: Record<Subject, SubjectMeta> = {
  Mathematics: {
    name: 'Mathematics',
    book: 'Ganita Prakash',
    subtitle: 'Ganita Prakash · Squares, cubes, powers & geometry',
    image: '/src/assets/images/subject_mathematics_1797954997677.jpg',
    index: '01',
  },
  Science: {
    name: 'Science',
    book: 'Curiosity',
    subtitle: 'Curiosity · 13 official chapters covering physics, chemistry & biology',
    image: '/src/assets/images/subject_science_1797954999529.jpg',
    index: '02',
  },
  English: {
    name: 'English',
    book: 'Poorvi',
    subtitle: 'Poorvi · Wit & wisdom, values, prose & poetry',
    image: '/src/assets/images/subject_english_library_1797955001739.jpg',
    index: '03',
  },
  Computer: {
    name: 'Computer',
    book: 'Digital Literacy',
    subtitle: 'Algorithms, HTML, digital safety & logic',
    image: '/src/assets/images/subject_computer_lab_1797955000215.jpg',
    index: '04',
  },
  Hindi: {
    name: 'Hindi',
    book: 'Malhar (मल्हार)',
    subtitle: 'Malhar (मल्हार) · Literature, poems & vyakaran',
    index: '05',
  },
  'Social Science': {
    name: 'Social Science',
    book: 'Exploring Society: India and Beyond',
    subtitle: 'History, Geography & Civics (Part 1 & Part 2)',
    index: '06',
  },
  Sanskrit: {
    name: 'Sanskrit',
    book: 'Deepakam (दीपकम्)',
    subtitle: 'Deepakam (दीपकम्) · Shlokas, reading & grammar',
    index: '07',
  },
};

export const STORE_KEY = 'studyhub_class8_v5_app';
export const ADMIN_SESSION_KEY = 'studyhub_admin_vansh_session';
export const TIMETABLE_KEY = 'studyhub_timetable_v1';
export const COUNTDOWN_KEY = 'studyhub_exam_countdown_v1';
export const THEME_KEY = 'studyhub_theme';
export const ADMIN_NAME = 'Vansh';
export const ADMIN_EMAIL = 'mayasingh731827@gmail.com';
export const SHARED_APP_URL = 'https://ais-pre-rkpvbzx5ka57eu5v2jbfsk-1038393526395.asia-northeast1.run.app';
export const OFFICIAL_NCERT_URL = 'https://ncert.nic.in/textbook.php';
export const DEMO_ADMIN_PASSWORD = 'studyhub123';
export const MAX_PDF_BYTES = 3 * 1024 * 1024;
