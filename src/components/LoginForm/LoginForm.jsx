import { Link, useNavigate } from "react-router";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./LoginForm.css";
import { useState } from "react";
import { toast } from "react-toastify";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault(); // ^ prevent reload
    const values = { email, password };
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/auth/signin`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      }
    );
    const data = await response.json();
    if (data.message === "success") {
      toast.success("You logged in successfully");
      setTimeout(() => {
        navigate("/");
      }, 3000);
    } else {
      toast.error("Something is wrong");
    }
  }

  return (
    <div className="login-page">
      <div className="container-fluid login-container">
        <div className="row align-items-center justify-content-center min-vh-100">
          {/* Right Side - Form */}
          <div className="col-lg-6 col-md-8 col-sm-10">
            <div className="login-form-wrapper">
              <div className="form-header">
                <h2>Sign In</h2>
                <p>Access your MovieFlix account</p>
              </div>

              <form className="login-form" onSubmit={handleSubmit}>
                {/* Email */}
                <div className="form-group mb-3">
                  <label htmlFor="email" className="form-label">
                    <i className="bi bi-envelope-fill"></i> Email Address
                  </label>
                  <div className="input-wrapper">
                    <input
                      type="email"
                      className="form-control input-field"
                      id="email"
                      placeholder="Enter your email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                      }}
                    />
                    <span className="input-icon">
                      <i className="bi bi-check-lg"></i>
                    </span>
                  </div>
                </div>

                {/* Password */}
                <div className="form-group mb-2">
                  <label htmlFor="password" className="form-label">
                    <i className="bi bi-lock-fill"></i> Password
                  </label>
                  <div className="input-wrapper">
                    <input
                      type="password"
                      className="form-control input-field"
                      id="password"
                      placeholder="Enter your password"
                      required
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                      }}
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      aria-label="Toggle password visibility"
                    >
                      <i className="bi bi-eye-fill"></i>
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="form-options mb-4">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="rememberMe"
                    />
                    <label className="form-check-label" htmlFor="rememberMe">
                      Remember me
                    </label>
                  </div>
                  <a href="#" className="forgot-password">
                    <i className="bi bi-question-circle"></i> Forgot Password?
                  </a>
                </div>

                {/* Sign In Button */}
                <button type="submit" className="btn-signin-submit">
                  <i className="bi bi-box-arrow-in-right"></i> Sign In
                </button>

                {/* Sign Up Link */}
                <p className="form-footer">
                  Don't have an account?{" "}
                  <Link to="/signup">Create one here</Link>
                </p>

                {/* Divider */}
                <div className="divider">
                  <span>or continue with</span>
                </div>

                {/* Social Sign In */}
                <div className="social-signin">
                  <button
                    type="button"
                    className="btn-social btn-google"
                    aria-label="Sign in with Google"
                  >
                    <i className="bi bi-google"></i>
                  </button>
                  <button
                    type="button"
                    className="btn-social btn-facebook"
                    aria-label="Sign in with Facebook"
                  >
                    <i className="bi bi-facebook"></i>
                  </button>
                  <button
                    type="button"
                    className="btn-social btn-github"
                    aria-label="Sign in with GitHub"
                  >
                    <i className="bi bi-github"></i>
                  </button>
                </div>
              </form>

              {/* Security Notice */}
              <div className="security-notice">
                <i className="bi bi-shield-check"></i>
                <p>We protect your login with 256-bit encryption</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
