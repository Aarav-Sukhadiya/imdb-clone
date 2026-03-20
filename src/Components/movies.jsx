import React, { useEffect, useState } from "react";
import Banner from "./Banner";
import MovieCard from "./MovieCard";
import Pagination from "./Pagination";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZjdkZDE3OWVlMThmNzU0Y2JiNWVkMWMzYjQwZWYyMSIsIm5iZiI6MTc3Mzg0ODA0My41MTksInN1YiI6IjY5YmFjNWViNDMzNWNkZDc0ZTU3ZDFmZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.NDmcygIvrMSfCDUy380-c-eBpn4tSUDk3Efdrr40ulo",
        },
      };

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/popular?language=en-US&page=${currentPage}`,
          options
        );
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setMovies(data.results);
        setTotalPages(data.total_pages > 500 ? 500 : data.total_pages); // TMDB limits to 500 pages
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMovies();
  }, [currentPage]); // Re-fetch when currentPage changes

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <div>
        <Banner />
        <div className="flex h-64 items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Banner />
        <div className="flex h-64 items-center justify-center text-red-500">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div>
      <Banner />
      <div className="container mx-auto px-4 py-8">
        <h2 className="mb-6 text-3xl font-bold text-gray-800">Popular Movies</h2>
        {/* 5-column grid */}
        <div className="grid grid-cols-5 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}

export default Movies;