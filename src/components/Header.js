// components/Header.js
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../ThemeContext";
import { Moon, Sun } from "lucide-react";

const Header = () => {
  const { darkMode, setDarkMode } = useTheme();
  const location = useLocation();

  const toggleTheme = () => setDarkMode(prev => !prev);

  return (
    <header className="flex items-center justify-between p-4 shadow bg-white dark:bg-gray-800 sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">
        🎬 Movie Explorer
      </Link>
      <nav className="flex gap-4 items-center">
        <Link
          to="/"
          className={`hover:underline ${location.pathname === "/" ? "font-semibold underline" : ""}`}
        >
          Home
        </Link>
        <Link
          to="/favorites"
          className={`hover:underline ${location.pathname === "/favorites" ? "font-semibold underline" : ""}`}
        >
          Favorites
        </Link>
        
         <button
          onClick={() => setDarkMode(!darkMode)}
          className="ml-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </nav>
    </header>
  );
};

export default Header;
