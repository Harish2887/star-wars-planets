export const fetchPlanetByUrl = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch planet');
    return await response.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const fetchNameFromUrl = async (url) => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch resource');
    const data = await res.json();
    return data.name || data.title || 'Unknown';
  } catch (err) {
    console.error(err);
    return 'Unknown';
  }
};

export const fetchPlanetById = async (id) => {
  try {
    const url = `https://swapi.profiq.com/api/planets/${id}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch planet by id');
    return await res.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
};