import mongoose, { Schema, Document } from 'mongoose';
import { InterviewQuestion, Answer } from '../types/index.js';

interface InterviewQuestionDocument extends Omit<InterviewQuestion, '_id'>, Document {}

const answerSchema = new Schema<Answer>({
  content: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

const interviewQuestionSchema = new Schema<InterviewQuestionDocument>({
  userId: {
    type: String,
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['coding', 'theory'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    required: true
  },
  topics: [{
    type: String,
    trim: true
  }],
  company: {
    type: String,
    trim: true
  },
  answers: [answerSchema],
  lastRevisedAt: {
    type: Date
  },
  isImportant: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

interviewQuestionSchema.index({ userId: 1, title: 'text', description: 'text' });
interviewQuestionSchema.index({ userId: 1, topics: 1 });
interviewQuestionSchema.index({ userId: 1, difficulty: 1 });
interviewQuestionSchema.index({ userId: 1, isImportant: 1 });

export default mongoose.model<InterviewQuestionDocument>('InterviewQuestion', interviewQuestionSchema);