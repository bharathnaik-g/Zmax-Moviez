import MovieCard from './MovieCard';

function MovieGrid({ movies, renderAction }) {
  if (!movies.length) {
    return <p className="empty-state">No movies to display yet.</p>;
  }

  return (
    <section className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          actionSlot={renderAction ? renderAction(movie) : null}
        />
      ))}
    </section>
  );
}

export default MovieGrid;
