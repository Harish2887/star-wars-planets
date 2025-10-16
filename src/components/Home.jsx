import React, { useState, useEffect } from "react";
import { Pagination } from "./Pagination";
import { PlanetsList } from "./PlanetsList";
import { SearchBar } from "./SearchBar";
import { fetchPlanets } from "../services/api";

export default function Home() {
  const [page, setPage] = useState(1);
  const [planets, setPlanets] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const loadPlanets = async () => {
      try {
        if (isSearching) return;
        setLoading(true);
        const data = await fetchPlanets(page);
        if (data && data.results) {
          setPlanets(data.results);
          setTotalPages(Math.ceil(data.count / 10));
          setError(null);
        } else {
          throw new Error('Invalid data format received');
        }
      } catch (err) {
        setError(err.message);
        setPlanets([]);
      } finally {
        setLoading(false);
      }
    };

    loadPlanets();
  }, [page, isSearching]);

  const handleSearchResults = (results, isSearchActive) => {
    setIsSearching(isSearchActive);
    if (!results) return;
    
    setPlanets(results.results || []);
    setTotalPages(Math.ceil(results.count / 10));
    if (page !== 1) {
      setPage(1);
    }
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error.message || error}</div>;

  return (
    <>
      <SearchBar onSearchResults={handleSearchResults} />
      <PlanetsList planets={planets} loading={loading} />
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </>
  );
}