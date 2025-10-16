import { Link } from 'react-router-dom';

export function PlanetsList({ planets, loading }) {
  if (loading) {
    return <div className="text-center py-4">Loading planets...</div>;
  }

  if (!planets || planets.length === 0) {
    return <div className="text-center py-4">No planets found.</div>;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {planets.map((planet) => {
        const parts = planet.url ? planet.url.split('/').filter(Boolean) : [];
        const id = parts.length > 0 ? parts[parts.length - 1] : '';
        return (
          <Link
            key={planet.name}
            to={`/planet/${id}`}
            state={{ url: planet.url }}
            className="block p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="text-lg font-semibold mb-2">{planet.name}</h3>
            <div className="text-sm text-gray-600">
              <p>Climate: {planet.climate}</p>
              <p>Population: {planet.population}</p>
              <p>Terrain: {planet.terrain}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}