import React, { useState, ReactNode } from "react";
import { themeContext } from "./Favorite";

type FavoriteMovie = {
  id: number;
  poster: string;
  title: string;
};

type ThemeProviderProps = {
  children: ReactNode;
};

const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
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
