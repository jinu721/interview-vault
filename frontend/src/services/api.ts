import axios from 'axios';
import { AuthResponse, Question, QuestionFilters } from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  signup: (email: string, password: string) =>
    api.post('/auth/signup', { email, password }),
  
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }),
  
  verifyEmail: (token: string) =>
    api.get(`/auth/verify-email?token=${token}`),
};

export const questionApi = {
  getQuestions: (filters?: QuestionFilters) =>
    api.get<Question[]>('/questions', { params: filters }),
  
  getQuestion: (id: string) =>
    api.get<Question>(`/questions/${id}`),
  
  createQuestion: (data: {
    title: string;
    description: string;
    type: 'coding' | 'theory';
    difficulty: 'easy' | 'medium' | 'hard';
    topics: string[];
    company?: string;
    isImportant?: boolean;
  }) => api.post<Question>('/questions', data),
  
  updateQuestion: (id: string, data: Partial<Question>) =>
    api.put<Question>(`/questions/${id}`, data),
  
  deleteQuestion: (id: string) =>
    api.delete(`/questions/${id}`),
  
  addAnswer: (id: string, content: string) =>
    api.post<Question>(`/questions/${id}/answers`, { content }),
  
  markAsRevised: (id: string) =>
    api.patch<Question>(`/questions/${id}/revise`),
};

export default api;