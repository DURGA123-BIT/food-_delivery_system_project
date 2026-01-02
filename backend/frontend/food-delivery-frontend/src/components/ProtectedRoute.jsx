import { Navigate } from "react-router-dom"

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("access_token")
  const userRole = localStorage.getItem("user_role")

  // 🔐 Not logged in
  if (!token) {
    return <Navigate to="/" replace />
  }

  // 🔐 Role-based protection (SAFE)
  if (role) {
    if (!userRole) {
      // role missing → force relogin
      localStorage.clear()
      return <Navigate to="/" replace />
    }

    if (userRole !== role) {
      return <Navigate to="/dashboard" replace />
    }
  }

  // ✅ Authorized
  return children
}

export default ProtectedRoute
