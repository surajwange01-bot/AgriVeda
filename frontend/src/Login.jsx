
import { useState } from 'react'
import './Login.css'

function Login({ onBack, onLogin }) {
  const [isSignup, setIsSignup] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    mobile: '',
    password: ''
  })

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    setMessage('')
    setError(false)
    setLoading(true)

    try {
      const endpoint = isSignup ? 'register' : 'login'

      const response = await fetch(
        `http://localhost:5000/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(
            isSignup
              ? formData
              : {
                  email: formData.email,
                  password: formData.password
                }
          )
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong')
      }

      if (isSignup) {
        setMessage('Account created successfully! Please login.')
        setIsSignup(false)

        setFormData({
          full_name: '',
          email: formData.email,
          mobile: '',
          password: ''
        })
      } else {
        // Store JWT token for this browser session
        sessionStorage.setItem('token', data.token)

        // Send logged-in user details to App.jsx
        onLogin(data.user)
      }

    } catch (err) {
      setError(true)
      setMessage(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">

      <div className="auth-left">
        <button className="back-home" onClick={onBack}>
          ← Back to Home
        </button>

        <div className="auth-brand">
          <h2>🌱 AgriVeda</h2>
          <span>Smart Agriculture Platform</span>
        </div>

        <div className="auth-message">
          <h1>Grow Smarter.<br /><span>Farm Better.</span></h1>
          <p>
            Your farm deserves smarter decisions.
            Join AgriVeda and explore the future of agriculture.
          </p>
        </div>

        <p className="auth-left-footer">
          © 2026 AgriVeda
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-card">

          <div className="auth-heading">
            <span>WELCOME TO AGRIVEDA</span>

            <h2>
              {isSignup ? 'Create Account' : 'Welcome Back!'}
            </h2>

            <p>
              {isSignup
                ? 'Create your account to get started.'
                : 'Login to access your farming dashboard.'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {isSignup && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  placeholder="Enter your full name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {isSignup && (
              <div className="form-group">
                <label>Mobile Number</label>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Enter mobile number"
                  pattern="[0-9]{10}"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                minLength="8"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {message && (
              <p
                style={{
                  color: error ? '#d93025' : '#176b43',
                  fontSize: '14px',
                  marginBottom: '15px'
                }}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : isSignup
                  ? 'Create Account →'
                  : 'Login →'}
            </button>

          </form>

          <div className="auth-switch">
            {isSignup
              ? 'Already have an account?'
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsSignup(!isSignup)
                setMessage('')
                setError(false)
              }}
            >
              {isSignup ? 'Login' : 'Sign Up'}
            </button>
          </div>

          <p className="auth-note">
            By continuing, you agree to AgriVeda's Terms & Privacy Policy.
          </p>

        </div>
      </div>

    </div>
  )
}

export default Login
