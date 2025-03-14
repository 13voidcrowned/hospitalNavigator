"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="login-container">
      <Link to="/" className="back-button">
        <ArrowLeft size={20} />
        <span>Back to Home</span>
      </Link>

      <div className="login-section">
        <div className="login-card">
          <div className="login-header">
            <h6 className="login-toggle">
              <span
                className={isLogin ? "active" : ""}
                onClick={() => setIsLogin(true)}
              >
                Log In
              </span>
              <span
                className={!isLogin ? "active" : ""}
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </span>
            </h6>
            <div
              className="toggle-slider"
              style={{ transform: isLogin ? "translateX(0)" : "translateX(100%)" }}
            ></div>
          </div>

          <div className="login-card-wrapper">
            <div className={`login-card-side ${isLogin ? "show" : "hide"}`}>
              <div className="login-form">
                <h4>Log In</h4>
                <div className="form-group">
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Your Email"
                    id="login-email"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Your Password"
                    id="login-password"
                  />
                </div>
                <button className="login-submit-btn">Submit</button>
                <p className="forgot-password">
                  <a href="#">Forgot your password?</a>
                </p>
              </div>
            </div>

            <div className={`login-card-side ${!isLogin ? "show" : "hide"}`}>
              <div className="login-form">
                <h4>Sign Up</h4>
                <div className="form-group">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Your Full Name"
                    id="signup-name"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Your Email"
                    id="signup-email"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Your Password"
                    id="signup-password"
                  />
                </div>
                <button className="login-submit-btn">Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}