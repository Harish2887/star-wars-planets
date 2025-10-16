import { render, screen } from '@testing-library/react';
import { SearchBar } from '../SearchBar';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('SearchBar', () => {
  const mockOnSearchResults = vi.fn();
  let mockFetch;

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    mockFetch = vi.fn();
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('renders search input and button', () => {
    render(<SearchBar onSearchResults={mockOnSearchResults} />);
    expect(screen.getByPlaceholderText('Search planets...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('focuses input on mount', () => {
    render(<SearchBar onSearchResults={mockOnSearchResults} />);
    expect(screen.getByPlaceholderText('Search planets...')).toHaveFocus();
  });
});