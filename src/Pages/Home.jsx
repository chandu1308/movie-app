import MovieCard from "../Components/movieCard.jsx";
import "../CSS/home.css";
import "../CSS/moviecard.css";
import "../CSS/app.css";
import "../CSS/index.css";
import { useMovieContext } from "../context/movieContext.jsx";

function Home() {
  const {
    error,
    loading,
    movieSearch,
    popularMovies,
    setMovieSearch,
    handleSubmit,
  } = useMovieContext();

  return (
    <>
      <section id="center">
        <h1>Movie Search</h1>
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={movieSearch}
            onChange={(e) => setMovieSearch(e.target.value)}
            className="search-input"
          />
          <input type="submit" value="Search" className="search-button" />
        </form>
        {loading && <p>Loading...</p>}
        <div className="movies-grid">
          {popularMovies.length === 0 && !error && (
            <p>No movies found. Please try a different search.</p>
          )}
          {error && <p className="error-message">{error}</p>}
          {popularMovies.map((movie) => {
            return (
              <>
                <MovieCard
                  key={movie.id}
                  id={movie.id}
                  title={movie.title}
                  poster_path={movie.poster_path}
                  releaseDate={movie.release_date}
                />
              </>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Home;
