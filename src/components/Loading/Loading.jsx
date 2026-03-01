import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Loading.css';

export default function Loading() {
  return (
    <div className="loading-container">
      <div className="loading-wrapper">
        {/* Film Reel Animation */}
        <div className="film-reel">
          <div className="reel-inner">
            <i className="bi bi-film"></i>
          </div>
        </div>

        {/* Loading Text */}
        <h2 className="loading-title">
          <span className="dot dot-1">M</span>
          <span className="dot dot-2">o</span>
          <span className="dot dot-3">v</span>
          <span className="dot dot-4">i</span>
          <span className="dot dot-5">e</span>
          <span className="dot dot-6">F</span>
          <span className="dot dot-7">l</span>
          <span className="dot dot-8">i</span>
          <span className="dot dot-9">x</span>
        </h2>

        {/* Loading Bar */}
        <div className="progress-container">
          <div className="progress-bar-wrapper">
            <div className="progress-bar-fill"></div>
          </div>
        </div>

        {/* Loading Text */}
        <p className="loading-text">Loading your entertainment...</p>

        {/* Animated Dots */}
        <div className="loading-dots">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>

        {/* Additional Info */}
        <div className="loading-info">
          <p>
            <i className="bi bi-hourglass-split"></i> Please wait while we prepare
            your content
          </p>
        </div>
      </div>
    </div>
  );
}
