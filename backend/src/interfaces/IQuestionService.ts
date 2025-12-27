import { CreateQuestionDto, UpdateQuestionDto, AddAnswerDto, QuestionResponseDto, QuestionFiltersDto } from '../dtos/question.dto.js';

export interface IQuestionService {
  createQuestion(userId: string, questionData: CreateQuestionDto): Promise<QuestionResponseDto>;
  getQuestions(userId: string, filters?: QuestionFiltersDto): Promise<QuestionResponseDto[]>;
  getQuestionById(userId: string, questionId: string): Promise<QuestionResponseDto>;
  updateQuestion(userId: string, questionId: string, updateData: UpdateQuestionDto): Promise<QuestionResponseDto>;
  deleteQuestion(userId: string, questionId: string): Promise<void>;
  addAnswer(userId: string, questionId: string, answerData: AddAnswerDto): Promise<QuestionResponseDto>;
  markAsRevised(userId: string, questionId: string): Promise<QuestionResponseDto>;
}