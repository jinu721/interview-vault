import { IQuestionRepository } from '../interfaces/IQuestionRepository.js';
import { InterviewQuestion, Answer } from '../types/index.js';
import { QuestionFiltersDto } from '../dtos/question.dto.js';
import InterviewQuestionModel from '../models/InterviewQuestion.js';

export class QuestionRepository implements IQuestionRepository {
  async create(questionData: Partial<InterviewQuestion>): Promise<InterviewQuestion> {
    const question = new InterviewQuestionModel(questionData);
    const savedQuestion = await question.save();
    return savedQuestion.toObject();
  }

  async findById(id: string, userId: string): Promise<InterviewQuestion | null> {
    const question = await InterviewQuestionModel.findOne({ _id: id, userId });
    return question ? question.toObject() : null;
  }

  async findByUserId(userId: string, filters?: QuestionFiltersDto): Promise<InterviewQuestion[]> {
    const query: any = { userId };

    if (filters?.search) {
      query.$text = { $search: filters.search };
    }

    if (filters?.topics && filters.topics.length > 0) {
      query.topics = { $in: filters.topics };
    }

    if (filters?.difficulty) {
      query.difficulty = filters.difficulty;
    }

    if (filters?.company) {
      query.company = filters.company;
    }

    if (filters?.isImportant !== undefined) {
      query.isImportant = filters.isImportant;
    }

    if (filters?.revisionStatus) {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      if (filters.revisionStatus === 'recent') {
        query.lastRevisedAt = { $gte: thirtyDaysAgo };
      } else if (filters.revisionStatus === 'pending') {
        query.$or = [
          { lastRevisedAt: { $lt: thirtyDaysAgo } },
          { lastRevisedAt: { $exists: false } }
        ];
      }
    }

    const questions = await InterviewQuestionModel.find(query).sort({ updatedAt: -1 });
    return questions.map(q => q.toObject());
  }

  async update(id: string, userId: string, updateData: Partial<InterviewQuestion>): Promise<InterviewQuestion | null> {
    const question = await InterviewQuestionModel.findOneAndUpdate(
      { _id: id, userId },
      updateData,
      { new: true }
    );
    return question ? question.toObject() : null;
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const result = await InterviewQuestionModel.deleteOne({ _id: id, userId });
    return result.deletedCount > 0;
  }

  async addAnswer(questionId: string, userId: string, answer: Partial<Answer>): Promise<InterviewQuestion | null> {
    const question = await InterviewQuestionModel.findOneAndUpdate(
      { _id: questionId, userId },
      { $push: { answers: answer } },
      { new: true }
    );
    return question ? question.toObject() : null;
  }

  async markAsRevised(id: string, userId: string): Promise<InterviewQuestion | null> {
    const question = await InterviewQuestionModel.findOneAndUpdate(
      { _id: id, userId },
      { lastRevisedAt: new Date() },
      { new: true }
    );
    return question ? question.toObject() : null;
  }
}