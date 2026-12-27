import css from "./ErrorMessage.module.css";

const ErrorMessage = () => (
  <p className={css.text} role="alert">
    There was an error, please try again...
  </p>
);

export default ErrorMessage;
