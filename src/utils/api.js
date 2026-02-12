const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

async function request(params) {
  if (!API_KEY) {
    throw new Error('Missing OMDB API key. Add VITE_OMDB_API_KEY in your .env file.');
  }

  const query = new URLSearchParams({ ...params, apikey: API_KEY });
  const response = await fetch(`${BASE_URL}?${query.toString()}`);

  if (!response.ok) {
    throw new Error('Failed to connect to movie service. Please try again later.');
  }

  const data = await response.json();

  if (data.Response === 'False') {
    throw new Error(data.Error || 'Unknown API error.');
  }

  return data;
}

export async function searchMovies(term, page = 1) {
  const data = await request({ s: term, page: String(page) });

  const withRatings = await Promise.all(
    (data.Search || []).map(async (movie) => {
      try {
        const detail = await request({ i: movie.imdbID, plot: 'short' });
        return { ...movie, imdbRating: detail.imdbRating || 'N/A' };
      } catch {
        return { ...movie, imdbRating: 'N/A' };
      }
    })
  );

  return {
    movies: withRatings,
    totalResults: Number(data.totalResults || 0)
  };
}

export function getMovieDetails(id) {
  return request({ i: id, plot: 'full' });
}
