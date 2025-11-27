import React, { useState } from "react";
import "./Login.css"; // Import Styling

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login clicked! Please add real authentication here.");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">CrowdConnect</h2>
        <p className="login-subtitle">Welcome back! Please sign in</p>

        <form onSubmit={handleSubmit} className="login-form">
          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">Login</button>
        </form>

        <div className="login-footer">
          <a href="/forgot-password">Forgot Password?</a>
          <p>
            New here? <a href="/signup">Create Account</a>
          </p>
        </div>
      </div>
    </div>
  );
}
