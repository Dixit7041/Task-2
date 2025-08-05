// Main App Entry
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieDetails from "./components/MovieDetail"; 
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import { FavoritesProvider } from "./FavoritesContext";
import Header from "./components/Header";
import { ThemeProvider } from "./ThemeContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

export default function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider> {/* ✅ Add this wrapper */}
        <Router>
          <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors">
          <Header />
            <Routes>
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<Favorites />} />
            </Routes>
            <ToastContainer position="top-right" autoClose={2000} theme="colored" />
          </div>
        </Router>
      </FavoritesProvider>
    </ThemeProvider>
  );
}
