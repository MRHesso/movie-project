import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Route, Routes } from "react-router";
import Api from "./components/Api";
import Navbar from "./components/Navbar";
import MovieDetails from "./components/MovieDetails";
import SignIn from "./components/SignIn";
import FavoriteList from "./components/FavoriteList";
import ThemeProvider from "./components/ThemeProvider";

const queryClient = new QueryClient();

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [genreId, setGenreId] = useState(null);

  return (
    <QueryClientProvider client={queryClient}>
      {/* لف كل شيء داخل ThemeProvider */}
      <ThemeProvider>
        <Navbar setSearchTerm={setSearchTerm} setGenreId={setGenreId} />

        <Routes>
          <Route
            path="/"
            element={<Api searchTerm={searchTerm} genreId={genreId} />}
          />
          <Route path="/favorite" element={<FavoriteList />} />

          <Route
            path="/action"
            element={<Api searchTerm={searchTerm} genreId={genreId} />}
          />
          <Route
            path="/romantic"
            element={<Api searchTerm={searchTerm} genreId={genreId} />}
          />
          <Route
            path="/comedia"
            element={<Api searchTerm={searchTerm} genreId={genreId} />}
          />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/signin" element={<SignIn />} />
        </Routes>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
