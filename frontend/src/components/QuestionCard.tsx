import React from 'react';
import { Link } from 'react-router-dom';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  onDelete: (id: string) => void;
  onMarkRevised: (id: string) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onDelete, onMarkRevised }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'badge-success';
      case 'medium': return 'badge-warning';
      case 'hard': return 'badge-danger';
      default: return 'badge-primary';
    }
  };

  const getRevisionStatus = () => {
    if (!question.lastRevisedAt) return 'Never revised';
    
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
    if (!question.lastRevisedAt) return true;
    const daysSinceRevision = Math.floor((Date.now() - new Date(question.lastRevisedAt).getTime()) / (1000 * 60 * 60 * 24));
    return daysSinceRevision > 30;
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Link
              to={`/questions/${question.id}`}
              className="text-lg font-semibold text-primary hover:underline"
            >
              {question.title}
            </Link>
            {question.isImportant && (
              <span className="text-warning" title="Important">⭐</span>
            )}
          </div>
          <p className="text-secondary text-sm mb-3 line-clamp-2">
            {question.description}
          </p>
        </div>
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

      <div className="flex items-center justify-between text-sm text-muted mb-4">
        <span>{question.answers.length} answer{question.answers.length !== 1 ? 's' : ''}</span>
        <span className={needsRevision() ? 'text-warning' : 'text-success'}>
          {getRevisionStatus()}
        </span>
      </div>

      <div className="flex gap-2">
        <Link to={`/questions/${question.id}`} className="btn btn-primary btn-sm">
          View
        </Link>
        <Link to={`/questions/${question.id}/edit`} className="btn btn-secondary btn-sm">
          Edit
        </Link>
        {needsRevision() && (
          <button
            onClick={() => onMarkRevised(question.id)}
            className="btn btn-secondary btn-sm"
          >
            Mark Revised
          </button>
        )}
        <button
          onClick={() => onDelete(question.id)}
          className="btn btn-danger btn-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default QuestionCard;