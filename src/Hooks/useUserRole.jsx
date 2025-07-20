// Hooks/useUserRole.js
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "./useAxiosSecret";

const useUserRole = (email) => {
    const axiosSecure = useAxiosSecret()
  const { data: role, isLoading } = useQuery({
    queryKey: ["user-role", email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/${email}`)
      return res.data?.role;
    },
    enabled: !!email,
  });

  return { role, isLoading };
};

export default useUserRole;
