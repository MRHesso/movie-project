import { useLocation, useNavigate } from "react-router-dom";

function MovieDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const movie = location.state?.movie;

  if (!movie) {
    return (
      <p className="text-white text-center mt-10">
        No movie details available.
      </p>
    );
  }

  return (
    <div className="container relative min-h-screen flex items-center justify-center px-6 py-12 bg-black bg-opacity-80 backdrop-blur-sm">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#1f1c1c] bg-opacity-90 rounded-lg shadow-2xl p-6">
        {/* Poster Image */}
        <img
          className="w-full h-auto rounded-lg shadow-md object-cover"
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "https://via.placeholder.com/400x500?text=No+Image"
          }
          alt={movie.title}
        />

        {/* Movie Info */}
        <div className="flex flex-col justify-center text-white">
          <h2 className="text-4xl font-bold mb-4">{movie.title}</h2>
          <p className="text-sm text-gray-300 mb-4">
            {movie.overview || "No overview available."}
          </p>
          <p className="text-yellow-400 mb-6">
            Release Date: {movie.release_date}
          </p>

          <div className="flex space-x-4">
            <button
              onClick={() => navigate("/")}
              className="px-6 py-2 bg-gray-700 hover:bg-gray-600 transition rounded-full"
            >
              Back
            </button>
            <button className="px-6 py-2 bg-red-600 hover:bg-red-700 transition rounded-full">
              Watch Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
