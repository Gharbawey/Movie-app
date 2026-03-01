import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./SignUpForm.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

export default function SignUpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault(); // ^ prevent reload

    const values = {
      name,
      email,
      password,
      rePassword,
      phone,
    };

    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/auth/signup`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      }
    );

    const data = await response.json();

    if (data.message === "success") {
      toast.success("You have signed up successfully");
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } else {
      toast.error(data.message);
    }
  }

  return (
    <div className="signup-page">
      <div className="container-fluid signup-container">
        <div className="row align-items-center justify-content-center min-vh-100">
          {/* Right Side - Form */}
          <div className="col-lg-6 col-md-8 col-sm-10">
            <div className="signup-form-wrapper">
              <div className="form-header">
                <h2>Create Account</h2>
                <p>Join MovieFlix today</p>
              </div>

              <form className="signup-form" onSubmit={handleSubmit}>
                {/* Full Name */}
                <div className="form-group mb-3">
                  <label htmlFor="fullName" className="form-label">
                    <i className="bi bi-person-fill"></i> Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control input-field"
                    id="fullName"
                    placeholder="Enter your full name"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                    }}
                  />
                  <small className="form-hint">
                    <i className="bi bi-info-circle"></i> Use your real name for
                    verification
                  </small>
                </div>

                {/* Email */}
                <div className="form-group mb-3">
                  <label htmlFor="email" className="form-label">
                    <i className="bi bi-envelope-fill"></i> Email Address
                  </label>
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
                  <small className="form-hint">
                    <i className="bi bi-info-circle"></i> We'll send a
                    verification link to this email
                  </small>
                </div>

                {/* Mobile Number */}
                <div className="form-group mb-3">
                  <label htmlFor="mobile" className="form-label">
                    <i className="bi bi-telephone-fill"></i> Mobile Number
                  </label>
                  <input
                    type="tel"
                    className="form-control input-field"
                    id="mobile"
                    placeholder="+1 (555) 000-0000"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                    }}
                  />
                  <small className="form-hint">
                    <i className="bi bi-info-circle"></i> For account recovery
                    and notifications
                  </small>
                </div>

                {/* Password */}
                <div className="form-group mb-3">
                  <label htmlFor="password" className="form-label">
                    <i className="bi bi-lock-fill"></i> Password
                  </label>
                  <input
                    type="password"
                    className="form-control input-field"
                    id="password"
                    placeholder="Create a strong password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                    }}
                  />
                  <small className="form-hint">
                    <i className="bi bi-info-circle"></i> Minimum 8 characters,
                    include numbers & symbols
                  </small>
                </div>

                {/* Confirm Password */}
                <div className="form-group mb-4">
                  <label htmlFor="confirmPassword" className="form-label">
                    <i className="bi bi-lock-check"></i> Confirm Password
                  </label>
                  <input
                    type="password"
                    className="form-control input-field"
                    id="confirmPassword"
                    placeholder="Confirm your password"
                    required
                    value={rePassword}
                    onChange={(e) => {
                      setRePassword(e.target.value);
                    }}
                  />
                  <small className="form-hint">
                    <i className="bi bi-info-circle"></i> Passwords must match
                  </small>
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn-signup-submit">
                  <i className="bi bi-person-plus-fill"></i> Create Account
                </button>

                {/* Login Link */}
                <p className="form-footer">
                  Already have an account? <a href="#">Login here</a>
                </p>

                {/* Divider */}
                <div className="divider">
                  <span>or sign up with</span>
                </div>

                {/* Social Sign Up */}
                <div className="social-signup">
                  <button type="button" className="btn-social btn-google">
                    <i className="bi bi-google"></i>
                  </button>
                  <button type="button" className="btn-social btn-facebook">
                    <i className="bi bi-facebook"></i>
                  </button>
                  <button type="button" className="btn-social btn-github">
                    <i className="bi bi-github"></i>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
