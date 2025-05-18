import { useLocation, useNavigate } from "react-router";

function MovieDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const movie = location.state?.movie;
  console.log(movie);

  if (!movie) {
    return <p className="text-black">No movie details available.</p>;
  } else {
    return (
      <div className="text-white flex flex-col items-center p-6">
        <h2 className="text-3xl font-bold">{movie.title}</h2>

        <img
          className="w-[400px] h-[500px] my-4 rounded-lg shadow-lg"
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "https://via.placeholder.com/400x500?text=No+Image"
          }
          alt={movie.title}
        />

        <p className="text-lg text-white max-w-2xl text-center">
          {movie.overview || "No overview available."}
        </p>

        <p className="text-yellow-400 mt-2">
          Release Date: {movie.release_date}
        </p>
        <button
          onClick={() => navigate("/")}
          className="mb-4 px-4 py-2 bg-red-500 text-white rounded-md"
        >
          Back
        </button>
      </div>
    );
  }
}

export default MovieDetails;
