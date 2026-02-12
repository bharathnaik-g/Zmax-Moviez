import { Link } from 'react-router-dom';

const FALLBACK_POSTER = 'https://placehold.co/300x450?text=No+Poster';

function MovieCard({ movie, actionSlot }) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER;

  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.imdbID}`} className="movie-card-link">
        <img src={poster} alt={`${movie.Title} poster`} loading="lazy" />
        <div className="movie-meta">
          <h3>{movie.Title}</h3>
          <p>Year: {movie.Year}</p>
          <p>IMDb: {movie.imdbRating || 'N/A'}</p>
        </div>
      </Link>
      {actionSlot && <div className="movie-action">{actionSlot}</div>}
    </article>
  );
}

export default MovieCard;
