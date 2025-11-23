import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RequireAuth({ roles = [] }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (roles.length && !roles.includes(user.role)) {
    // Not authorized - redirect to their own dashboard
    const dashboardPath = `/${user.role}/dashboard`
    return <Navigate to={dashboardPath} replace />
  }

  return <Outlet />
}
