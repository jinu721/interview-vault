import { DifficultyLevel, QuestionType } from '../types/index.js';

export interface CreateQuestionDto {
  title: string;
  description: string;
  type: QuestionType;
  difficulty: DifficultyLevel;
  topics: string[];
  company?: string;
  isImportant?: boolean;
}

export interface UpdateQuestionDto {
  title?: string;
  description?: string;
  type?: QuestionType;
  difficulty?: DifficultyLevel;
  topics?: string[];
  company?: string;
  isImportant?: boolean;
}

export interface AddAnswerDto {
  content: string;
}

export interface QuestionResponseDto {
  id: string;
  title: string;
  description: string;
  type: QuestionType;
  difficulty: DifficultyLevel;
  topics: string[];
  company?: string;
  answers: AnswerResponseDto[];
  lastRevisedAt?: string;
  isImportant: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AnswerResponseDto {
  id: string;
  content: string;
  createdAt: string;
}

export interface QuestionFiltersDto {
  search?: string;
  topics?: string[];
  difficulty?: DifficultyLevel;
  company?: string;
  revisionStatus?: 'recent' | 'pending';
  isImportant?: boolean;
}