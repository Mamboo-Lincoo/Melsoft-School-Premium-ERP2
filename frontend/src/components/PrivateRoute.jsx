import { Navigate } from "react-router-dom"

// Component to protect routes that require authentication
function PrivateRoute({ children }) {
  // Check if user is authenticated
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true"

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // If authenticated, render the protected component
  return children
}

export default PrivateRoute
