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
  'Important Questions',
] as const;

export type ResourceType = (typeof RESOURCE_TYPES)[number];

export const ANNOUNCEMENT_LEVELS = ['General', 'Important', 'Exam'] as const;

export type AnnouncementLevel = (typeof ANNOUNCEMENT_LEVELS)[number];

export type PageId = 'home' | 'notes' | 'homework' | 'videos' | 'announcements' | 'admin';

export interface StudyResource {
  id: string;
  title: string;
  subject: Subject;
  type: ResourceType;
  description: string;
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
  createdAt: string;
}

export interface Announcement {
  id: string;
  text: string;
  subject: Subject | 'All Subjects';
  level: AnnouncementLevel;
  createdAt: string;
}

export interface StudyHubData {
  resources: StudyResource[];
  videos: VideoLecture[];
  announcements: Announcement[];
}

export interface SubjectMeta {
  name: Subject;
  subtitle: string;
  image?: string;
  index: string;
}

export const HERO_IMAGE = '/src/assets/images/studyhub_hero_classroom_1797955000203.jpg';

export const SUBJECT_METADATA: Record<Subject, SubjectMeta> = {
  Mathematics: {
    name: 'Mathematics',
    subtitle: 'Algebra, geometry, rational numbers & mensuration',
    image: '/src/assets/images/subject_mathematics_1797954997677.jpg',
    index: '01',
  },
  Science: {
    name: 'Science',
    subtitle: 'Force, light, chemical effects & cell structure',
    image: '/src/assets/images/subject_science_1797954999529.jpg',
    index: '02',
  },
  English: {
    name: 'English',
    subtitle: 'Literature, prose, poetry & grammar practice',
    image: '/src/assets/images/subject_english_library_1797955001739.jpg',
    index: '03',
  },
  Computer: {
    name: 'Computer',
    subtitle: 'Algorithms, HTML, databases & digital literacy',
    image: '/src/assets/images/subject_computer_lab_1797955000215.jpg',
    index: '04',
  },
  Hindi: {
    name: 'Hindi',
    subtitle: 'Vasant chapters, vyakaran & writing skills',
    index: '05',
  },
  'Social Science': {
    name: 'Social Science',
    subtitle: 'History, geography & Indian civics',
    index: '06',
  },
  Sanskrit: {
    name: 'Sanskrit',
    subtitle: 'Ruchira lessons, shlokas & grammar notes',
    index: '07',
  },
};

export const STORE_KEY = 'studyhub_class8_v3';
export const ADMIN_SESSION_KEY = 'studyhub_admin_vansh_session';
export const ADMIN_NAME = 'Vansh';
export const DEMO_ADMIN_PASSWORD = 'studyhub123';
export const MAX_PDF_BYTES = 3 * 1024 * 1024;
