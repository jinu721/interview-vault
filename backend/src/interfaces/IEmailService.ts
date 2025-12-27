export interface IEmailService {
  sendVerificationEmail(email: string, verificationToken: string): Promise<void>;
}