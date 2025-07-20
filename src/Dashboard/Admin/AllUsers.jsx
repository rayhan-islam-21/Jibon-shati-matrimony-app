import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import toast from "react-hot-toast";

const AllUsers = () => {
  const axiosSecure = useAxiosSecret();

  const {
    data: users = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
    },
  });

  const makeAdmin = async (email) => {
    try {
      const res = await axiosSecure.patch(`/users/promote/${email}`);
      if (res.data.modifiedCount > 0) {
        toast.success("User promoted to admin!");
        refetch(); // Refetch after successful update
      }
    } catch (err) {
      console.error("Promotion failed:", err);
      toast.error("Failed to promote user.");
    }
  };

  if (isLoading) return <p className="h-screen flex justify-center items-center">Loading users...</p>;
  if (isError) return <p>Failed to load users.</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">All Users</h2>
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Role</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="hover:bg-gray-50">
              <td className="p-2 border">{user.name || "N/A"}</td>
              <td className="p-2 border">{user.email}</td>
              <td className="p-2 border">{user.role || "user"}</td>
              <td className="p-2 border">
                {user.role !== "admin" ? (
                  <button
                    onClick={() => makeAdmin(user.email)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Make Admin
                  </button>
                ) : (
                  <span className="text-green-600">Admin</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllUsers;
