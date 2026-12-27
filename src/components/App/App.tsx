import { useRef, useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import { fetchMovies } from "../../services/movieService";
import { type Movie } from "../../types/movie";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import css from "./App.module.css";

const App = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const lastRequest = useRef(0);

  const loadPage = async (newQuery: string, newPage: number) => {
    const request = ++lastRequest.current;
    setLoading(true);
    setError(false);

    try {
      const data = await fetchMovies(newQuery, newPage);
      // A newer search has started, so this answer is out of date.
      if (request !== lastRequest.current) return;

      if (data.results.length === 0) {
        toast.error("No movies found for your request.");
      }

      setMovies((prev) => {
        if (newPage === 1) return data.results;
        const shownIds = new Set(prev.map((movie) => movie.id));
        return [
          ...prev,
          ...data.results.filter((movie) => !shownIds.has(movie.id)),
        ];
      });
      setPage(newPage);
      setTotalPages(data.total_pages);
    } catch {
      if (request === lastRequest.current) setError(true);
    } finally {
      if (request === lastRequest.current) setLoading(false);
    }
  };

  const handleSearch = (newQuery: string) => {
    setQuery(newQuery);
    setMovies([]);
    setTotalPages(0);
    loadPage(newQuery, 1);
  };

  const isEmpty = query !== "" && movies.length === 0 && !loading && !error;
  const hasMore = movies.length > 0 && page < totalPages;

  return (
    <>
      <Toaster position="bottom-center" />
      <SearchBar onSubmit={handleSearch} />

      <main className={css.main}>
        {!query && (
          <div className={css.intro}>
            <h1>Find a movie for tonight</h1>
            <p>Type a title to see posters, ratings and descriptions.</p>
          </div>
        )}

        {movies.length > 0 && (
          <>
            <h1 className={css.results}>Results for “{query}”</h1>
            <MovieGrid movies={movies} onSelect={setSelectedMovie} />
          </>
        )}

        {isEmpty && (
          <div className={css.intro}>
            <h1>Nothing found for “{query}”</h1>
            <p>Check the spelling or try another title.</p>
          </div>
        )}

        {loading && <Loader />}
        {error && <ErrorMessage />}

        {hasMore && !loading && (
          <button
            type="button"
            className={css.loadMore}
            onClick={() => loadPage(query, page + 1)}
          >
            {error ? "Try again" : "Load more"}
          </button>
        )}
      </main>

      <footer className={css.footer}>
        <p>
          This product uses the TMDB API but is not endorsed or certified by{" "}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            TMDB
          </a>
          .
        </p>
        <p>
          Developer:{" "}
          <a
            href="https://github.com/Oleksandr-Priadka"
            target="_blank"
            rel="noopener noreferrer"
          >
            Oleksandr Priadka
          </a>
        </p>
      </footer>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  );
};

export default App;
