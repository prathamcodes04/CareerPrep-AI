import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import '../auth.form.scss'
import { useAuth } from '../hooks/useAuth'

const Register = () => {
  const { loading, handleRegister } = useAuth()
  const navigate = useNavigate()

  // two-way binding
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (event) => {
    event.preventDefault()
    await handleRegister({ username, email, password })
    navigate("/home")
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
        <h1>Create an account</h1>
        <p className="auth-form-description">Sign up to build your interview plan.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-group">
            <label htmlFor="register-username">Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              id="register-username"
              name="username"
              placeholder="Choose a username"
              autoComplete="username"
              required
            />
          </div>
          <div className="auth-form-group">
            <label htmlFor="register-email">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              id="register-email"
              name="email"
              placeholder="Enter email address"
              autoComplete="email"
              required
            />
          </div>
          <div className="auth-form-group">
            <label htmlFor="register-password">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              id="register-password"
              name="password"
              placeholder="Create a password"
              autoComplete="new-password"
              required
            />
          </div>

          <button className="auth-form-submit" type="submit">
            Create account
          </button>
        </form>

        <p className="auth-form-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </section>
    </main>
  )
}

export default Register