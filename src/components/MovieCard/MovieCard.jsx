import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./MovieCard.css";
import { Link } from "react-router";

export default function MovieCard({ movieDetails }) {
  const {
    title,
    id,
    overview,
    poster_path,
    media_type,
    release_date,
    vote_average,
    original_language,
    vote_count,
    popularity,
  } = movieDetails;
  return (
    <div className="col-md-6 col-lg-4 col-xl-3">
      <div className="movie-card">
        {/* Poster Container */}
        <div className="movie-poster-container">
          <img
            src={`https://image.tmdb.org/t/p/w500${poster_path}`}
            alt={title}
            className="movie-poster"
          />

          {/* Overlay */}
          <div className="movie-overlay">
            <div className="overlay-content">
              <button className="btn-watch">
                <i className="bi bi-play-fill"></i> Watch Now
              </button>
              <button className="btn-favorite">
                <i className="bi bi-heart"></i>
              </button>
            </div>
          </div>

          {/* Rating Badge */}
          <div className="rating-badge">
            <span className="rating-value">{vote_average.toFixed(1)}</span>
            <span className="rating-max">/10</span>
          </div>

          {/* Media Badge */}
          <div className="media-badge">
            <i className="bi bi-film"></i> {media_type}
          </div>
        </div>

        {/* Card Content */}
        <div className="movie-content">
          {/* Title */}
          <h3 className="movie-title fs-4">{title}</h3>

          {/* Release Year and Language */}
          <div className="movie-meta">
            <span className="release-year">
              <i className="bi bi-calendar-event"></i>{" "}
              {new Date(release_date).getFullYear()}
            </span>
            <span className="language">
              <i className="bi bi-globe"></i>{" "}
              {original_language.toUpperCase()}
            </span>
          </div>

          {/* Star Rating */}
          <div className="star-rating">
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star"></i>
            <span className="vote-count">({vote_average})</span>
          </div>

          {/* Overview */}
          <p className="movie-overview">{overview}</p>

          {/* Popularity and Stats */}
          <div className="movie-stats">
            <div className="stat-item">
              <i className="bi bi-fire"></i>
              <span>{popularity}</span>
            </div>
            <div className="stat-item">
              <i className="bi bi-people-fill"></i>
              <span>{vote_count}</span>
            </div>
            <div className="stat-item">
              <i className="bi bi-eye-fill"></i>
              <span>Trending</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="card-actions">
            <button className="btn-primary">
              <i className="bi bi-play-circle"></i> Play
            </button>
            <Link to={`/movie/${id}`} className="btn btn-secondary">
              <i className="bi bi-info-circle"></i> Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
