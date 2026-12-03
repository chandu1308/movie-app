import { useMovieContext } from "../context/movieContext.jsx";

const MovieCard = ({ id, title, poster_path, releaseDate }) => {
  const { addFavorite, removeFavorite, isFavorite } = useMovieContext();
  const favorite = isFavorite(id);

  function onFavoriteClick() {
    if (favorite) {
      removeFavorite(id);
    } else {
      addFavorite({ id, title, poster_path, releaseDate });
    }
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${poster_path}`}
          alt={title}
        />
        <div className="movie-overlay">
          <button
            type="button"
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={onFavoriteClick}
            aria-label={favorite ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
            aria-pressed={favorite}
          >
            ♥
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{title}</h3>
        <p>{releaseDate?.split("-")[0]}</p>
      </div>
    </div>
  );
};

export default MovieCard;
