import React, { createContext, useContext, useState, useEffect } from "react";

// Create context
const FavoritesContext = createContext();

// Provider component
export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add or remove movie from favorites
  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const isFav = prev.some((fav) => fav.imdbID === movie.imdbID);
      return isFav
        ? prev.filter((fav) => fav.imdbID !== movie.imdbID)
        : [...prev, movie];
    });
  };

  const clearFavorites = () => setFavorites([]);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, clearFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
};

// Hook for using favorites context
export const useFavorites = () => useContext(FavoritesContext);
