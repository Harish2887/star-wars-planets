export const BASE_URL = 'https://swapi.profiq.com/api';
export const FETCH_PLANETS = `${BASE_URL}/planets/?page=`;
export const SEARCH_PLANETS = `${BASE_URL}/planets/?search=`;

export const fetchPlanets = async (page = 1) => {
  try {
    const response = await fetch(`${BASE_URL}/planets/?page=${page}`);
    if (!response.ok) {
      throw new Error('Failed to fetch planets');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching planets:', error);
    throw error;
  }
};

export const searchPlanets = async (searchTerm) => {
  try {
    const response = await fetch(`${BASE_URL}/planets/?search=${encodeURIComponent(searchTerm)}`);
    if (!response.ok) {
      throw new Error('Failed to search planets');
    }
    return await response.json();
  } catch (error) {
    console.error('Error searching planets:', error);
    throw error;
  }
};