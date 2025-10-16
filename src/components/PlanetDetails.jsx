import useFetch from '../hooks/useFetch';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import Residents from './ResidentDetails';
import Loading from './ui/Loading';

function PlanetDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const planetUrl = id ? `https://swapi.profiq.com/api/planets/${id}` : null;
  const { data: planet, loading, error } = useFetch(planetUrl);

  if (!id || (!loading && !planet)) {
    return (
      <div className="container mx-auto p-4">
        <p>No planet selected or invalid planet ID.</p>
        <Button onClick={() => navigate('/')} className="mt-2">Back to List</Button>
      </div>
    );
  }

  if (loading) {
    return (
      <Loading loadinTxt={"Loading planet details..."}/>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <div className="p-4 text-red-500">Error: {error}</div>
        <Button onClick={() => navigate('/')} className="mt-2">Back</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <Button onClick={() => navigate(-1)} className="mb-4">Back</Button>
      <Card>
        <CardHeader className="text-2xl font-bold mb-2">{planet.name}</CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p><strong>Climate:</strong> {planet.climate}</p>
            <p><strong>Terrain:</strong> {planet.terrain}</p>
            <p><strong>Population:</strong> {planet.population}</p>
            <p><strong>Rotation period:</strong> {planet.rotation_period}</p>
            <p><strong>Orbital period:</strong> {planet.orbital_period}</p>
          </div>
          <div>
            <Residents residentUrls={planet.residents}/>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export { PlanetDetails };