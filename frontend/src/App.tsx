import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import VerifyEmail from './pages/VerifyEmail';
import QuestionList from './pages/QuestionList';
import QuestionDetail from './pages/QuestionDetail';
import QuestionForm from './pages/QuestionForm';
import InterviewMode from './pages/InterviewMode';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            
            <Route path="/" element={
              <ProtectedRoute>
                <Layout>
                  <QuestionList />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/questions/new" element={
              <ProtectedRoute>
                <Layout>
                  <QuestionForm />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/questions/:id" element={
              <ProtectedRoute>
                <Layout>
                  <QuestionDetail />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/questions/:id/edit" element={
              <ProtectedRoute>
                <Layout>
                  <QuestionForm />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/interview-mode" element={
              <ProtectedRoute>
                <Layout>
                  <InterviewMode />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;