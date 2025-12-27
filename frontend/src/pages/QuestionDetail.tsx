import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Question } from '../types';
import { questionApi } from '../services/api';

const QuestionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [addingAnswer, setAddingAnswer] = useState(false);

  useEffect(() => {
    const fetchQuestion = async () => {
      if (!id) return;

      try {
        const response = await questionApi.getQuestion(id);
        setQuestion(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to fetch question');
      } finally {
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [id]);

  const handleAddAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !newAnswer.trim()) return;

    try {
      setAddingAnswer(true);
      const response = await questionApi.addAnswer(id, newAnswer);
      setQuestion(response.data);
      setNewAnswer('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add answer');
    } finally {
      setAddingAnswer(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !confirm('Are you sure you want to delete this question?')) return;

    try {
      await questionApi.deleteQuestion(id);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete question');
    }
  };

  const handleMarkRevised = async () => {
    if (!id) return;

    try {
      const response = await questionApi.markAsRevised(id);
      setQuestion(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to mark as revised');
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'badge-success';
      case 'medium': return 'badge-warning';
      case 'hard': return 'badge-danger';
      default: return 'badge-primary';
    }
  };

  const getRevisionStatus = () => {
    if (!question?.lastRevisedAt) return 'Never revised';
    
    const lastRevised = new Date(question.lastRevisedAt);
    const now = new Date();
    const daysDiff = Math.floor((now.getTime() - lastRevised.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === 0) return 'Revised today';
    if (daysDiff === 1) return 'Revised yesterday';
    if (daysDiff < 7) return `Revised ${daysDiff} days ago`;
    if (daysDiff < 30) return `Revised ${Math.floor(daysDiff / 7)} weeks ago`;
    return 'Needs revision';
  };

  const needsRevision = () => {
    if (!question?.lastRevisedAt) return true;
    const daysSinceRevision = Math.floor((Date.now() - new Date(question.lastRevisedAt).getTime()) / (1000 * 60 * 60 * 24));
    return daysSinceRevision > 30;
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="loading mx-auto mb-4"></div>
        <p className="text-secondary">Loading question...</p>
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="text-center py-8">
        <p className="text-danger mb-4">{error || 'Question not found'}</p>
        <Link to="/" className="btn btn-primary">
          Back to Questions
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Link to="/" className="btn btn-secondary">
          ← Back to Questions
        </Link>
        <div className="flex gap-2">
          <Link to={`/questions/${question.id}/edit`} className="btn btn-secondary">
            Edit
          </Link>
          {needsRevision() && (
            <button onClick={handleMarkRevised} className="btn btn-secondary">
              Mark Revised
            </button>
          )}
          <button onClick={handleDelete} className="btn btn-danger">
            Delete
          </button>
        </div>
      </div>

      <div className="card mb-6">
        <div className="flex items-start justify-between mb-4">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            {question.title}
            {question.isImportant && (
              <span className="text-warning" title="Important">⭐</span>
            )}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`badge ${getDifficultyColor(question.difficulty)}`}>
            {question.difficulty}
          </span>
          <span className="badge badge-primary">
            {question.type}
          </span>
          {question.company && (
            <span className="badge badge-primary">
              {question.company}
            </span>
          )}
          {question.topics.map((topic, index) => (
            <span key={index} className="badge badge-primary">
              {topic}
            </span>
          ))}
        </div>

        <div className="mb-4">
          <h3 className="font-semibold mb-2">Description</h3>
          <p className="text-secondary whitespace-pre-wrap">{question.description}</p>
        </div>

        <div className="text-sm text-muted">
          <p className={needsRevision() ? 'text-warning' : 'text-success'}>
            {getRevisionStatus()}
          </p>
          <p>Created: {new Date(question.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">
          Answers ({question.answers.length})
        </h2>

        {question.answers.length === 0 ? (
          <p className="text-secondary mb-6">No answers yet. Add your first answer below.</p>
        ) : (
          <div className="space-y-4 mb-6">
            {question.answers.map((answer, index) => (
              <div key={answer.id} className="border border-border rounded-lg p-4">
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
        )}

        <form onSubmit={handleAddAnswer}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Add New Answer</label>
            <textarea
              value={newAnswer}
              onChange={(e) => setNewAnswer(e.target.value)}
              className="input textarea"
              placeholder="Write your answer here..."
              rows={6}
              required
              disabled={addingAnswer}
            />
          </div>
          <button
            type="submit"
            disabled={addingAnswer || !newAnswer.trim()}
            className="btn btn-primary"
          >
            {addingAnswer ? <span className="loading"></span> : 'Add Answer'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default QuestionDetail;