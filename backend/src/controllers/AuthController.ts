import { Request, Response } from 'express';
import { IAuthService } from '../interfaces/IAuthService.js';

export class AuthController {
  constructor(private authService: IAuthService) {}

  signup = async (req: Request, res: Response) => {
    try {
      const result = await this.authService.signup(req.body);
      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const result = await this.authService.login(req.body);
      res.json(result);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  verifyEmail = async (req: Request, res: Response) => {
    try {
      const { token } = req.query;
      const result = await this.authService.verifyEmail(token as string);
      res.json(result);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };
}