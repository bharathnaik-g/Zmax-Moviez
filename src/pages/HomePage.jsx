import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import Spinner from '../components/Spinner';
import { searchMovies } from '../utils/api';

function HomePage() {
  const [query, setQuery] = useState('batman');
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const totalPages = Math.max(1, Math.ceil(totalResults / 10));

  const fetchMovies = async (searchTerm, pageNumber = 1) => {
    if (!searchTerm) {
      setError('Please enter a movie title.');
      setMovies([]);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await searchMovies(searchTerm, pageNumber);
      setMovies(data.movies);
      setTotalResults(data.totalResults);
    } catch (err) {
      setMovies([]);
      setTotalResults(0);
      setError(err.message || 'Something went wrong while searching.');
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchMovies(query, 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = async (searchTerm) => {
    setQuery(searchTerm);
    setPage(1);
    await fetchMovies(searchTerm, 1);
  };

  const handlePagination = async (nextPage) => {
    setPage(nextPage);
    await fetchMovies(query, nextPage);
  };

  return (
    <div>
      <SearchBar onSearch={handleSearch} initialQuery={query} />

      {error && <p className="error">{error}</p>}

      {loading ? (
        <Spinner />
      ) : (
        <>
          <MovieGrid movies={movies} />
          {!!movies.length && (
            <div className="pagination">
              <button onClick={() => handlePagination(page - 1)} disabled={page <= 1}>
                Previous
              </button>
              <span>
                Page {page} of {totalPages}
              </span>
              <button onClick={() => handlePagination(page + 1)} disabled={page >= totalPages}>
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default HomePage;
