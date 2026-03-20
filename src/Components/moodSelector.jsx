import React, { useState } from 'react';
import MovieCard from './MovieCard'; // adjust path if needed
import { useWatchList } from '../context/WatchListContext'; // optional, if you want watchlist functionality in mood results

// Mood to genre mapping
const moodToGenres = {
  happy: [35, 10751], // Comedy, Family
  sad: [18, 10749],    // Drama, Romance
  excited: [28, 12, 878], // Action, Adventure, Sci-Fi
  relaxed: [99, 36],    // Documentary, History
  scared: [27, 53],     // Horror, Thriller
  romantic: [10749],    // Romance
  // Add more moods as you like
};

function MoodSelector() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMoviesByMood = async (mood) => {
    setLoading(true);
    setError(null);
    const genreIds = moodToGenres[mood].join(',');

    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization:
          'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZjdkZDE3OWVlMThmNzU0Y2JiNWVkMWMzYjQwZWYyMSIsIm5iZiI6MTc3Mzg0ODA0My41MTksInN1YiI6IjY5YmFjNWViNDMzNWNkZDc0ZTU3ZDFmZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.NDmcygIvrMSfCDUy380-c-eBpn4tSUDk3Efdrr40ulo',
      },
    };

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc&with_genres=${genreIds}`,
        options
      );
      if (!response.ok) throw new Error('Failed to fetch movies');
      const data = await response.json();
      setMovies(data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMoodClick = (mood) => {
    setSelectedMood(mood);
    fetchMoviesByMood(mood);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Select Your Mood</h2>

      {/* Mood buttons */}
      <div className="flex flex-wrap gap-4 mb-8">
        {Object.keys(moodToGenres).map((mood) => (
          <button
            key={mood}
            onClick={() => handleMoodClick(mood)}
            className={`px-6 py-3 rounded-full text-white font-semibold capitalize transition transform hover:scale-105 ${
              selectedMood === mood
                ? 'bg-blue-600 ring-4 ring-blue-300'
                : 'bg-gray-600 hover:bg-gray-700'
            }`}
          >
            {mood}
          </button>
        ))}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="flex justify-center items-center h-64">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="text-center text-red-500 py-8">
          <p>Error: {error}</p>
          <button
            onClick={() => handleMoodClick(selectedMood)}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Movie results */}
      {!loading && !error && movies.length > 0 && (
        <>
          <h3 className="text-2xl font-semibold text-gray-700 mb-4 capitalize">
            {selectedMood} Movies
          </h3>
          <div className="grid grid-cols-5 gap-4">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      )}

      {/* No results message */}
      {!loading && !error && selectedMood && movies.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          No movies found for this mood. Try another mood.
        </div>
      )}
    </div>
  );
}

export default MoodSelector;