import { Router } from 'express';
import { QuestionController } from '../controllers/QuestionController.js';
import { validateCreateQuestion, validateAddAnswer } from '../middleware/validation.js';
import { createAuthMiddleware } from '../middleware/auth.js';
import { IAuthService } from '../interfaces/IAuthService.js';

export const createQuestionRoutes = (questionController: QuestionController, authService: IAuthService) => {
  const router = Router();
  const authMiddleware = createAuthMiddleware(authService);

  router.use(authMiddleware);

  router.post('/', validateCreateQuestion, questionController.createQuestion);
  router.get('/', questionController.getQuestions);
  router.get('/:id', questionController.getQuestionById);
  router.put('/:id', questionController.updateQuestion);
  router.delete('/:id', questionController.deleteQuestion);
  router.post('/:id/answers', validateAddAnswer, questionController.addAnswer);
  router.patch('/:id/revise', questionController.markAsRevised);

  return router;
};