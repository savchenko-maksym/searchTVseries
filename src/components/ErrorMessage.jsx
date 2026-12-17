import './ErrorMessage.css';

function ErrorMessage() {
  return (
    <div className="error-message" role="alert">
      <p className="error-message__title">Could not load shows.</p>
      <p className="error-message__text">
        Please check your connection and try again later.
      </p>
    </div>
  );
}

export default ErrorMessage;
