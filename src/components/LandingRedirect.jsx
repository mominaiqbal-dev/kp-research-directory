import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LandingRedirect() {
  const { user } = useAuth()
  
  if (!user) return <Navigate to="/login" replace />
  
  // Redirect based on role
  if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />
  if (user.role === 'researcher') return <Navigate to="/researcher/dashboard" replace />
  if (user.role === 'viewer') return <Navigate to="/viewer/dashboard" replace />
  
  // Fallback
  return <Navigate to="/login" replace />
}
