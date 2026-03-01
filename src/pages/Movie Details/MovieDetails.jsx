import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./MovieDetails.css";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import { useParams } from "react-router";
import Loading from "../../components/Loading/Loading";

export default function MovieDetails() {
  const { id } = useParams();
  const [movieDetails, setMovieDetails] = useState(null);

  async function getMovieDetails() {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=daa370600357602b47eb27db1348f315`,
    );
    const data = await response.json();
    setMovieDetails(data);
  }

  useEffect(() => {
    getMovieDetails();
  }, [id]);

  function formatRuntime(minutes) {
    if (!minutes && minutes !== 0) return "N/A";
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  }

  function formatCurrency(amount) {
    if (amount === 0) return "$0";
    if (!amount) return "N/A";
    return `$${amount.toLocaleString()}`;
  }

  return (
    <>
      <Navbar />
      {movieDetails !== null ? (
        <section className="movie-details-page">
          {/* Backdrop Section */}
          <div className="backdrop-section">
            <img
              src={
                movieDetails.backdrop_path
                  ? `https://image.tmdb.org/t/p/w1280/${movieDetails.backdrop_path}`
                  : ""
              }
              alt={movieDetails.title}
              className="backdrop-image"
            />
            <div className="backdrop-overlay"></div>

            {/* Floating Action Buttons */}
            <div className="floating-actions">
              <button className="btn-action btn-play">
                <i className="bi bi-play-fill"></i>
              </button>
              <button className="btn-action btn-favorite">
                <i className="bi bi-heart"></i>
              </button>
              <button className="btn-action btn-share">
                <i className="bi bi-share"></i>
              </button>
            </div>
          </div>

          {/* Details Container */}
          <div className="details-container">
            <div className="container">
              <div className="row">
                {/* Left Column - Poster & Info */}
                <div className="col-lg-3">
                  <div className="poster-wrapper">
                    <img
                      src={
                        movieDetails.poster_path
                          ? `https://image.tmdb.org/t/p/w500/${movieDetails.poster_path}`
                          : ""
                      }
                      alt={movieDetails.title}
                      className="poster-image"
                    />
                    <div className="rating-overlay">
                      <div className="rating-circle">
                        <span className="rating-value">
                          {movieDetails.vote_average}
                        </span>
                        <span className="rating-max">10</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Info */}
                  <div className="quick-info">
                    <div className="info-item">
                      <span className="label">Status</span>
                      <span className="value">{movieDetails.status}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Release Date</span>
                      <span className="value">
                        {movieDetails.release_date
                          ? new Date(movieDetails.release_date).getFullYear()
                          : "-"}
                      </span>
                    </div>
                    <div className="info-item">
                      <span className="label">Language</span>
                      <span className="value">
                        {movieDetails.spoken_languages &&
                        movieDetails.spoken_languages.length > 0
                          ? movieDetails.spoken_languages[0].name
                          : "-"}
                      </span>
                    </div>
                    <div className="info-item">
                      <span className="label">Runtime</span>
                      <span className="value">
                        {formatRuntime(movieDetails.runtime)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column - Main Details */}
                <div className="col-lg-9">
                  {/* Title & Tagline */}
                  <div className="title-section">
                    <h1 className="movie-title">{movieDetails.title}</h1>
                    <p className="movie-tagline">
                      <i className="bi bi-quote"></i> {movieDetails.tagline}
                    </p>
                  </div>

                  {/* Meta Information */}
                  <div className="meta-section">
                    <div className="meta-item">
                      <span className="meta-label">
                        <i className="bi bi-calendar-event"></i> Year
                      </span>
                      <span className="meta-value">
                        {new Date(movieDetails.release_date).getFullYear()}
                      </span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">
                        <i className="bi bi-clock"></i> Duration
                      </span>
                      <span className="meta-value">
                        {formatRuntime(movieDetails.runtime)}
                      </span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">
                        <i className="bi bi-star-fill"></i> Rating
                      </span>
                      <span className="meta-value">
                        {movieDetails.vote_average}/10
                      </span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">
                        <i className="bi bi-people-fill"></i> Votes
                      </span>
                      <span className="meta-value">
                        {movieDetails.vote_count}
                      </span>
                    </div>
                  </div>

                  {/* Genres */}
                  <div className="genres-section">
                    {movieDetails.genres.map((genre) => (
                      <span className="genre-tag" key={genre.id || genre.name}>
                        {genre.name}
                      </span>
                    ))}
                  </div>

                  {/* Overview */}
                  <div className="overview-section">
                    <h3 className="section-title">Overview</h3>
                    <p className="overview-text">{movieDetails.overview}</p>
                  </div>

                  {/* Statistics */}
                  <div className="stats-grid">
                    <div className="stat-card">
                      <div className="stat-icon budget">
                        <i className="bi bi-currency-dollar"></i>
                      </div>
                      <span className="stat-label">Budget</span>
                      <span className="stat-value">
                        {formatCurrency(movieDetails.budget)}
                      </span>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon revenue">
                        <i className="bi bi-graph-up"></i>
                      </div>
                      <span className="stat-label">Revenue</span>
                      <span className="stat-value">
                        {formatCurrency(movieDetails.revenue)}
                      </span>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon popularity">
                        <i className="bi bi-fire"></i>
                      </div>
                      <span className="stat-label">Popularity</span>
                      <span className="stat-value">
                        {movieDetails.popularity ?? "-"}
                      </span>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon votes">
                        <i className="bi bi-hand-thumbs-up-fill"></i>
                      </div>
                      <span className="stat-label">Votes</span>
                      <span className="stat-value">
                        {movieDetails.vote_count ?? "-"}
                      </span>
                    </div>
                  </div>

                  {/* Production Companies */}
                  <div className="production-section">
                    <h3 className="section-title">Production Companies</h3>
                    <div className="companies-grid">
                      {movieDetails.production_companies &&
                      movieDetails.production_companies.length > 0 ? (
                        movieDetails.production_companies.map((c) => (
                          <div className="company-card" key={c.id || c.name}>
                            <div className="company-logo">
                              {c.logo_path ? (
                                <img
                                  src={`https://image.tmdb.org/t/p/w92/${c.logo_path}`}
                                  alt={c.name}
                                />
                              ) : (
                                <i className="bi bi-building"></i>
                              )}
                            </div>
                            <span className="company-name">{c.name}</span>
                            <span className="company-country">
                              {c.origin_country || "-"}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div>No production company data.</div>
                      )}
                    </div>
                  </div>

                  {/* Collection Info */}
                  <div className="collection-section">
                    <h3 className="section-title">Part of Collection</h3>
                    {movieDetails.belongs_to_collection ? (
                      <div className="collection-card">
                        <img
                          src={
                            movieDetails.belongs_to_collection.poster_path
                              ? `https://image.tmdb.org/t/p/w200/${movieDetails.belongs_to_collection.poster_path}`
                              : ""
                          }
                          alt={movieDetails.belongs_to_collection.name}
                          className="collection-poster"
                        />
                        <div className="collection-content">
                          <h5>{movieDetails.belongs_to_collection.name}</h5>
                          <p>{movieDetails.overview || ""}</p>
                          <button className="btn-collection">
                            <i className="bi bi-collection"></i> View Collection
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="collection-card">
                        Not part of a collection
                      </div>
                    )}
                  </div>

                  {/* External Links */}
                  <div className="external-links-section">
                    <h3 className="section-title">External Links</h3>
                    <div className="links-grid">
                      {movieDetails.homepage ? (
                        <a
                          href={movieDetails.homepage}
                          className="external-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="bi bi-globe"></i>
                          <span>Official Website</span>
                        </a>
                      ) : null}
                      {movieDetails.imdb_id ? (
                        <a
                          href={`https://www.imdb.com/title/${movieDetails.imdb_id}`}
                          className="external-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="bi bi-file-person"></i>
                          <span>IMDb Page</span>
                        </a>
                      ) : null}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="action-buttons">
                    <button className="btn-primary-action">
                      <i className="bi bi-play-circle-fill"></i> Watch Now
                    </button>
                    <button className="btn-secondary-action">
                      <i className="bi bi-bookmark-plus"></i> Add to Watchlist
                    </button>
                    <button className="btn-secondary-action">
                      <i className="bi bi-share"></i> Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <Loading />
      )}
      <Footer />
    </>
  );
}
