import { useContext } from "react";
import { themeContext } from "./Favorite";

// تحديد نوع الفيلم
type FavoriteMovie = {
  poster: string;
  title: string;
};

function FavoriteList() {
  const { favorites } = useContext(themeContext);

  return (
    <div className="text-white">
      <h1 className="text-2xl mb-4">My Favorite Movies</h1>
      {favorites.length === 0 ? (
        <p>No favorites added yet!</p>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {favorites.map((fav: FavoriteMovie, index: number) => (
            <div key={index} className="text-center">
              <img
                src={fav.poster}
                alt={fav.title}
                className="w-40 h-60 mx-auto rounded-lg"
              />
              <p className="mt-2">{fav.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoriteList;
