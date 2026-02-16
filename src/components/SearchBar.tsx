'use client';

import { useState, useRef, ForwardedRef, forwardRef } from 'react';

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
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <input
            ref={ref}
            type="text"
            placeholder="Search trends... (Press / to focus)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
            aria-label="Search trends"
          />
        </div>

        <div>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium"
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
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
          >
            Clear
          </button>
        )}
      </div>
    </form>
  );
}

export default SearchBar;
