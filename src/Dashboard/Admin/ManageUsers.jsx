import React, { useState } from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecret";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import useAuth from "../../Hooks/useAuth";
import { FaUserShield, FaUserTimes, FaSearch, FaStar } from "react-icons/fa";

const AllUsers = () => {
  const axiosSecure = useAxiosSecure();
  const { user: currentUser } = useAuth();
  const [searchText, setSearchText] = useState("");
  const [query, setQuery] = useState("");

  // Fetch users filtered by search query
  const {
    data: users = [],
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["all-users", query],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users?search=${query}`);
      return res.data;
    },
  });

  // Fetch premium requests
  const { data: premiumRequests = [],refetch:premiumFetch } = useQuery({
    queryKey: ["premium-requests"],
    queryFn: async () => {
      const res = await axiosSecure.get("/premium-request");
      return res.data;
    },
  });

  // Promote user to admin
  const makeAdmin = async (email) => {
    try {
      const res = await axiosSecure.patch(`/users/promote/${email}`);
      if (res.data.modifiedCount > 0) {
        toast.success("User promoted to admin");
        refetch();
      }
    } catch {
      toast.error("Failed to make admin");
    }
  };

  // Demote admin to user
  const cancelAdmin = async (email) => {
    try {
      const res = await axiosSecure.patch(`/users/demote/${email}`);
      if (res.data.modifiedCount > 0) {
        toast.success("Admin role removed");
        refetch();
      }
    } catch {
      toast.error("Failed to remove admin");
    }
  };
  console.log(users);

  const approvedPremium = async (email) => {
    const res = await axiosSecure.patch(`/premium-request/${email}`, {
      status: "approved",
    })
    if (res.data.modifiedCount > 0) {
      toast.success("Premium request approved");
      premiumFetch();
    } else {
      toast.error("Failed to approve premium request");
    }
  }

  // Promote user to premium
  const makePremium = async (id,email) => {
    try {
      const res = await axiosSecure.patch(`/biodatas/make-premium/${id}`);
      if (res.data.modifiedCount > 0) {
        approvedPremium(email)
        premiumFetch();
      }
    } catch (error) {
      console.error("Error making premium:", error);
      toast.error("Failed to make premium");
    }
  };

  const handleSearch = () => setQuery(searchText.trim());

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white rounded-2xl h-screen shadow-lg">
      <h2 className="text-2xl font-bold text-purple-600 mb-4 flex items-center gap-2">
        <FaUserShield />
        All Users
      </h2>

      {/* Search input and button */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
        <div className="relative w-full sm:w-96">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <FaSearch />
          </span>
          <input
            type="text"
            placeholder="Search by name or email"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition duration-150"
          />
        </div>
        <button
          onClick={handleSearch}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
        >
          <FaSearch />
          Search
        </button>
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-xl overflow-hidden">
          <thead className="bg-purple-100 text-purple-800">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">#</th>
              <th className="px-4 py-3 text-left font-semibold">Name</th>
              <th className="px-4 py-3 text-left font-semibold">Email</th>
              <th className="px-4 py-3 text-left font-semibold">Role</th>
              <th className="px-4 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {isLoading ? (
              <tr className="hover:bg-gray-50 border-t border-gray-100">
                <td colSpan="5" className="px-4 py-3 text-center">
                  Loading users...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No users found.
                </td>
              </tr>
            ) : (
              users.slice().reverse().map((user, index) => {
                const isCurrentUser = currentUser?.email === user.email;
                const isAdmin = user.role === "admin";

                const userHasPendingPremiumRequest = premiumRequests.some(
                  (p) => p.email === user.email && p.status === "pending"
                );
                console.log(userHasPendingPremiumRequest);
                const userIsPremium =
                  user.role === "premium" ||
                  premiumRequests.some(
                    (p) => p.email === user.email && p.status === "approved"
                  );

                const disableButton = isCurrentUser;

                return (
                  <tr
                    key={user._id}
                    className="hover:bg-gray-50 border-t border-gray-100"
                  >
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3">{user.name || "N/A"}</td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3 capitalize">
                      {user.role || "user"}
                    </td>
                    <td className="px-4 py-3 flex flex-wrap gap-2">
                      {!isAdmin ? (
                        <button
                          onClick={() => makeAdmin(user.email)}
                          disabled={disableButton}
                          className="bg-green-500 text-white px-3 py-3 rounded cursor-pointer flex items-center gap-1 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <FaUserShield /> Make Admin
                        </button>
                      ) : (
                        <button
                          onClick={() => cancelAdmin(user.email)}
                          disabled={disableButton}
                          className="bg-red-600 text-white px-3 py-3 cursor-pointer rounded flex items-center gap-1 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <FaUserTimes /> Cancel Admin
                        </button>
                      )}

                      {userHasPendingPremiumRequest && !userIsPremium && (
                        <button
                          onClick={() => {
                            const matchingRequest = premiumRequests.find(
                              (p) =>
                                p.email === user.email && p.status === "pending"
                            );
                            console.log(matchingRequest.biodataId);
                            console.log(matchingRequest.email);

                            if (matchingRequest?.biodataId) {
                              makePremium(matchingRequest.biodataId,matchingRequest.email);
                            } else {
                              toast.error("Biodata ID not found");
                            }
                          }}
                          disabled={disableButton}
                          className="bg-yellow-500 text-white px-3 py-3 cursor-pointer rounded flex items-center gap-1 hover:bg-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <FaStar /> Make Premium
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUsers;
