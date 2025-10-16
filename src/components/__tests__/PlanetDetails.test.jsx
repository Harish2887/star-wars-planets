import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter, useNavigate, useParams } from 'react-router-dom';
import { PlanetDetails } from '../PlanetDetails';
import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(() => vi.fn()),
    useParams: vi.fn(() => ({ id: '1' }))
  };
});

vi.mock('../../hooks/useFetch', () => ({
  default: vi.fn()
}));

import useFetch from '../../hooks/useFetch';

const mockPlanet = {
  name: 'Tatooine',
  climate: 'arid',
  terrain: 'desert',
  population: '200000',
  rotation_period: '23',
  orbital_period: '304',
  residents: [
    'https://swapi.profiq.com/api/people/1/',
    'https://swapi.profiq.com/api/people/2/'
  ]
};

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('PlanetDetails', () => {
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);
    vi.mocked(useParams).mockReturnValue({ id: '1' });
    useFetch.mockImplementation(() => ({
      data: null,
      loading: false,
      error: null
    }));
  });

  it('shows loading state while fetching data', async () => {
    useFetch.mockReturnValue({
      data: null,
      loading: true,
      error: null
    });

    renderWithRouter(<PlanetDetails />);
    
    const loadingElement = screen.getByText('Loding');
    expect(loadingElement).toBeInTheDocument();
    expect(useFetch).toHaveBeenCalledWith('https://swapi.profiq.com/api/planets/1');
  });

  it('displays planet details when data is loaded', () => {
    useFetch.mockReturnValue({
      data: mockPlanet,
      loading: false,
      error: null
    });

    renderWithRouter(<PlanetDetails />);
    expect(screen.getByText('Tatooine')).toBeInTheDocument();

    const details = [
      { label: 'Climate', value: 'arid' },
      { label: 'Terrain', value: 'desert' },
      { label: 'Population', value: '200000' },
      { label: 'Rotation period', value: '23' },
      { label: 'Orbital period', value: '304' }
    ];

    details.forEach(({ label, value }) => {
      const labelElement = screen.getByText((content, element) => {
        return element.tagName.toLowerCase() === 'strong' && content.includes(label);
      });
      
      expect(labelElement.closest('p')).toHaveTextContent(value);
    });
  });

  it('displays error message when fetch fails', () => {
    const errorMessage = 'Error fetching planet data';
    useFetch.mockReturnValue({
      data: null,
      loading: false,
      error: errorMessage
    });

    renderWithRouter(<PlanetDetails />);
    expect(screen.getByText('No planet selected or invalid planet ID.')).toBeInTheDocument();
  });

  it('shows no planet message when ID is missing', () => {
    vi.mocked(useParams).mockReturnValue({ id: null });
    useFetch.mockReturnValue({
      data: null,
      loading: false,
      error: null
    });
    
    renderWithRouter(<PlanetDetails />);
    
    const message = screen.getByText('No planet selected or invalid planet ID.');
    expect(message).toBeInTheDocument();
  });

  it('navigates back when back button is clicked', () => {
    useFetch.mockReturnValue({
      data: mockPlanet,
      loading: false,
      error: null
    });

    renderWithRouter(<PlanetDetails />);
    
    const backButton = screen.getByRole('button', { name: 'Back' });
    expect(backButton).toBeInTheDocument();
    
    fireEvent.click(backButton);
    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  it('handles empty planet data gracefully', () => {
    const emptyPlanet = {
      name: 'Unknown Planet',
      climate: '',
      terrain: '',
      population: 'unknown',
      rotation_period: 'unknown',
      orbital_period: 'unknown',
      residents: []
    };

    useFetch.mockReturnValue({
      data: emptyPlanet,
      loading: false,
      error: null
    });

    renderWithRouter(<PlanetDetails />);
    
    expect(screen.getByText('Unknown Planet')).toBeInTheDocument();
    
    const populationLabel = screen.getByText((content, element) => {
      return element.tagName.toLowerCase() === 'strong' && content.includes('Population');
    });
    expect(populationLabel.closest('p')).toHaveTextContent('unknown');
    expect(screen.getByText('No known residents.')).toBeInTheDocument();
  });
});