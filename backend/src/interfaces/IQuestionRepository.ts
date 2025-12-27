import { InterviewQuestion, Answer } from '../types/index.js';
import { QuestionFiltersDto } from '../dtos/question.dto.js';

export interface IQuestionRepository {
  create(questionData: Partial<InterviewQuestion>): Promise<InterviewQuestion>;
  findById(id: string, userId: string): Promise<InterviewQuestion | null>;
  findByUserId(userId: string, filters?: QuestionFiltersDto): Promise<InterviewQuestion[]>;
  update(id: string, userId: string, updateData: Partial<InterviewQuestion>): Promise<InterviewQuestion | null>;
  delete(id: string, userId: string): Promise<boolean>;
  addAnswer(questionId: string, userId: string, answer: Partial<Answer>): Promise<InterviewQuestion | null>;
  markAsRevised(id: string, userId: string): Promise<InterviewQuestion | null>;
}