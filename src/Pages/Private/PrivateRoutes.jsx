import React from "react";
import { Navigate, useLocation } from "react-router";
import useAuth from "./../../Hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import Unauthorized from './Unauthorized';
import useAxiosSecret from './../../Hooks/useAxiosSecret';

const PrivateRoutes = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  const axiosSecure = useAxiosSecret();

  const { data: users = [], isLoading: isUsersLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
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

  if (isUsersLoading) {
    return <p className="h-screen flex justify-center items-center">Loading...</p>;
  }

  const filteredUser = users.find((u) => u.email === user?.email);

  if (!filteredUser || filteredUser.role !== "user") {
    return (
      <div className="h-screen flex justify-center items-center">
        <Unauthorized />
      </div>
    );
  }

  return children;
};

export default PrivateRoutes;
