import { useState, ReactNode } from "react";
import { themeContext, FavoriteMovie } from "./Favorite";

type ThemeProviderProps = {
  children: ReactNode;
};

const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);

  const addToFavorites = (movie: FavoriteMovie) => {
    setFavorites((prev) => [...prev, movie]);
  };

  const removeFromFavorites = (movieId: number) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== movieId));
  };

  const setValue = { favorites, addToFavorites, removeFromFavorites };

  return (
    <themeContext.Provider value={setValue}>{children}</themeContext.Provider>
  );
};

export default ThemeProvider;
