import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { PlanetsList } from '../PlanetsList';
import { describe, it, expect } from 'vitest';

const mockPlanets = [
  {
    name: 'Tatooine',
    url: 'https://swapi.profiq.com/api/planets/1/',
    climate: 'arid',
    population: '200000',
    terrain: 'desert'
  },
  {
    name: 'Alderaan',
    url: 'https://swapi.profiq.com/api/planets/2/',
    climate: 'temperate',
    population: '2000000000',
    terrain: 'grasslands, mountains'
  }
];

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('PlanetsList', () => {
  it('displays loading message when loading', () => {
    renderWithRouter(<PlanetsList planets={[]} loading={true} />);
    expect(screen.getByText('Loading planets...')).toBeInTheDocument();
  });

  it('displays no planets message when planets array is empty', () => {
    renderWithRouter(<PlanetsList planets={[]} loading={false} />);
    expect(screen.getByText('No planets found.')).toBeInTheDocument();
  });

  it('displays planets list when data is provided', () => {
    renderWithRouter(<PlanetsList planets={mockPlanets} loading={false} />);
    
    expect(screen.getByText('Tatooine')).toBeInTheDocument();
    expect(screen.getByText('Alderaan')).toBeInTheDocument();
    
    expect(screen.getByText('Climate: arid')).toBeInTheDocument();
    expect(screen.getByText('Population: 200000')).toBeInTheDocument();
    expect(screen.getByText('Terrain: desert')).toBeInTheDocument();
  });

  it('renders correct number of planet cards', () => {
    renderWithRouter(<PlanetsList planets={mockPlanets} loading={false} />);
    const planetCards = screen.getAllByRole('link');
    expect(planetCards).toHaveLength(2);
  });

  it('creates correct navigation links for each planet', () => {
    renderWithRouter(<PlanetsList planets={mockPlanets} loading={false} />);
    const links = screen.getAllByRole('link');
    
    expect(links[0]).toHaveAttribute('href', '/planet/1');
    expect(links[1]).toHaveAttribute('href', '/planet/2');
  });
});