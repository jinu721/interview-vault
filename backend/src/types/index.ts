export interface User {
  _id: string;
  email: string;
  password: string;
  isVerified: boolean;
  verificationToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InterviewQuestion {
  _id: string;
  userId: string;
  title: string;
  description: string;
  type: 'coding' | 'theory';
  difficulty: 'easy' | 'medium' | 'hard';
  topics: string[];
  company?: string;
  answers: Answer[];
  lastRevisedAt?: Date;
  isImportant: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Answer {
  _id: string;
  content: string;
  createdAt: Date;
}

export interface AuthPayload {
  userId: string;
  email: string;
}

export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type QuestionType = 'coding' | 'theory';