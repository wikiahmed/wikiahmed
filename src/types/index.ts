// User roles
export type UserRole = 'student' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  status?: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

// Course structure
export interface Module {
  id: string;
  title: string;
  description?: string;
  order: number;
  status: 'active' | 'archived';
}

export interface Material {
  id: string;
  lectureId: string;
  title: string;
  type: 'pdf' | 'notes' | 'external';
  url: string;
  status: 'active' | 'archived';
}

export interface Lecture {
  id: string;
  moduleId: string;
  title: string;
  description?: string;
  youtubeUrl?: string;
  day: number;
  order: number;
  isRequired: boolean;
  status: 'draft' | 'published' | 'archived';
  materials?: Material[];
}

// Quiz system
export interface QuizQuestion {
  id: string;
  quizId: string;
  question: string;
  options: string[];
  correctAnswer: number;
  topic: string;
  marks: number;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  questions: QuizQuestion[];
  topic?: string;
  day: number;
  isRequired: boolean;
  status: 'draft' | 'published';
}

// Mock tests (same structure as quiz but represents larger assessments)
export interface MockTest {
  id: string;
  title: string;
  description?: string;
  questions: QuizQuestion[];
  day: number;
  isRequired: boolean;
  status: 'draft' | 'published';
}

// Daily schedule
export interface DailyScheduleItem {
  id: string;
  day: number;
  contentType: 'lecture' | 'quiz' | 'mock_test';
  contentId: string;
  isRequired: boolean;
  status: 'draft' | 'published';
  order: number;
}

// Progress tracking
export interface LectureProgress {
  studentId: string;
  lectureId: string;
  completed: boolean;
  completedAt?: string;
}

export interface QuizAttempt {
  id: string;
  studentId: string;
  quizId: string;
  answers: number[];
  score: number;
  percentage: number;
  topicMistakes: Record<string, number>;
  attemptedAt: string;
}

export interface MockTestAttempt {
  id: string;
  studentId: string;
  mockTestId: string;
  answers: number[];
  score: number;
  percentage: number;
  topicMistakes: Record<string, number>;
  attemptedAt: string;
}

// Analytics
export interface TopicPerformance {
  topic: string;
  mistakes: number;
  status: 'normal' | 'weak' | 'needs_practice' | 'revision_recommended';
}

export interface CourseProgress {
  studentId: string;
  lectureProgress: number;
  mockTestProgress: number;
  overallProgress: number;
  completedLectures: number;
  totalRequiredLectures: number;
  completedMockTests: number;
  totalRequiredMockTests: number;
  currentDay: number;
  totalDays: number;
}

// Dummy data will be imported from ../data/dummyData
