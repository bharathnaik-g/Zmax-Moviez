import { useState } from 'react';

function SearchBar({ onSearch, initialQuery = '' }) {
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by title (e.g., Interstellar)"
        aria-label="Search movies"
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
