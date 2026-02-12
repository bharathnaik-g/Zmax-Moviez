import { NavLink, Route, Routes } from 'react-router-dom';
import { useFavorites } from './context/FavoritesContext';
import HomePage from './pages/HomePage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import FavoritesPage from './pages/FavoritesPage';

function App() {
  const { darkMode, toggleDarkMode, favorites } = useFavorites();

  return (
    <div className={`app ${darkMode ? 'theme-dark' : 'theme-light'}`}>
      <header className="app-header">
        <div className="container nav-wrap">
          <h1 className="brand">Zmax-Moviez</h1>
          <nav className="nav-links">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
              Home
            </NavLink>
            <NavLink to="/favorites" className={({ isActive }) => (isActive ? 'active' : '')}>
              Favorites ({favorites.length})
            </NavLink>
          </nav>
          <button className="theme-toggle" onClick={toggleDarkMode}>
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </header>

      <main className="container app-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
