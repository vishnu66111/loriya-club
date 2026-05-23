import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { loading, session, isAdmin } = useAuth()

  if (loading) {
    return (
      <div className="loading-screen">
        <p>Loading…</p>
      </div>
    )
  }

  if (!session) return <Navigate to="/login" replace />

  if (!isAdmin) {
    return (
      <div className="access-denied">
        <h1>Access denied</h1>
        <p>
          This account is not an admin. Ask the store owner to set your profile role to
          admin in Supabase.
        </p>
      </div>
    )
  }

  return <>{children}</>
}
