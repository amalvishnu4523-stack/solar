import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Blocks access to a route unless the user is logged in
export function ProtectedRoute({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

// Blocks access to login/signup when already logged in
export function GuestRoute({ children }) {
  const { user } = useAuth()
  if (user) return <Navigate to="/" replace />
  return children
}
