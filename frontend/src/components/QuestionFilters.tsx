import React, { useState } from 'react';
import { QuestionFilters } from '../types';

interface QuestionFiltersProps {
  filters: QuestionFilters;
  onFiltersChange: (filters: QuestionFilters) => void;
  availableTopics: string[];
  availableCompanies: string[];
}

const QuestionFiltersComponent: React.FC<QuestionFiltersProps> = ({
  filters,
  onFiltersChange,
  availableTopics,
  availableCompanies
}) => {
  const [showFilters, setShowFilters] = useState(false);

  const handleFilterChange = (key: keyof QuestionFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters = Object.keys(filters).some(key => 
    filters[key as keyof QuestionFilters] !== undefined && 
    filters[key as keyof QuestionFilters] !== ''
  );

  return (
    <div className="mb-6">
      <div className="flex items-center gap-4 mb-4">
        <input
          type="text"
          placeholder="Search questions..."
          value={filters.search || ''}
          onChange={(e) => handleFilterChange('search', e.target.value)}
          className="input flex-1"
        />
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="btn btn-secondary"
        >
          Filters {hasActiveFilters && '(Active)'}
        </button>
        {hasActiveFilters && (
          <button onClick={clearFilters} className="btn btn-secondary btn-sm">
            Clear
          </button>
        )}
      </div>

      {showFilters && (
        <div className="card">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Difficulty</label>
              <select
                value={filters.difficulty || ''}
                onChange={(e) => handleFilterChange('difficulty', e.target.value || undefined)}
                className="input select"
              >
                <option value="">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Revision Status</label>
              <select
                value={filters.revisionStatus || ''}
                onChange={(e) => handleFilterChange('revisionStatus', e.target.value || undefined)}
                className="input select"
              >
                <option value="">All Questions</option>
                <option value="recent">Recently Revised</option>
                <option value="pending">Needs Revision</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Company</label>
              <select
                value={filters.company || ''}
                onChange={(e) => handleFilterChange('company', e.target.value || undefined)}
                className="input select"
              >
                <option value="">All Companies</option>
                {availableCompanies.map(company => (
                  <option key={company} value={company}>{company}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Topics</label>
              <div className="flex flex-wrap gap-2">
                {availableTopics.map(topic => (
                  <label key={topic} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filters.topics?.includes(topic) || false}
                      onChange={(e) => {
                        const currentTopics = filters.topics || [];
                        const newTopics = e.target.checked
                          ? [...currentTopics, topic]
                          : currentTopics.filter(t => t !== topic);
                        handleFilterChange('topics', newTopics.length > 0 ? newTopics : undefined);
                      }}
                    />
                    <span className="text-sm">{topic}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={filters.isImportant || false}
                  onChange={(e) => handleFilterChange('isImportant', e.target.checked || undefined)}
                />
                <span className="text-sm">Important only</span>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionFiltersComponent;