import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children }) => {
  // 1. Grab the user's login info directly from Redux global memory
  const { userInfo } = useSelector((state) => state.auth);

  // 2. Are they logged in?
  if (userInfo !== null) {
      // Yes! Let them see the protected page they asked for
      return children;
  } else {
      // No! Instantly kick them out to the login page
      return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;
