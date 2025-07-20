import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import toast from "react-hot-toast";
import { useState } from "react";

const AllUsers = () => {
  const axiosSecure = useAxiosSecret();

  // States for modals
  const [confirmUserEmail, setConfirmUserEmail] = useState(null); // for promote
  const [confirmDemoteEmail, setConfirmDemoteEmail] = useState(null); // for demote

  const {
    data: users = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users`);
      return res.data;
    },
    keepPreviousData: true,
    enabled: true,
  });

  // Promote user to admin
  const makeAdmin = async (email) => {
    try {
      const res = await axiosSecure.patch(`/users/promote/${email}`);
      if (res.data.modifiedCount > 0) {
        toast.success("User promoted to admin!");
        refetch();
      }
    } catch (err) {
      console.error("Promotion failed:", err);
      toast.error("Failed to promote user.");
    } finally {
      setConfirmUserEmail(null); // close modal
    }
  };

  // Demote admin to user
  const cancelAdmin = async (email) => {
    try {
      // Assuming your backend expects role update on this endpoint
      const res = await axiosSecure.patch(`/users/demote/${email}`, { role: "user" });
      if (res.data.modifiedCount > 0) {
        toast.success("Admin role canceled. User is now a regular user.");
        refetch();
      }
    } catch (err) {
      console.error("Demotion failed:", err);
      toast.error("Failed to cancel admin role.");
    } finally {
      setConfirmDemoteEmail(null); // close modal
    }
  };

  if (isLoading)
    return (
      <p className="h-screen flex justify-center items-center">Loading users...</p>
    );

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
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center p-4">
                No users found.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user._id} className="hover:bg-gray-50">
                <td className="p-2 border">{user.name || "N/A"}</td>
                <td className="p-2 border">{user.email}</td>
                <td className="p-2 border capitalize">{user.role || "user"}</td>
                <td className="p-2 border space-x-2">
                  {user.role !== "admin" ? (
                    <button
                      onClick={() => setConfirmUserEmail(user.email)} // open promote modal
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Make Admin
                    </button>
                  ) : (
                    <>
                      <span className="text-green-600 font-semibold mr-2">Admin</span>
                      <button
                        onClick={() => setConfirmDemoteEmail(user.email)} // open demote modal
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Cancel Admin
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Promote Confirmation Modal */}
      {confirmUserEmail && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-80">
            <h3 className="text-lg font-semibold mb-4">Confirm Promotion</h3>
            <p className="mb-6">
              Are you sure you want to promote <strong>{confirmUserEmail}</strong> to admin?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setConfirmUserEmail(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={() => makeAdmin(confirmUserEmail)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Demote Confirmation Modal */}
      {confirmDemoteEmail && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-80">
            <h3 className="text-lg font-semibold mb-4">Confirm Demotion</h3>
            <p className="mb-6">
              Are you sure you want to remove admin role from <strong>{confirmDemoteEmail}</strong>?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setConfirmDemoteEmail(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={() => cancelAdmin(confirmDemoteEmail)}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllUsers;
