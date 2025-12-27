import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database.js';
import { UserRepository } from './repositories/UserRepository.js';
import { QuestionRepository } from './repositories/QuestionRepository.js';
import { AuthService } from './services/AuthService.js';
import { QuestionService } from './services/QuestionService.js';
import { EmailService } from './services/EmailService.js';
import { AuthController } from './controllers/AuthController.js';
import { QuestionController } from './controllers/QuestionController.js';
import { createAuthRoutes } from './routes/auth.js';
import { createQuestionRoutes } from './routes/questions.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const userRepository = new UserRepository();
const questionRepository = new QuestionRepository();
const emailService = new EmailService();
const authService = new AuthService(userRepository, emailService);
const questionService = new QuestionService(questionRepository);

const authController = new AuthController(authService);
const questionController = new QuestionController(questionService);

app.use('/api/auth', createAuthRoutes(authController));
app.use('/api/questions', createQuestionRoutes(questionController, authService));

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const startServer = async () => {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();