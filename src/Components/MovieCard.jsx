import React from "react";
import { useWatchList } from "../context/WatchListContext";

function MovieCard({ movie }) {
  const { isInWatchList, addToWatchList, removeFromWatchList } = useWatchList();
  const inWatchList = isInWatchList(movie.id);

  const handleToggle = () => {
    if (inWatchList) {
      removeFromWatchList(movie.id);
    } else {
      addToWatchList(movie);
    }
  };

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Poster";

  return (
    <div className="group relative overflow-hidden rounded-lg bg-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Poster Image */}
      <div className="aspect-[2/3] w-full overflow-hidden bg-gray-200">
        <img
          src={posterUrl}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Watchlist Button - with higher z-index */}
      <button
        onClick={handleToggle}
        className={`absolute top-2 right-2 z-10 rounded-full p-2 shadow-md transition-colors ${
          inWatchList
            ? "bg-red-500 text-white hover:bg-red-600"
            : "bg-gray-800/70 text-white hover:bg-gray-900/80"
        }`}
        title={inWatchList ? "Remove from watchlist" : "Add to watchlist"}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Overlay - now with pointer-events-none */}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
        <h3 className="text-lg font-bold text-white">{movie.title}</h3>
        <div className="mt-1 flex items-center justify-between text-sm text-gray-200">
          <span>
            {movie.release_date ? movie.release_date.slice(0, 4) : "N/A"}
          </span>
          <span className="flex items-center">
            <svg
              className="mr-1 h-4 w-4 fill-current text-yellow-400"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {movie.vote_average ? movie.vote_average.toFixed(1) : "?"}
          </span>
        </div>
      </div>

      {/* Static info for mobile */}
      <div className="p-3 sm:hidden">
        <h3 className="font-semibold text-gray-800 truncate">{movie.title}</h3>
        <p className="text-sm text-gray-600">
          {movie.release_date?.slice(0, 4) || "N/A"}
        </p>
      </div>
    </div>
  );
}

export default MovieCard;
