import { IUserRepository } from '../interfaces/IUserRepository.js';
import { User } from '../types/index.js';
import UserModel from '../models/User.js';

export class UserRepository implements IUserRepository {
  async create(userData: Partial<User>): Promise<User> {
    const user = new UserModel(userData);
    const savedUser = await user.save();
    return savedUser.toObject();
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await UserModel.findOne({ email });
    return user ? user.toObject() : null;
  }

  async findById(id: string): Promise<User | null> {
    const user = await UserModel.findById(id);
    return user ? user.toObject() : null;
  }

  async findByVerificationToken(token: string): Promise<User | null> {
    const user = await UserModel.findOne({ verificationToken: token });
    return user ? user.toObject() : null;
  }

  async updateVerificationStatus(id: string, isVerified: boolean): Promise<void> {
    await UserModel.findByIdAndUpdate(id, { isVerified });
  }

  async clearVerificationToken(id: string): Promise<void> {
    await UserModel.findByIdAndUpdate(id, { $unset: { verificationToken: 1 } });
  }
}