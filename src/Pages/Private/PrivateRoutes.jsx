import React from 'react';
import { Navigate, useLocation } from 'react-router';
import useAuth from './../../Hooks/useAuth';

const PrivateRoutes = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="flex h-screen items-center justify-center py-10">Loading...</div>;
  }

  if (!user) {
    // Redirect to login, pass current location in state so we can redirect back after login
    return <Navigate to="/auth/login" replace state={{ from: location }} />;
  }

  // User is authenticated, render the children components
  return children;
};

export default PrivateRoutes;
