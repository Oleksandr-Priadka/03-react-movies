import { useEffect, useRef, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { type Movie } from "../../types/movie";
import css from "./MovieModal.module.css";

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

const MovieModal = ({ movie, onClose }: MovieModalProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const openedFrom = document.activeElement;
    closeButtonRef.current?.focus();

    return () => {
      if (openedFrom instanceof HTMLElement) openedFrom.focus();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div
      className={css.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={movie.title}
      onClick={handleBackdropClick}
    >
      <div className={css.modal}>
        <button
          ref={closeButtonRef}
          type="button"
          className={css.closeButton}
          aria-label="Close modal"
          onClick={onClose}
        >
          &times;
        </button>
        {movie.backdrop_path && (
          <img
            src={`https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`}
            alt=""
            className={css.image}
          />
        )}
        <div className={css.content}>
          <h2>{movie.title}</h2>
          <p className={css.meta}>
            {movie.release_date || "Release date unknown"}
            {movie.vote_average > 0 &&
              ` · ★ ${movie.vote_average.toFixed(1)}/10`}
          </p>
          <p>{movie.overview || "No description available."}</p>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default MovieModal;
