import { createContext } from "react";

export type FavoriteMovie = {
  id: number;
  poster: string;
  title: string;
};

export type ThemeContextType = {
  favorites: FavoriteMovie[];
  addToFavorites: (movie: FavoriteMovie) => void;
  removeFromFavorites: (movieId: number) => void;
};

export const themeContext = createContext<ThemeContextType>({
  favorites: [],
  addToFavorites: () => {},
  removeFromFavorites: () => {},
});
