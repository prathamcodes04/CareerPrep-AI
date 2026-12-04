import { useState } from 'react'
import '../auth.form.scss'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Login = () => {
  const { loading, handleLogin } = useAuth()
  const navigate = useNavigate()

  // two-way binding
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError("")
    try {
      await handleLogin({ email, password })
      navigate("/home")
    } catch (error) {
      setError(error.response?.data?.message || "Login failed. Please check your credentials and try again.")
    }
  }

  if (loading) {
    return (
      <main className="auth-loading">
        <h1>Loading...</h1>
      </main>
    )
  }

  return (
    <main className="auth-page">
      <section className="auth-form-card">
        <h1>Welcome back</h1>
        <p className="auth-form-description">Log in to continue to your interview plan.</p>
        {error && <p className="auth-form-error" role="alert">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-group">
            <label htmlFor="email">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              id="email"
              name="email"
              placeholder="Enter email address"
              autoComplete="email"
              required
            />
          </div>
          <div className="auth-form-group">
            <label htmlFor="password">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              id="password"
              name="password"
              placeholder="Enter password"
              autoComplete="current-password"
              required
            />
          </div>

          <button className="auth-form-submit" type="submit">
            Log in
          </button>
        </form>

        <p className="auth-form-footer">
          Don&apos;t have an account? <Link to="/register">Register</Link>
        </p>
      </section>
    </main>
  )
}

export default Login