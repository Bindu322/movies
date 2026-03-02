import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { loginUser } from '../services/authApi'

function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await loginUser(form)
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl
      }
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Sign In"
      subtitle="Enter your email and password"
      footerText="New to Netflix?"
      footerLinkText="Create account"
      footerLinkTo="/register"
    >
      <form className="space-y-4" onSubmit={onSubmit}>
        <input
          className="auth-input"
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={onChange}
          required
        />
        <input
          className="auth-input"
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={onChange}
          required
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button className="auth-button" type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Login'}
        </button>
      </form>

      <div className="mt-5 text-xs text-zinc-400">
        <Link className="hover:underline" to="/register">
          Need an account? Register now.
        </Link>
      </div>
    </AuthLayout>
  )
}

export default LoginPage
