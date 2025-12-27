export interface User {
  id: string;
  email: string;
  isVerified: boolean;
}

export interface Question {
  id: string;
  title: string;
  description: string;
  type: 'coding' | 'theory';
  difficulty: 'easy' | 'medium' | 'hard';
  topics: string[];
  company?: string;
  answers: Answer[];
  lastRevisedAt?: string;
  isImportant: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Answer {
  id: string;
  content: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface QuestionFilters {
  search?: string;
  topics?: string[];
  difficulty?: 'easy' | 'medium' | 'hard';
  company?: string;
  revisionStatus?: 'recent' | 'pending';
  isImportant?: boolean;
}

export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type QuestionType = 'coding' | 'theory';