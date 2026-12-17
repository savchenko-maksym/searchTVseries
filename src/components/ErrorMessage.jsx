import './ErrorMessage.css';

function ErrorMessage({ title = 'Could not load shows.' }) {
  return (
    <div className="error-message" role="alert">
      <p className="error-message__title">{title}</p>
      <p className="error-message__text">
        Please check your connection and try again later.
      </p>
    </div>
  );
}

export default ErrorMessage;
