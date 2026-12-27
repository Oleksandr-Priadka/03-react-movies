import css from "./Loader.module.css";

const Loader = () => (
  <p className={css.text} role="status">
    Loading movies, please wait...
  </p>
);

export default Loader;
