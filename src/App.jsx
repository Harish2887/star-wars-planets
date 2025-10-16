import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'

const Home = lazy(() => import('./components/Home'));
const PlanetDetails = lazy(() => import('./components/PlanetDetails').then(module => ({ default: module.PlanetDetails })));

function App() {
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8">Star Wars Planets</h1>
        <Routes>
          <Route
            path="/"
            element={
              <Suspense fallback={<div className="p-4">Loading...</div>}>
                <Home />
              </Suspense>
            }
          />
          <Route 
            path="/planet/:id" 
            element={
              <Suspense fallback={<div className="p-4">Loading planet details...</div>}>
                <PlanetDetails />
              </Suspense>
            } 
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
