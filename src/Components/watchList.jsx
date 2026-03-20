import React from 'react';
import { useWatchList } from '../context/WatchListContext';
import MovieCard from './MovieCard';

function WatchList() {
  const { watchList } = useWatchList();

  if (watchList.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Watchlist is Empty</h2>
        <p className="text-gray-600 mb-8">Start adding movies from the popular movies page!</p>
        <a
          href="/"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Browse Movies
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="mb-6 text-3xl font-bold text-gray-800">My Watchlist</h2>
      <div className="grid grid-cols-5 gap-4">
        {watchList.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default WatchList;