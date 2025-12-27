import { SignupDto, LoginDto, AuthResponseDto } from '../dtos/auth.dto.js';

export interface IAuthService {
  signup(signupData: SignupDto): Promise<{ message: string }>;
  login(loginData: LoginDto): Promise<AuthResponseDto>;
  verifyEmail(token: string): Promise<{ message: string }>;
  generateToken(userId: string, email: string): string;
  verifyToken(token: string): { userId: string; email: string } | null;
}