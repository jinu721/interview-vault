import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Question, DifficultyLevel, QuestionType } from '../types';
import { questionApi } from '../services/api';

const QuestionForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'theory' as QuestionType,
    difficulty: 'medium' as DifficultyLevel,
    topics: [] as string[],
    company: '',
    isImportant: false
  });

  const [newTopic, setNewTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditing && id) {
      const fetchQuestion = async () => {
        try {
          const response = await questionApi.getQuestion(id);
          const question = response.data;
          setFormData({
            title: question.title,
            description: question.description,
            type: question.type,
            difficulty: question.difficulty,
            topics: question.topics,
            company: question.company || '',
            isImportant: question.isImportant
          });
        } catch (err: any) {
          setError(err.response?.data?.message || 'Failed to fetch question');
        }
      };
      fetchQuestion();
    }
  }, [isEditing, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEditing && id) {
        await questionApi.updateQuestion(id, formData);
      } else {
        await questionApi.createQuestion(formData);
      }
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save question');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addTopic = () => {
    if (newTopic.trim() && !formData.topics.includes(newTopic.trim())) {
      setFormData(prev => ({
        ...prev,
        topics: [...prev.topics, newTopic.trim()]
      }));
      setNewTopic('');
    }
  };

  const removeTopic = (topicToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      topics: prev.topics.filter(topic => topic !== topicToRemove)
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTopic();
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          {isEditing ? 'Edit Question' : 'Add New Question'}
        </h1>
        <Link to="/" className="btn btn-secondary">
          Cancel
        </Link>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="input"
                required
                disabled={loading}
                placeholder="Enter question title"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="input textarea"
                rows={6}
                required
                disabled={loading}
                placeholder="Enter detailed question description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Type *</label>
              <select
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value as QuestionType)}
                className="input select"
                required
                disabled={loading}
              >
                <option value="theory">Theory</option>
                <option value="coding">Coding</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Difficulty *</label>
              <select
                value={formData.difficulty}
                onChange={(e) => handleInputChange('difficulty', e.target.value as DifficultyLevel)}
                className="input select"
                required
                disabled={loading}
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                className="input"
                disabled={loading}
                placeholder="e.g., Google, Microsoft"
              />
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.isImportant}
                  onChange={(e) => handleInputChange('isImportant', e.target.checked)}
                  disabled={loading}
                />
                <span className="text-sm font-medium">Mark as Important</span>
              </label>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Topics</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="input flex-1"
                  placeholder="Add a topic (e.g., React, Node.js, HR)"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={addTopic}
                  className="btn btn-secondary"
                  disabled={loading || !newTopic.trim()}
                >
                  Add
                </button>
              </div>
              {formData.topics.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.topics.map((topic, index) => (
                    <span
                      key={index}
                      className="badge badge-primary flex items-center gap-1"
                    >
                      {topic}
                      <button
                        type="button"
                        onClick={() => removeTopic(topic)}
                        className="text-xs hover:text-danger"
                        disabled={loading}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? <span className="loading"></span> : (isEditing ? 'Update Question' : 'Create Question')}
            </button>
            <Link to="/" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuestionForm;