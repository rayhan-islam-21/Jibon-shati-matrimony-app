import { Navigate } from "react-router";
import useAuth from './../../Hooks/useAuth';
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import Unauthorized from './../../Pages/Private/Unauthorized';

const AdminRoute = ({ children }) => {
  const { user, isLoading } = useAuth();
  const axiosSecure = useAxiosSecret();

  // Fetch all users
  const { data: users = [], isLoading: isUsersLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");  // <-- added await here
      return res.data;
    },
    enabled: !!user?.email, // only fetch if user email exists
  });

  if (isLoading || isUsersLoading) return <p className="h-screen flex justify-center items-center">Loading...</p>;

  if (!user?.email) {
    return <Navigate to="/login" replace />;
  }

  // Find logged-in user's full info from fetched users
  const filteredUser = users.find(u => u.email === user.email);

  // If user not found or not admin, redirect
  if (!filteredUser || filteredUser.role !== "admin") {
    return <div className="h-screen flex justify-center items-center">
        <Unauthorized></Unauthorized>
    </div>;
  }

  return children;
};

export default AdminRoute;
