// src/pages/MovieDetail.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFavorites } from "../FavoritesContext";
import { Button } from "../components/ui/button"; // ✅ Corrected import path

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { favorites, toggleFavorite } = useFavorites();

  const isFavorite = favorites.some((fav) => fav.imdbID === id);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=2d77c437&i=${id}&plot=full`);
        const data = await res.json();
        if (data.Response === "True") {
          setMovie(data);
        } else {
          setMovie(null);
        }
      } catch (error) {
        console.error("Error fetching movie:", error);
        setMovie(null);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  if (!movie) return <div className="text-center mt-10 text-red-500">Movie not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <Button className="mb-4" onClick={() => navigate(-1)}>← Back</Button>

      <div className="flex flex-col md:flex-row gap-6 bg-white dark:bg-zinc-800 shadow rounded-xl overflow-hidden p-4">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-full md:w-64 rounded object-cover"
        />

        <div className="space-y-2 text-zinc-800 dark:text-white">
          <h2 className="text-3xl font-bold">{movie.Title}</h2>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>

          <Button
            variant={isFavorite ? "destructive" : "default"}
            onClick={() => toggleFavorite(movie)}
          >
            {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
