
import { useState } from "react";
import "./App.css";

function ShieldLogo() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="brand-symbol"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M24 3L41 10V21C41 32 34 40 24 45C14 40 7 32 7 21V10L24 3Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M15 25L21 19L26 24L34 15"
        stroke="#60A5FA"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="15" r="2.5" fill="#60A5FA" />
      <path
        d="M16 32H32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".6"
      />
    </svg>
  );
}

function Login({ onLogin }) {
  const [theme, setTheme] = useState("light");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter your email and password.");
      return;
    }

    // Demo login: connect real authentication later.
    onLogin();
  }

  return (
    <main className={`login-page ${theme}`}>
      <section className="login-left">
        <header className="brand">
          <div className="brand-icon">
            <ShieldLogo />
          </div>

          <div className="brand-text">
            <h1>CHURN GUARD</h1>
            <p>INTELLIGENCE PLATFORM</p>
          </div>
        </header>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            AI-POWERED CUSTOMER INTELLIGENCE
          </div>

          <h2>
            Understand churn.
            <br />
            <span>Protect growth.</span>
          </h2>

          <p className="hero-description">
            Turn customer data into actionable intelligence.
            Predict churn, understand customer behavior, and
            build stronger relationships with AI-powered insights.
          </p>

          <div className="feature-list">
            <div className="feature-item">
              <div className="feature-icon">↗</div>
              <div>
                <strong>Predict customer churn</strong>
                <p>Identify customers at risk before they leave.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">◎</div>
              <div>
                <strong>Understand the reasons</strong>
                <p>Discover the factors influencing churn.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">✦</div>
              <div>
                <strong>Take smarter action</strong>
                <p>Turn predictions into retention strategies.</p>
              </div>
            </div>
          </div>
        </div>

        <footer className="left-footer">
          © 2026 Churn Guard. Customer intelligence, reimagined.
        </footer>
      </section>

      <section className="login-right">
        <div className="theme-control">
          <span>Appearance</span>

          <button
            type="button"
            className="theme-toggle"
            onClick={() =>
              setTheme(theme === "light" ? "dark" : "light")
            }
          >
            {theme === "light" ? "☾ Dark" : "☀ Light"}
          </button>
        </div>

        <div className="login-card">
          <div className="mobile-brand">
            <div className="brand-icon">
              <ShieldLogo />
            </div>
            <strong>CHURN GUARD</strong>
          </div>

          <div className="login-heading">
            <div className="welcome-label">WELCOME BACK</div>

            <h2>Sign in to your workspace</h2>

            <p>
              Enter your account details to access your dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email address</label>

              <input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                required
              />
            </div>

            <div className="form-group">
              <div className="password-label">
                <label htmlFor="password">Password</label>

                <button
                  type="button"
                  className="forgot-link"
                  onClick={() =>
                    setMessage(
                      "Password recovery will be available soon."
                    )
                  }
                >
                  Forgot password?
                </button>
              </div>

              <div className="password-input">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setMessage("");
                  }}
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <label className="remember-option">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
              />
              <span>Remember me</span>
            </label>

            <button type="submit" className="sign-in-button">
              Sign in to Churn Guard
              <span>→</span>
            </button>

            {message && (
              <div className="form-message" role="status">
                {message}
              </div>
            )}
          </form>

          <div className="login-divider">
            <span></span>
            <p>SECURE WORKSPACE ACCESS</p>
            <span></span>
          </div>

          <div className="security-note">
            <span>◇</span>
            Your workspace and customer data stay protected.
          </div>
        </div>

        <footer className="right-footer">
          Built for smarter customer retention.
        </footer>
      </section>
    </main>
  );
}

export default Login;
