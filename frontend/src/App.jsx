
import { useState } from 'react'
import Login from './Login'
import Dashboard from './Dashboard'
import './App.css'

function App() {
  const [showLogin, setShowLogin] = useState(false)
  const [user, setUser] = useState(null)

  // Handle successful login
  function handleLogin(userData) {
    setUser(userData)
    setShowLogin(false)
  }

  // Handle logout
  function handleLogout() {
    sessionStorage.removeItem('token')
    setUser(null)
    setShowLogin(false)
  }

  // Show Dashboard after login
  if (user) {
    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
      />
    )
  }

  // Show Login / Signup page
  if (showLogin) {
    return (
      <Login
        onBack={() => setShowLogin(false)}
        onLogin={handleLogin}
      />
    )
  }

  return (
    <div className="app">

      <nav className="navbar">
        <h2 className="logo">🌱 AgriVeda</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#crops">Crops</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <button
          className="login-btn"
          onClick={() => setShowLogin(true)}
        >
          Login
        </button>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tag">🌿 Smart Agriculture Platform</span>

            <h1>
              Grow Smarter.
              <br />
              <span>Farm Better.</span>
            </h1>

            <p>
              Empowering farmers with AI-powered crop analysis,
              smart farming recommendations and agricultural
              technology — all in one platform.
            </p>

            <div className="hero-buttons">
              <a href="#features" className="primary-btn">
                Explore AgriVeda →
              </a>
              <a href="#crops" className="secondary-btn">
                Discover Crops
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="/images/farmer.png"
              alt="AgriVeda Indian Farmer"
              className="farmer-image"
            />
          </div>
        </section>

        <section className="crops" id="crops">
          <div className="section-heading">
            <span>EXPLORE AGRICULTURE</span>
            <h2>Discover Popular Crops</h2>
            <p>
              Explore important crops that grow India's agricultural future.
            </p>
          </div>

          <div className="crop-grid">
            <div className="crop-card wheat">
              <div className="crop-icon">🌾</div>
              <h3>Wheat</h3>
              <p>An essential food crop cultivated across India.</p>
            </div>

            <div className="crop-card rice">
              <div className="crop-icon">🌱</div>
              <h3>Rice</h3>
              <p>One of India's most important staple food crops.</p>
            </div>

            <div className="crop-card soybean">
              <div className="crop-icon">🫘</div>
              <h3>Soybean</h3>
              <p>An important oilseed and protein-rich crop.</p>
            </div>

            <div className="crop-card cotton">
              <div className="crop-icon">🌿</div>
              <h3>Cotton</h3>
              <p>A valuable crop supporting the textile industry.</p>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span>WHAT WE OFFER</span>
            <h2>Everything Your Farm Needs</h2>
            <p>One ecosystem. Smarter decisions. Better farming.</p>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Crop Doctor</h3>
              <p>Upload crop photos and get AI-assisted disease insights.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🌦️</div>
              <h3>Weather Updates</h3>
              <p>Understand weather conditions and plan farm activities.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🛒</div>
              <h3>Agri Marketplace</h3>
              <p>Explore seeds, fertilizers and farming equipment.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Market Insights</h3>
              <p>Track mandi prices and make informed selling decisions.</p>
            </div>
          </div>
        </section>
      </main>

      <footer id="about">
        <h2>🌱 AgriVeda</h2>
        <p>Building a smarter future for Indian agriculture.</p>
        <small>© 2026 AgriVeda. Project Prototype.</small>
      </footer>

    </div>
  )
}

export default App
