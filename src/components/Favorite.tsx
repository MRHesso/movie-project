import { createContext } from "react";
import ThemeProvider from "./ThemeProvider";
import Api from "./Api";
import FavoriteList from "./FavoriteList";

export const themeContext = createContext({
  favorites: [],
  addToFavorites: () => {},
});

function Favorite() {
  return (
    <ThemeProvider>
      <Api />
      <FavoriteList />
    </ThemeProvider>
  );
}

export default Favorite;
