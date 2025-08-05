import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import MovieCard from "../components/MovieCard";
import { useSearchParams } from "react-router-dom";


const API_KEY = "2d77c437"; // Replace with your own API key

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
const initialQuery = searchParams.get("q") || "";

const [query, setQuery] = useState(initialQuery); 
const [movies, setMovies] = useState([]);
const [loading, setLoading] = useState(false);




    // ✅ Accept query as parameter
const fetchMovies = async (queryToUse) => {
  if (!queryToUse.trim()) return toast.error("Enter a movie name");
  setLoading(true);
  try {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${queryToUse}`);
    const data = await res.json();
    if (data.Response === "True") {
      setMovies(data.Search);
    } else {
      toast.error(data.Error);
      setMovies([]);
    }
  } catch (err) {
    toast.error("Failed to fetch movies.");
  } finally {
    setLoading(false);
  }
};


    const handleSearch = (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        setSearchParams({ q: query });
        fetchMovies(query); // your existing fetch function
    };

    useEffect(() => {
  const isFirstLoad = sessionStorage.getItem("hasLoaded");

  if (!isFirstLoad) {
    // First load or refresh → Reset everything
    sessionStorage.setItem("hasLoaded", "true");
    setQuery("");
    setMovies([]);
    setSearchParams({});
  } else {
    // User came back via back button
    const q = searchParams.get("q");
    if (q) {
      setQuery(q);
      fetchMovies(q);
    }
  }
}, []);



    return (
        <div className="min-h-[90vh] bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800 transition-colors px-4 py-10">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-6 text-center text-gray-800 dark:text-white">
                    🎬 Movie Explorer
                </h1>

                <form
                    onSubmit={handleSearch}
                    className="w-full max-w-3xl mx-auto mb-10 px-6 py-4 rounded-xl shadow-lg border border-gray-200 dark:border-zinc-700 backdrop-blur-md bg-white/60 dark:bg-zinc-800/60 animate-fade-in transition-all flex flex-col sm:flex-row items-center gap-4"
                >
                    <div className="relative w-full flex-1 group">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-zinc-400 h-5 w-5 transition-opacity group-focus-within:opacity-100 opacity-70"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                            />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search movies..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 shadow-sm animate-slide-in group-hover:shadow-lg"
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-lg transition-transform transform hover:scale-105 focus:scale-105 active:scale-100 w-full sm:w-auto animate-bounce-slow"
                    >
                        Search
                    </button>
                </form>



                {loading && (
                    <div className="flex justify-center items-center gap-2 text-zinc-700 dark:text-zinc-300">
                        <svg
                            className="w-5 h-5 animate-spin text-indigo-600"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                            />
                        </svg>
                        <span>Loading...</span>
                    </div>
                )}


                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {movies.map((movie) => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                </div>

                {!loading && movies.length === 0 && (
                    <p className="text-center text-gray-500 dark:text-gray-400 mt-10">
                        No results. Try searching for something else!
                    </p>
                )}
            </div>
        </div>
    );
};

export default Home;
