import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { useFavorites } from '../context/FavoritesContext';
import { getMovieDetails } from '../utils/api';

const FALLBACK_POSTER = 'https://placehold.co/320x480?text=No+Poster';

function MovieDetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const loadMovie = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (err) {
        setError(err.message || 'Unable to load movie details.');
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <p className="error">{error}</p>;
  if (!movie) return <p className="empty-state">Movie not found.</p>;

  const favorite = isFavorite(movie.imdbID);

  return (
    <section className="details-card">
      <img src={movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER} alt={`${movie.Title} poster`} />
      <div>
        <h2>{movie.Title}</h2>
        <p>{movie.Plot}</p>
        <ul className="details-list">
          <li><strong>Genre:</strong> {movie.Genre}</li>
          <li><strong>Runtime:</strong> {movie.Runtime}</li>
          <li><strong>Actors:</strong> {movie.Actors}</li>
          <li><strong>IMDb Rating:</strong> {movie.imdbRating}</li>
        </ul>

        <button
          className="favorite-btn"
          onClick={() =>
            favorite
              ? removeFavorite(movie.imdbID)
              : addFavorite({
                  imdbID: movie.imdbID,
                  Title: movie.Title,
                  Year: movie.Year,
                  Poster: movie.Poster,
                  imdbRating: movie.imdbRating
                })
          }
        >
          {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>
      </div>
    </section>
  );
}

export default MovieDetailsPage;
