import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Question } from '../types';
import { questionApi } from '../services/api';

const InterviewMode: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchImportantQuestions = async () => {
      try {
        const response = await questionApi.getQuestions({ isImportant: true });
        setQuestions(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to fetch questions');
      } finally {
        setLoading(false);
      }
    };

    fetchImportantQuestions();
  }, []);

  const currentQuestion = questions[currentIndex];

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowAnswer(false);
    }
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowLeft':
        prevQuestion();
        break;
      case 'ArrowRight':
        nextQuestion();
        break;
      case ' ':
        e.preventDefault();
        setShowAnswer(!showAnswer);
        break;
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex, showAnswer]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'badge-success';
      case 'medium': return 'badge-warning';
      case 'hard': return 'badge-danger';
      default: return 'badge-primary';
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="loading mx-auto mb-4"></div>
        <p className="text-secondary">Loading interview questions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-danger mb-4">{error}</p>
        <Link to="/" className="btn btn-primary">
          Back to Questions
        </Link>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Interview Mode</h1>
        <p className="text-secondary mb-6">
          No important questions found. Mark some questions as important to use interview mode.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to Questions
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Interview Mode</h1>
          <p className="text-secondary">
            Question {currentIndex + 1} of {questions.length}
          </p>
        </div>
        <Link to="/" className="btn btn-secondary">
          Exit Interview Mode
        </Link>
      </div>

      <div className="card mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-wrap gap-2">
            <span className={`badge ${getDifficultyColor(currentQuestion.difficulty)}`}>
              {currentQuestion.difficulty}
            </span>
            <span className="badge badge-primary">
              {currentQuestion.type}
            </span>
            {currentQuestion.company && (
              <span className="badge badge-primary">
                {currentQuestion.company}
              </span>
            )}
            {currentQuestion.topics.map((topic, index) => (
              <span key={index} className="badge badge-primary">
                {topic}
              </span>
            ))}
          </div>
          <span className="text-warning" title="Important">⭐</span>
        </div>

        <h2 className="text-xl font-semibold mb-4">{currentQuestion.title}</h2>
        
        <div className="mb-6">
          <p className="text-secondary whitespace-pre-wrap">
            {currentQuestion.description}
          </p>
        </div>

        <div className="flex items-center justify-center mb-6">
          <button
            onClick={() => setShowAnswer(!showAnswer)}
            className="btn btn-primary"
          >
            {showAnswer ? 'Hide Answer' : 'Show Answer'}
          </button>
        </div>

        {showAnswer && currentQuestion.answers.length > 0 && (
          <div className="border-t border-border pt-6">
            <h3 className="font-semibold mb-4">Your Answers:</h3>
            <div className="space-y-4">
              {currentQuestion.answers.map((answer, index) => (
                <div key={answer.id} className="bg-tertiary rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Answer #{index + 1}</span>
                    <span className="text-sm text-muted">
                      {new Date(answer.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-secondary whitespace-pre-wrap">{answer.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {showAnswer && currentQuestion.answers.length === 0 && (
          <div className="border-t border-border pt-6">
            <p className="text-secondary text-center">
              No answers yet.{' '}
              <Link to={`/questions/${currentQuestion.id}`} className="text-primary hover:underline">
                Add an answer
              </Link>
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={prevQuestion}
          disabled={currentIndex === 0}
          className="btn btn-secondary"
        >
          ← Previous
        </button>

        <div className="flex items-center gap-4">
          <span className="text-sm text-muted">
            Use ← → keys to navigate, Space to toggle answer
          </span>
        </div>

        <button
          onClick={nextQuestion}
          disabled={currentIndex === questions.length - 1}
          className="btn btn-secondary"
        >
          Next →
        </button>
      </div>

      <div className="mt-6 text-center">
        <Link
          to={`/questions/${currentQuestion.id}`}
          className="btn btn-secondary btn-sm"
        >
          View Full Question
        </Link>
      </div>
    </div>
  );
};

export default InterviewMode;