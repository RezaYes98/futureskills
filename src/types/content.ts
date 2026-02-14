export type ContentType = 'perkuliahan' | 'kelas' | 'event' | 'all';

export type CourseStatus = 'upcoming' | 'ongoing' | 'completed';

export type EnrollmentStatus = 'open' | 'closed' | 'full';

export type LearningMethod = 'online' | 'offline' | 'hybrid';

export interface ContentItem {
  id: string;
  title: string;
  slug: string;
  type: Exclude<ContentType, 'all'>;
  description: string;
  thumbnail: string;
  partner: {
    name: string;
    logo?: string;
  };
  instructor?: string;
  duration: string;
  durationWeeks?: number;
  durationHours?: number;
  isFree: boolean;
  price?: number;
  status: CourseStatus;
  enrollmentStatus: EnrollmentStatus;
  enrolledCount: number;
  maxCapacity?: number;
  learningMethod: LearningMethod;
  startDate?: string;
  endDate?: string;
  registrationStartDate?: string;
  registrationEndDate?: string;
  categoryTags: string[];
  prerequisites?: string[];
  isRecommended?: boolean;
  recommendationReason?: string;
}

export interface FilterState {
  searchQuery: string;
  contentType: ContentType;
  freeOnly: boolean;
  openOnly: boolean;
  learningMethod: LearningMethod | null;
  categories: string[];
  dateRange: {
    start: string | null;
    end: string | null;
  };
  sortBy: 'recommended' | 'newest' | 'startingSoon' | 'mostPopular';
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  currentAddress?: string;
  idCardAddress?: string;
  university?: string;
  faculty?: string;
  major?: string;
  entryYear?: number;
  profileCompletionPercentage: number;
  interests?: string[];
  enrolledCourses: number;
  completedCourses: number;
}

export interface RecommendationData {
  items: ContentItem[];
  basedOn: string[];
  lastUpdated: string;
}

export interface Prerequisite {
  id: string;
  name: string;
  type: 'course' | 'test';
  completed: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

export type SortOption = {
  value: FilterState['sortBy'];
  label: string;
};

export const SORT_OPTIONS: SortOption[] = [
  { value: 'recommended', label: 'Rekomendasi' },
  { value: 'newest', label: 'Terbaru' },
  { value: 'startingSoon', label: 'Segera Dimulai' },
  { value: 'mostPopular', label: 'Paling Populer' },
];

export const CONTENT_TYPE_CONFIG: Record<Exclude<ContentType, 'all'>, {
  label: string;
  description: string;
  profileRequirement: number;
  strictPrerequisites: boolean;
  canJoinAfterStart: boolean;
}> = {
  perkuliahan: {
    label: 'Perkuliahan',
    description: 'Kelas live dengan instruktur profesional',
    profileRequirement: 100,
    strictPrerequisites: true,
    canJoinAfterStart: false,
  },
  kelas: {
    label: 'Kelas',
    description: 'Belajar mandiri dengan video dan materi',
    profileRequirement: 30,
    strictPrerequisites: false,
    canJoinAfterStart: true,
  },
  event: {
    label: 'Event',
    description: 'Webinar dan workshop satu kali',
    profileRequirement: 100,
    strictPrerequisites: true,
    canJoinAfterStart: false,
  },
};
