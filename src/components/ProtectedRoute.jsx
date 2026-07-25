import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

/**
 * ProtectedRoute component that secures routes requiring authentication.
 * Checks localStorage for active 'neoera_session'. If missing, redirects to /login.
 */
const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const session = localStorage.getItem('neoera_session');

  if (!session) {
    // Redirect unauthenticated user to login page with return location
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  try {
    const parsedSession = JSON.parse(session);
    if (!parsedSession || !parsedSession.email) {
      localStorage.removeItem('neoera_session');
      return <Navigate to="/login" state={{ from: location }} replace />;
    }
  } catch (err) {
    localStorage.removeItem('neoera_session');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
