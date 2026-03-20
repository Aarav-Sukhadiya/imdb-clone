import React, { createContext, useState, useEffect, useContext } from 'react';

const WatchListContext = createContext();

export const useWatchList = () => useContext(WatchListContext);

export const WatchListProvider = ({ children }) => {
  const [watchList, setWatchList] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('watchlist');
    if (stored) {
      try {
        setWatchList(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse watchlist from localStorage', e);
      }
    }
  }, []);

  // Save to localStorage whenever watchList changes
  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchList));
  }, [watchList]);

  const addToWatchList = (movie) => {
    setWatchList(prev => {
      // Avoid duplicates
      if (prev.some(m => m.id === movie.id)) return prev;
      return [...prev, movie];
    });
  };

  const removeFromWatchList = (movieId) => {
    setWatchList(prev => prev.filter(movie => movie.id !== movieId));
  };

  const isInWatchList = (movieId) => {
    return watchList.some(movie => movie.id === movieId);
  };

  return (
    <WatchListContext.Provider value={{ watchList, addToWatchList, removeFromWatchList, isInWatchList }}>
      {children}
    </WatchListContext.Provider>
  );
};