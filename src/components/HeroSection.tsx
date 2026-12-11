import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const API_KEY = "71b832d669ffad6485e3540ab8a2de23";
const baseUrl = "https://api.themoviedb.org/3/";

type HeroMovie = {
  id: number;
  title: string;
  backdrop_path: string | null;
  overview: string | null;
};

const fetchMovies = async (): Promise<HeroMovie[]> => {
  try {
    const { data } = await axios.get(`${baseUrl}discover/movie`, {
      params: {
        api_key: API_KEY,
      },
    });
    return data.results ?? [];
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};

function HeroSection() {
  const {
    data: movies = [],
    isLoading,
    error,
  } = useQuery<HeroMovie[]>({
    queryKey: ["hero-movies"],
    queryFn: fetchMovies,
  });

  if (isLoading) return <p className="text-white">Loading...</p>;
  if (error) return <p className="text-red-500">Error loading hero movies</p>;

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
  };

  return (
    <div className="hero-section relative text-white mb-8">
      <Slider {...settings}>
        {movies.slice(0, 100).map((movie: HeroMovie) => (
          <div key={movie.id} className="relative h-[400px] md:h-[600px]">
            <img
              src={
                movie.backdrop_path
                  ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
                  : "https://via.placeholder.com/800x400?text=No+Image"
              }
              alt={movie.title}
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute top-1/3 left-10 bg-black bg-opacity-50 p-6 rounded-md max-w-xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-3">
                {movie.title}
              </h2>
              <p className="text-lg md:text-xl">
                {movie.overview ? movie.overview.slice(0, 150) + "..." : ""}
              </p>
            </div>
          </div>
        ))}
      </Slider>

      <style>{`
        .slick-prev, .slick-next {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 20;
          width: 40px;
          height: 40px;
          background: rgba(0,0,0,0.5);
          border-radius: 50%;
          display: flex !important;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .slick-prev {
          left: 10px !important;
        }
        .slick-next {
          right: 10px !important;
        }
        .slick-prev:before, .slick-next:before {
          color: white !important;
          font-size: 20px;
          opacity: 1 !important;
        }
        .slick-dots {
          bottom: 10px;
        }
      `}</style>
    </div>
  );
}

export default HeroSection;
