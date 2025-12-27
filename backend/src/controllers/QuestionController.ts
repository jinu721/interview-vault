import { Response } from 'express';
import { IQuestionService } from '../interfaces/IQuestionService.js';
import { AuthRequest } from '../middleware/auth.js';

export class QuestionController {
  constructor(private questionService: IQuestionService) {}

  createQuestion = async (req: AuthRequest, res: Response) => {
    try {
      const question = await this.questionService.createQuestion(req.user!.userId, req.body);
      res.status(201).json(question);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  getQuestions = async (req: AuthRequest, res: Response) => {
    try {
      const filters = {
        search: req.query.search as string,
        topics: req.query.topics ? (req.query.topics as string).split(',') : undefined,
        difficulty: req.query.difficulty as any,
        company: req.query.company as string,
        revisionStatus: req.query.revisionStatus as any,
        isImportant: req.query.isImportant ? req.query.isImportant === 'true' : undefined
      };

      const questions = await this.questionService.getQuestions(req.user!.userId, filters);
      res.json(questions);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  getQuestionById = async (req: AuthRequest, res: Response) => {
    try {
      const question = await this.questionService.getQuestionById(req.user!.userId, req.params.id);
      res.json(question);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  };

  updateQuestion = async (req: AuthRequest, res: Response) => {
    try {
      const question = await this.questionService.updateQuestion(req.user!.userId, req.params.id, req.body);
      res.json(question);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  deleteQuestion = async (req: AuthRequest, res: Response) => {
    try {
      await this.questionService.deleteQuestion(req.user!.userId, req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  };

  addAnswer = async (req: AuthRequest, res: Response) => {
    try {
      const question = await this.questionService.addAnswer(req.user!.userId, req.params.id, req.body);
      res.json(question);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  markAsRevised = async (req: AuthRequest, res: Response) => {
    try {
      const question = await this.questionService.markAsRevised(req.user!.userId, req.params.id);
      res.json(question);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  };
}