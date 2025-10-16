import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useDebounce } from '../hooks/useDebounce';
import { SEARCH_PLANETS } from '../services/api';
import useFetch from '../hooks/useFetch';

export function SearchBar({ onSearchResults }) {
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchTerm = useDebounce(searchValue, 500);
  const inputRef = useRef(null);

  useLayoutEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const searchUrl = debouncedSearchTerm.trim() 
    ? `${SEARCH_PLANETS}${encodeURIComponent(debouncedSearchTerm)}`
    : null;

  const { data, loading, error } = useFetch(searchUrl);

  const handleChange = (e) => {
    const val = e.target.value;
    setSearchValue(val);
  };

  useEffect(() => {
    const isSearchActive = searchValue.trim() !== '';
    
    if (!isSearchActive) {
      onSearchResults(null, false);
    } else if (data) {
      onSearchResults(data, true);
    }
    
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [data, searchValue, onSearchResults]);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4" data-testid="search-form">
      <div className="flex gap-2">
        <Input
          ref={inputRef}
          type="text"
          value={searchValue}
          onChange={handleChange}
          placeholder="Search planets..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
        <Button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Search'}
        </Button>
      </div>
      {error && (
        <div className="mt-2 text-red-500 text-sm">
          Search error: {error.message || 'Failed to search planets'}
        </div>
      )}
    </form>
  );
}