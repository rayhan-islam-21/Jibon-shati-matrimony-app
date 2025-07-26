import { Navigate } from "react-router";
import useAuth from './../../Hooks/useAuth';
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import Unauthorized from './../../Pages/Private/Unauthorized';
import ContactUs from './../../Pages/ContactUS/ContactUs';

const AdminRoute = ({ children }) => {
  const { user,loading, isLoading } = useAuth();
  const axiosSecure = useAxiosSecret();

  const { data: userRole, isLoading: isUsersLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/role/${user?.email}`);
      return res.data.role;
    },
    enabled: !!user?.email,
  });


    if (loading) {
    return <p className="h-screen flex justify-center items-center">Loading...</p>;
  }

     if (!user?.email) {
    return <Navigate to="/auth/login" replace />;
  }

  if (isLoading || isUsersLoading) return <p className="h-screen flex justify-center items-center">Loading...</p>;

 


  console.log(userRole)

  if (!userRole === "admin") {
    return <div className="h-screen flex justify-center items-center">
        <Unauthorized></Unauthorized>
    </div>;
  }



  return children;
};

export default AdminRoute;
