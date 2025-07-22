import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "./../../Hooks/useAxiosSecret";
import useAuth from "./../../Hooks/useAuth";

const MyContactRequest = () => {
  const axiosSecure = useAxiosSecret();
  const { user } = useAuth();

  const {
    data: contactRequests = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["myContactRequests", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/contact-request/${user?.email}`);
      return res.data;
    },
  });

  const { data: biodatas = [] } = useQuery({
    queryKey: ["biodatas"],
    queryFn: async () => {
      const res = await axiosSecure.get("/biodatas");
      return res.data;
    },
  });

  if (isPending)
    return <div className="text-center mt-10 text-xl">Loading...</div>;

  const getBiodataById = (id) => biodatas.find((b) => b._id === id);

  const handleDelete = async (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this request?"
    );
    if (confirm) {
      await axiosSecure.delete(`/contact-request/${id}`);
      refetch();
    }
  };

  return (
    <div className="md:p-6 p-3 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">
        My Contact Requests
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-xl overflow-hidden">
          <thead className="bg-purple-100 text-purple-800">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Name</th>
              <th className="px-4 py-3 text-left font-semibold">Biodata ID</th>
              <th className="px-4 py-3 text-left font-semibold">Status</th>
              <th className="px-4 py-3 text-left font-semibold">Mobile No</th>
              <th className="px-4 py-3 text-left font-semibold">Email</th>
              <th className="px-4 py-3 text-left font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {contactRequests.map((request) => {
              const biodata = getBiodataById(request.biodataId);
              return (
                <tr
                  key={request._id}
                  className="hover:bg-gray-50 border-t border-gray-100"
                >
                  <td className="px-4 py-3">{biodata?.name || "N/A"}</td>
                  <td className="px-4 py-3">{request.biodataId}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        request.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {request.status === "approved"
                      ? biodata?.mobile || "N/A"
                      : "--"}
                  </td>
                  <td className="px-4 py-3">
                    {request.status === "approved"
                      ? biodata?.email || "N/A"
                      : "--"}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDelete(request._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {contactRequests.length === 0 && (
          <div className="text-center text-gray-500 mt-6">
            No contact requests found.
          </div>
        )}
      </div>
    </div>
  );
};

export default MyContactRequest;
