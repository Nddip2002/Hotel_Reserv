import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css"; // UI from NEW version

function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [telephone, setTelephone] = useState("");
  const [birthday, setBirthday] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = {
      firstName,
      lastName,
      username,
      password,
      email,
      address,
      telephone,
      birthday,
    };

    setLoading(true);

    axios
      .post("http://localhost:8080/api/users/register", userData) // API from OLD version
      .then((response) => {
        console.log("User registered:", response.data);
        alert("User registered successfully!");
        navigate("/login");
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Something went wrong!");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="register-wrapper">
      {/* Background animation */}
      <div className="register-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      {/* Register Card */}
      <div className="register-container">
        <div className="register-card">
          <div className="register-header">
            <h2 className="register-title">Create an Account</h2>
            <p className="register-subtitle">
              Register to access the reservation system
            </p>
          </div>

          <form className="register-form" onSubmit={handleSubmit}>
            {/* First + Last Name */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter first name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                  <span className="input-icon">👤</span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Last Name</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                  <span className="input-icon">👤</span>
                </div>
              </div>
            </div>

            {/* Username */}
            <div className="form-group">
              <label className="form-label">Username</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
                <span className="input-icon">@</span>
              </div>
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label">Email</label>
              <div className="input-wrapper">
                <input
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <span className="input-icon">📧</span>
              </div>
            </div>

            {/* Telephone + Birthday */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Telephone</label>
                <div className="input-wrapper">
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="Enter phone number"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    required
                  />
                  <span className="input-icon">📞</span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Birthday</label>
                <div className="input-wrapper">
                  <input
                    type="date"
                    className="form-input"
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                    required
                  />
                  <span className="input-icon">🎂</span>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="form-group">
              <label className="form-label">Address</label>
              <div className="input-wrapper">
                <textarea
                  className="form-textarea"
                  rows="3"
                  placeholder="Enter your address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                ></textarea>
                <span className="input-icon textarea-icon">🏠</span>
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-input"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                {/* Toggle button */}
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>

                <span className="input-icon">🔒</span>
              </div>
            </div>

            {/* Submit button */}
            <button type="submit" className="register-button" disabled={loading}>
              {loading ? <span className="spinner"></span> : "Register"}
            </button>

            {/* Login Link */}
            <p className="login-link">
              Already have an account?{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/login");
                }}
              >
                Login
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
