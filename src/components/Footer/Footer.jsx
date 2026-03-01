import { Link } from 'react-router';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="custom-footer">
      {/* Main Footer Content */}
      <div className="container footer-content">
        <div className="container">
          <div className="row py-5">
            {/* About Section */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="footer-section">
                <h5 className="footer-title">
                  <i className="bi bi-film"></i> MovieFlix
                </h5>
                <p className="footer-description">
                  Your ultimate destination for movies, TV shows, and entertainment news. Discover, stream, and enjoy the best content.
                </p>
                <div className="social-links mt-3">
                  <a href="#" className="social-link" aria-label="Facebook">
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a href="#" className="social-link" aria-label="Twitter">
                    <i className="bi bi-twitter"></i>
                  </a>
                  <a href="#" className="social-link" aria-label="Instagram">
                    <i className="bi bi-instagram"></i>
                  </a>
                  <a href="#" className="social-link" aria-label="YouTube">
                    <i className="bi bi-youtube"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6 mb-4">
              <div className="footer-section">
                <h5 className="footer-title">Quick Links</h5>
                <ul className="footer-links">
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/movies">Movies</Link>
                  </li>
                  <li>
                    <Link to="/tv">TV Shows</Link>
                  </li>
                  <li>
                    <Link to="/people">Popular People</Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Company */}
            <div className="col-lg-2 col-md-6 mb-4">
              <div className="footer-section">
                <h5 className="footer-title">Company</h5>
                <ul className="footer-links">
                  <li>
                    <a href="#">About Us</a>
                  </li>
                  <li>
                    <a href="#">Careers</a>
                  </li>
                  <li>
                    <a href="#">Blog</a>
                  </li>
                  <li>
                    <a href="#">Contact</a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Support */}
            <div className="col-lg-2 col-md-6 mb-4">
              <div className="footer-section">
                <h5 className="footer-title">Support</h5>
                <ul className="footer-links">
                  <li>
                    <a href="#">Help Center</a>
                  </li>
                  <li>
                    <a href="#">Contact Us</a>
                  </li>
                  <li>
                    <a href="#">FAQs</a>
                  </li>
                  <li>
                    <a href="#">Report Issue</a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Newsletter */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="footer-section">
                <h5 className="footer-title">Newsletter</h5>
                <p className="footer-description">Subscribe to get the latest updates and news.</p>
                <div className="newsletter-form">
                  <input
                    type="email"
                    className="form-control newsletter-input"
                    placeholder="Enter your email"
                  />
                  <button className="btn-subscribe">
                    <i className="bi bi-send"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-3 mb-md-0">
              <p className="footer-text">
                &copy; {currentYear} <span className="brand-name">MovieFlix</span>. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <div className="legal-links">
                <a href="#">Privacy Policy</a>
                <span className="divider">|</span>
                <a href="#">Terms of Service</a>
                <span className="divider">|</span>
                <a href="#">Cookie Settings</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
