import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Question, QuestionFilters } from '../types';
import { questionApi } from '../services/api';
import QuestionCard from '../components/QuestionCard';
import QuestionFiltersComponent from '../components/QuestionFilters';

const QuestionList: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<QuestionFilters>({});

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const response = await questionApi.getQuestions(filters);
      setQuestions(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch questions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [filters]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this question?')) return;

    try {
      await questionApi.deleteQuestion(id);
      setQuestions(questions.filter(q => q.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete question');
    }
  };

  const handleMarkRevised = async (id: string) => {
    try {
      const response = await questionApi.markAsRevised(id);
      setQuestions(questions.map(q => q.id === id ? response.data : q));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to mark as revised');
    }
  };

  const availableTopics = Array.from(
    new Set(questions.flatMap(q => q.topics))
  ).sort();

  const availableCompanies = Array.from(
    new Set(questions.map(q => q.company).filter(Boolean))
  ).sort() as string[];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Interview Questions</h1>
        <Link to="/questions/new" className="btn btn-primary">
          Add Question
        </Link>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <QuestionFiltersComponent
        filters={filters}
        onFiltersChange={setFilters}
        availableTopics={availableTopics}
        availableCompanies={availableCompanies}
      />

      {loading ? (
        <div className="text-center py-8">
          <div className="loading mx-auto mb-4"></div>
          <p className="text-secondary">Loading questions...</p>
        </div>
      ) : questions.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-secondary mb-4">No questions found</p>
          <Link to="/questions/new" className="btn btn-primary">
            Add Your First Question
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {questions.map(question => (
            <QuestionCard
              key={question.id}
              question={question}
              onDelete={handleDelete}
              onMarkRevised={handleMarkRevised}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default QuestionList;