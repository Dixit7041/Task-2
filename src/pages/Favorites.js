// pages/Favorites.js
import React from "react";
import { useFavorites } from "../FavoritesContext";
import MovieCard from "../components/MovieCard";
import { Button } from "../components/ui/button";

const Favorites = () => {
  const { favorites, clearFavorites } = useFavorites();

  const exportFavorites = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(favorites, null, 2));
    const dlAnchor = document.createElement("a");
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", "favorites.json");
    document.body.appendChild(dlAnchor); // Required for some browsers
    dlAnchor.click();
    document.body.removeChild(dlAnchor);
  };

  return (
    <div className="p-4 max-w-5xl mx-auto bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors min-h-[80vh]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-zinc-800 dark:text-white">Your Favorites</h2>
        {favorites.length > 0 && (
          <div className="flex gap-2">
            
            <Button variant="destructive" onClick={clearFavorites}>Clear All</Button>
          </div>
        )}
      </div>

      {favorites.length === 0 ? (
        <p className="text-center text-zinc-500">No favorite movies added.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
