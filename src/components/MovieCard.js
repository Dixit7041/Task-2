import React from "react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
      className="cursor-pointer group bg-white dark:bg-zinc-800 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-105 rounded-xl overflow-hidden border border-gray-200 dark:border-zinc-700"
    >
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"}
        alt={movie.Title}
        className="w-full h-72 object-cover transition-opacity duration-300"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white truncate">
          {movie.Title}
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
          {movie.Year}
        </p>
        <button className="mt-3 px-3 py-1 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded shadow">
          View Details
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
