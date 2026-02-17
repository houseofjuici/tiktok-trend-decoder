'use client';

import { useState, useRef } from 'react';

interface SearchBarProps {
  onSearch: (query: string, filters?: { type?: string; minGrowthRate?: number }) => void;
  isLoading?: boolean;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

function SearchBar({ onSearch, isLoading, inputRef }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<string>('');
  const [minGrowth, setMinGrowth] = useState<string>('');

  // Use provided ref or create local one
  const localInputRef = useRef<HTMLInputElement>(null);
  const ref = inputRef || localInputRef;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const filters: { type?: string; minGrowthRate?: number } = {};

    if (type) filters.type = type;
    if (minGrowth) filters.minGrowthRate = parseFloat(minGrowth);

    onSearch(query, filters);
  };

  return (
    <form onSubmit={handleSubmit} className="decode-panel p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <input
            ref={ref}
            type="text"
            placeholder="Search trends... (Press / to focus)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input w-full px-4 py-3 rounded-lg"
            disabled={isLoading}
            aria-label="Search trends"
          />
        </div>

        <div>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="search-input w-full px-4 py-3 rounded-lg appearance-none cursor-pointer"
            disabled={isLoading}
          >
            <option value="">All Types</option>
            <option value="hashtag">Hashtag</option>
            <option value="audio">Audio</option>
            <option value="challenge">Challenge</option>
          </select>
        </div>

        <div>
          <select
            value={minGrowth}
            onChange={(e) => setMinGrowth(e.target.value)}
            className="search-input w-full px-4 py-3 rounded-lg appearance-none cursor-pointer"
            disabled={isLoading}
          >
            <option value="">All Growth Rates</option>
            <option value="50">High Growth (50%+)</option>
            <option value="100">Very High (100%+)</option>
            <option value="150">Viral (150%+)</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 mt-4">
        <button
          type="submit"
          disabled={isLoading || !query}
          className="btn-meridian btn-primary px-6 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>

        {(query || type || minGrowth) && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setType('');
              setMinGrowth('');
              onSearch('');
            }}
            className="btn-meridian btn-secondary px-6 py-2 rounded-lg font-medium"
          >
            Clear
          </button>
        )}
      </div>
    </form>
  );
}

export default SearchBar;
