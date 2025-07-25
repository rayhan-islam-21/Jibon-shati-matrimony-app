import React, { use } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import toast, { Toaster } from "react-hot-toast";
import useAuth from "../../Hooks/useAuth";

const ApprovedContactRequest = () => {
  const axiosSecure = useAxiosSecret();
  const { user } = useAuth();

  const {
    data: contactRequests = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["approvedContactRequests"],
    queryFn: async () => {
      const res = await axiosSecure.get("/contact-request");
      return res.data;
    },
  });

  const handleApprove = async (id) => {
    try {
      await axiosSecure.patch(`/contact-request/approve/${id}`, {
        status: "approved",
      });
      toast.success("Request approved successfully");
      refetch();
    } catch (error) {
      toast.error("Failed to approve request");
    }
  };

  return (
    <div className="md:p-6 p-3 bg-white rounded-2xl h-screen shadow-md">
      <Toaster />
      <h2 className="text-2xl font-bold text-purple-600 mb-4">
        All Contact Requests
      </h2>

      {isPending ? (
        <p className="text-center text-gray-500 py-4">Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-xl overflow-hidden">
            <thead className="bg-purple-100 text-purple-800">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">
                  Requester Name
                </th>
                <th className="px-4 py-3 text-left font-semibold">Email</th>
                <th className="px-4 py-3 text-left font-semibold">
                  Biodata ID
                </th>
                <th className="px-4 py-3 text-left font-semibold">Status</th>
                <th className="px-4 py-3 text-left font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700">
              {contactRequests
                .slice()
                .reverse()
                .map((request) => (
                  <tr
                    key={request._id}
                    className="hover:bg-gray-50 border-t border-gray-100"
                  >
                    <td className="px-4 py-3">
                      {request.requesterName || "N/A"}
                    </td>
                    <td className="px-4 py-3">{request.userEmail || "N/A"}</td>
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
                      {request.status === "pending" ? (
                        <button
                          onClick={() => handleApprove(request._id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md transition"
                        >
                          Approve
                        </button>
                      ) : (
                        <span className="text-green-600 font-medium">
                          Approved
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

          {contactRequests.length === 0 && (
            <div className="text-center text-gray-500 mt-6">
              No contact requests found.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ApprovedContactRequest;
