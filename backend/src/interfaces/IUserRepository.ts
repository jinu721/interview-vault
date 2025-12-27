import { User } from '../types/index.js';

export interface IUserRepository {
  create(userData: Partial<User>): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  findByVerificationToken(token: string): Promise<User | null>;
  updateVerificationStatus(id: string, isVerified: boolean): Promise<void>;
  clearVerificationToken(id: string): Promise<void>;
}