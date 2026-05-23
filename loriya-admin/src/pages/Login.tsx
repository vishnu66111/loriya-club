import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { isSupabaseConfigured } from '../lib/supabase'

export default function Login() {
  const { signIn, session, isAdmin, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && session && isAdmin) return <Navigate to="/" replace />

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    const result = await signIn(email.trim(), password)
    if (result.error) setError(result.error)
    setSubmitting(false)
  }

  const notConfigured = !isSupabaseConfigured()

  return (
    <div className="login-page">
      <div className="login-card">
        <span className="admin-brand-eyebrow">Loriya Club</span>
        <h1>Admin Sign In</h1>
        <p>Manage products, orders, and customers.</p>

        {notConfigured && (
          <div className="alert alert-error">
            <strong>Supabase not connected.</strong>
            <br />
            Local: copy <code>.env.example</code> to <code>.env</code> and add your keys.
            <br />
            Vercel: Project → Settings → Environment Variables → add{' '}
            <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>, then{' '}
            <strong>Redeploy</strong> (required for Vite).
          </div>
        )}

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              disabled={notConfigured}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              disabled={notConfigured}
            />
          </label>
          <button type="submit" disabled={submitting || notConfigured}>
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
