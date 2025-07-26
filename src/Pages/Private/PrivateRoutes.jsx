import React, { useState } from "react";
import { Navigate, useLocation } from "react-router";
import useAuth from "./../../Hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import Unauthorized from './Unauthorized';
import useAxiosSecret from './../../Hooks/useAxiosSecret';

const PrivateRoutes = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  const axiosSecure = useAxiosSecret();


  const { data: users, isLoading: isUsersLoading } = useQuery({
    queryKey: ["users",user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/role/${user.email}`);
      return res.data.role;
    },
    enabled: !!user?.email,
  });

  // 🔐 Wait for auth state to load
  if (loading) {
    return <p className="h-screen flex justify-center items-center">Loading...</p>;
  }

  // 🔐 After loading, check login
  if (!user?.email) {
    return <Navigate to="/auth/login" state={{ from: location }} />;
  }

  console.log(users)

  if (isUsersLoading) {
    return <p className="h-screen flex justify-center items-center">Loading...</p>;
  }


  if (users !== "user") {
    return (
      <div className="h-screen flex justify-center items-center">
        <Unauthorized />
      </div>
    );
  }

  return children;
};

export default PrivateRoutes;
