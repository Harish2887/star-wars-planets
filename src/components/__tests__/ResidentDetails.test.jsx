import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Residents from '../ResidentDetails';
import { fetchNameFromUrl } from '../../services/planetService';

vi.mock('../../services/planetService', () => ({
  fetchNameFromUrl: vi.fn()
}));

describe('Residents', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state while fetching resident data', () => {
    fetchNameFromUrl.mockReturnValue(new Promise(() => {}));
    
    render(<Residents residentUrls={['https://swapi.profiq.com/api/people/1/']} />);
    expect(screen.getByText('Loading residents...')).toBeInTheDocument();
  });

  it('displays "No known residents" when no residents are provided', () => {
    render(<Residents residentUrls={[]} />);
    expect(screen.getByText('No known residents.')).toBeInTheDocument();
  });

  it('displays resident names when data is loaded', async () => {
    const mockResidents = ['Luke Skywalker', 'Leia Organa'];
    fetchNameFromUrl
      .mockResolvedValueOnce(mockResidents[0])
      .mockResolvedValueOnce(mockResidents[1]);

    render(
      <Residents 
        residentUrls={[
          'https://swapi.profiq.com/api/people/1/',
          'https://swapi.profiq.com/api/people/2/'
        ]} 
      />
    );

    await screen.findByText('Luke Skywalker');
    await screen.findByText('Leia Organa');

    expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
    expect(screen.getByText('Leia Organa')).toBeInTheDocument();
  });

  it('handles errors when fetching resident data', async () => {
    fetchNameFromUrl.mockRejectedValue(new Error('Failed to fetch'));

    render(
      <Residents 
        residentUrls={['https://swapi.profiq.com/api/people/1/']} 
      />
    );

    const errorMessage = await screen.findByText('Error loading residents');
    expect(errorMessage).toBeInTheDocument();
  });

  it('limits the number of residents to 10', () => {
    const residentUrls = Array(15).fill('https://swapi.profiq.com/api/people/1/');
    render(<Residents residentUrls={residentUrls} />);
    
    expect(fetchNameFromUrl).toHaveBeenCalledTimes(10);
  });

  it('handles null residentUrls', () => {
    render(<Residents residentUrls={null} />);
    expect(screen.getByText('No known residents.')).toBeInTheDocument();
  });

  it('handles undefined residentUrls', () => {
    render(<Residents residentUrls={undefined} />);
    expect(screen.getByText('No known residents.')).toBeInTheDocument();
  });

  it('handles invalid object residentUrls', () => {
    render(<Residents residentUrls={{}} />);
    expect(screen.getByText('No known residents.')).toBeInTheDocument();
  });
});