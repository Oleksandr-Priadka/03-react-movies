import { type Movie } from "../../types/movie";
import css from "./MovieGrid.module.css";

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

const MovieGrid = ({ movies, onSelect }: MovieGridProps) => {
  return (
    <ul className={css.grid}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <button
            type="button"
            className={css.card}
            onClick={() => onSelect(movie)}
          >
            {movie.poster_path ? (
              <img
                className={css.image}
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt=""
                loading="lazy"
              />
            ) : (
              <span className={css.noImage}>No poster</span>
            )}
            <span className={css.title}>{movie.title}</span>
            <span className={css.meta}>
              {movie.release_date?.slice(0, 4) || "Unknown year"}
              {movie.vote_average > 0 && ` · ★ ${movie.vote_average.toFixed(1)}`}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
};

export default MovieGrid;
