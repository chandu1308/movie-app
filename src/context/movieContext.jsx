import { useState, useEffect, createContext, useContext } from "react";
import { getPopularMovies, searchMovies } from "../Services/api";
// import { MovieContext } from "./movieContextValue.js";

const MovieContext = createContext();
export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [movieSearch, setMovieSearch] = useState("");
  const [popularMovies, setPopularMovies] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    const storedFavorites = localStorage.getItem("favorites");
    return storedFavorites ? JSON.parse(storedFavorites) : [];
  });

  useEffect(() => {
    const fetchPopularMovies = async () => {
      setLoading(true);
      try {
        const movies = await getPopularMovies();
        setPopularMovies(movies);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularMovies();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (movieSearch.trim() === "") {
      setError("Please enter a movie name.");
      return;
    } else {
      setLoading(true);
      searchMovies(movieSearch)
        .then((movies) => {
          setPopularMovies(movies);
          setMovieSearch("");
        })
        .finally(() => setLoading(false));
    }
    setError(null);
  }

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (movie) => {
    setFavorites((currentFavorites) =>
      currentFavorites.some((favorite) => favorite.id === movie.id)
        ? currentFavorites
        : [...currentFavorites, movie],
    );
  };

  const removeFavorite = (movieId) => {
    setFavorites((currentFavorites) =>
      currentFavorites.filter((favorite) => favorite.id !== movieId),
    );
  };

  const isFavorite = (movieId) => {
    return favorites.some((fav) => fav.id === movieId);
  };

  return (
    <MovieContext.Provider
      value={{
        error,
        loading,
        movieSearch,
        popularMovies,
        favorites,
        addFavorite,
        removeFavorite,
        setMovieSearch,
        handleSubmit,
        isFavorite,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};
