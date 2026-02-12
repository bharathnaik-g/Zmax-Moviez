import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const FAVORITES_KEY = 'zmax_favorites';
const THEME_KEY = 'zmax_theme';

const FavoritesContext = createContext(null);

function safeParse(value, fallback) {
  try {
    return JSON.parse(value) ?? fallback;
  } catch {
    return fallback;
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem(FAVORITES_KEY);
    return saved ? safeParse(saved, []) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    return savedTheme === 'dark';
  });

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const value = useMemo(
    () => ({
      favorites,
      darkMode,
      toggleDarkMode: () => setDarkMode((prev) => !prev),
      isFavorite: (id) => favorites.some((movie) => movie.imdbID === id),
      addFavorite: (movie) => {
        setFavorites((prev) => (prev.some((item) => item.imdbID === movie.imdbID) ? prev : [...prev, movie]));
      },
      removeFavorite: (id) => {
        setFavorites((prev) => prev.filter((movie) => movie.imdbID !== id));
      }
    }),
    [favorites, darkMode]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }

  return context;
}
