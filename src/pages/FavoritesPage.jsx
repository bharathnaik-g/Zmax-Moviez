import MovieGrid from '../components/MovieGrid';
import { useFavorites } from '../context/FavoritesContext';

function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div>
      <h2>Your Favorites</h2>
      <MovieGrid
        movies={favorites}
        renderAction={(movie) => (
          <button className="remove-btn" onClick={() => removeFavorite(movie.imdbID)}>
            Remove
          </button>
        )}
      />
    </div>
  );
}

export default FavoritesPage;
