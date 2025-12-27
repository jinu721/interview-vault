import { IQuestionService } from '../interfaces/IQuestionService.js';
import { IQuestionRepository } from '../interfaces/IQuestionRepository.js';
import { CreateQuestionDto, UpdateQuestionDto, AddAnswerDto, QuestionResponseDto, QuestionFiltersDto } from '../dtos/question.dto.js';
import { InterviewQuestion } from '../types/index.js';

export class QuestionService implements IQuestionService {
  constructor(private questionRepository: IQuestionRepository) {}

  async createQuestion(userId: string, questionData: CreateQuestionDto): Promise<QuestionResponseDto> {
    const question = await this.questionRepository.create({
      ...questionData,
      userId,
      answers: [],
      isImportant: questionData.isImportant || false,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    return this.mapToResponseDto(question);
  }

  async getQuestions(userId: string, filters?: QuestionFiltersDto): Promise<QuestionResponseDto[]> {
    const questions = await this.questionRepository.findByUserId(userId, filters);
    return questions.map(q => this.mapToResponseDto(q));
  }

  async getQuestionById(userId: string, questionId: string): Promise<QuestionResponseDto> {
    const question = await this.questionRepository.findById(questionId, userId);
    if (!question) {
      throw new Error('Question not found');
    }
    return this.mapToResponseDto(question);
  }

  async updateQuestion(userId: string, questionId: string, updateData: UpdateQuestionDto): Promise<QuestionResponseDto> {
    const question = await this.questionRepository.update(questionId, userId, {
      ...updateData,
      updatedAt: new Date()
    });
    if (!question) {
      throw new Error('Question not found');
    }
    return this.mapToResponseDto(question);
  }

  async deleteQuestion(userId: string, questionId: string): Promise<void> {
    const deleted = await this.questionRepository.delete(questionId, userId);
    if (!deleted) {
      throw new Error('Question not found');
    }
  }

  async addAnswer(userId: string, questionId: string, answerData: AddAnswerDto): Promise<QuestionResponseDto> {
    const question = await this.questionRepository.addAnswer(questionId, userId, {
      content: answerData.content,
      createdAt: new Date()
    });
    if (!question) {
      throw new Error('Question not found');
    }
    return this.mapToResponseDto(question);
  }

  async markAsRevised(userId: string, questionId: string): Promise<QuestionResponseDto> {
    const question = await this.questionRepository.markAsRevised(questionId, userId);
    if (!question) {
      throw new Error('Question not found');
    }
    return this.mapToResponseDto(question);
  }

  private mapToResponseDto(question: InterviewQuestion): QuestionResponseDto {
    return {
      id: question._id,
      title: question.title,
      description: question.description,
      type: question.type,
      difficulty: question.difficulty,
      topics: question.topics,
      company: question.company,
      answers: question.answers.map(answer => ({
        id: answer._id,
        content: answer.content,
        createdAt: answer.createdAt.toISOString()
      })),
      lastRevisedAt: question.lastRevisedAt?.toISOString(),
      isImportant: question.isImportant,
      createdAt: question.createdAt.toISOString(),
      updatedAt: question.updatedAt.toISOString()
    };
  }
}