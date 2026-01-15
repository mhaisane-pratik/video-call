import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showParticles, setShowParticles] = useState(false);

  const login = (e: React.FormEvent) => {
    e.preventDefault();

    // SESSION BASED LOGIN
    sessionStorage.setItem("isLoggedIn", "true");

    // Add success animation before navigation
    setShowParticles(true);
    
    setTimeout(() => {
      navigate("/dashboard", { replace: true });
    }, 800);
  };

  useEffect(() => {
    // Add floating animation elements
    const createFloatingShape = () => {
      const shapes = document.createElement('div');
      shapes.className = 'floating-shapes';
      shapes.innerHTML = `
        <div class="shape shape1"></div>
        <div class="shape shape2"></div>
        <div class="shape shape3"></div>
        <div class="shape shape4"></div>
        <div class="shape shape5"></div>
      `;
      document.querySelector('.login-container')?.appendChild(shapes);
    };

    createFloatingShape();
    return () => {
      document.querySelector('.floating-shapes')?.remove();
    };
  }, []);

  return (
    <div className="login-container">
      {/* Animated Background Elements */}
      <div className="bg-animation">
        <div className="gradient-circle circle1"></div>
        <div className="gradient-circle circle2"></div>
        <div className="gradient-circle circle3"></div>
      </div>

      {/* Success Particles */}
      {showParticles && (
        <div className="success-particles">
          {[...Array(50)].map((_, i) => (
            <div key={i} className="particle" style={{
              animationDelay: `${Math.random() * 0.5}s`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}></div>
          ))}
        </div>
      )}

      {/* Main Login Card */}
      <form className="login-card" onSubmit={login}>
        <div className="card-header">
          <div className="logo-container">
            <div className="logo-avatar">Z</div>
            <div className="logo-text">
              <h1>Zat Room</h1>
              <p>Enterprise Dashboard</p>
            </div>
          </div>
          <h2>Welcome Back</h2>
          <p className="subtitle">Sign in to continue to your workspace</p>
        </div>

        <div className="input-group">
          <div className="input-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
          <input 
            placeholder="Username" 
            required 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="glow-input"
          />
        </div>

        <div className="input-group">
          <div className="input-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <input 
            type="password" 
            placeholder="Password" 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="glow-input"
          />
        </div>

        <div className="remember-forgot">
          <label className="checkbox-container">
            <input type="checkbox" />
            <span className="checkmark"></span>
            Remember me
          </label>
          <a href="#" className="forgot-password">Forgot password?</a>
        </div>

        <button type="submit" className="login-button">
          <span>Login</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </button>

        <div className="divider">
          <span>or continue with</span>
        </div>

        <div className="social-login">
          <button type="button" className="social-btn google">
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </button>
          <button type="button" className="social-btn microsoft">
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#f25022" d="M1 1h10v10H1z"/>
              <path fill="#00a4ef" d="M13 1h10v10H13z"/>
              <path fill="#7fba00" d="M1 13h10v10H1z"/>
              <path fill="#ffb900" d="M13 13h10v10H13z"/>
            </svg>
            Microsoft
          </button>
        </div>

        <p className="signup-link">
          Don't have an account? <a href="#">Sign up</a>
        </p>
      </form>

      {/* Footer */}
      <div className="login-footer">
        <p>© 2024 Zat Room Enterprise. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Support</a>
        </div>
      </div>
    </div>
  );
}