import { useContext } from "react";
import { themeContext, FavoriteMovie } from "./Favorite";
import { AiFillHeart } from "react-icons/ai";
import { Link, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import HeroSection from "./HeroSection";

const API_KEY = "71b832d669ffad6485e3540ab8a2de23";
const baseUrl = "https://api.themoviedb.org/3/";

type MovieItem = {
  id: number;
  title: string;
  poster_path: string | null;
};

type ApiProps = {
  searchTerm?: string;
  genreId?: number | null;
};

const fetchMovies = async (
  searchTerm?: string,
  genreId?: number | null
): Promise<MovieItem[]> => {
  let endpoint = "discover/movie";
  if (searchTerm) endpoint = "search/movie";

  try {
    const { data } = await axios.get(`${baseUrl}${endpoint}`, {
      params: {
        api_key: API_KEY,
        ...(searchTerm && { query: searchTerm }),
        ...(genreId && { with_genres: genreId }),
      },
    });
    return data.results ?? [];
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};

function Api({ searchTerm, genreId }: ApiProps) {
  const { favorites, addToFavorites, removeFromFavorites } =
    useContext(themeContext);
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery<MovieItem[]>({
    queryKey: ["movie", searchTerm, genreId],
    queryFn: () => fetchMovies(searchTerm, genreId),
  });

  if (isLoading) return <p className="text-white">Loading...</p>;
  if (error) return <p className="text-red-500">Error fetching data...</p>;

  const handleLikeClick = (movie: MovieItem) => {
    const userName = localStorage.getItem("userName");
    if (!userName) {
      alert("يجب تسجيل الدخول لإضافة الفيلم إلى المفضلة");
      navigate("/signin");
      return;
    }

    const isFavorite = favorites.some((fav: FavoriteMovie) => fav.id === movie.id);

    if (isFavorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites({
        id: movie.id,
        title: movie.title,
        poster: movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : "https://via.placeholder.com/300x300?text=No+Image",
      });
    }
  };

  return (
    <div className="relative text-white">
      <HeroSection />
      <div className="md:grid grid-cols-4 text-white text-center gap-1">
        {data?.map((movie) => {
          const isFavorite = favorites.some((fav) => fav.id === movie.id);
          return (
            <div key={movie.id} className="p-2 cursor-pointer relative">
              <Link to={`/movie/${movie.id}`} state={{ movie }}>
                <img
                  className="w-[300px] h-[300px] mx-auto rounded-[20px] transition-transform transform hover:scale-105"
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : "https://via.placeholder.com/300x300?text=No+Image"
                  }
                  alt={movie.title}
                />
              </Link>

              <AiFillHeart
                className={`w-[30px] h-[30px] md:relative md:top-10 cursor-pointer ${
                  isFavorite ? "text-red-500" : "text-white"
                }`}
                onClick={() => handleLikeClick(movie)}
              />
              <p className="mt-2">{movie.title}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Api;
