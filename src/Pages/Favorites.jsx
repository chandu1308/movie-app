import "../CSS/favorites.css";
import { useMovieContext } from "../context/movieContext.jsx";
import MovieCard from "../Components/movieCard.jsx";

export const Favorites = () => {
  const { favorites } = useMovieContext();

  return (
    <div className="favorites-container">
      <h1>My Favorite Movies</h1>
      {favorites.length === 0 ? (
        <p>You have no favorite movies yet.</p>
      ) : (
        <div className="favorites-grid">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              poster_path={movie.poster_path}
              releaseDate={movie.releaseDate}
            />
          ))}
        </div>
      )}
    </div>
  );
};
