import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "./../../Hooks/useAxiosSecret";
import useAuth from "./../../Hooks/useAuth";
import toast, { Toaster } from "react-hot-toast";

const MyContactRequest = () => {
  const axiosSecure = useAxiosSecret();
  const { user } = useAuth();

  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedBiodataId, setSelectedBiodataId] = useState(null);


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

  console.log(contactRequests);

// const { data: biodatas = [] } = useQuery({
//      queryKey: ["biodatas"],
//    queryFn: async () => {
//      const res = await axiosSecure.get(`/biodata/${selectedBiodataId}`);
//      return res.data;
//     },
//   });

//   console.log(biodatas);


  const handleOpenModal = (id, biodataId) => {
  setSelectedId(id);
  setSelectedBiodataId(biodataId);
  setShowModal(true);
};


 const handleConfirmDelete = async () => {
  if (selectedId && selectedBiodataId) {
    await axiosSecure.delete(`/contact-request/${selectedId}`);
    await axiosSecure.patch(`/biodata/${selectedBiodataId}`, {
      payment: "not-paid",
    });
    refetch();
    setShowModal(false);
    setSelectedId(null);
    setSelectedBiodataId(null);
    toast.success("Contact request deleted successfully");
  }
};


  if (isPending) {
    return <div className="text-center mt-10 text-xl">Loading...</div>;
  }

  return (
    <div className="md:p-6 p-3 bg-white h-screen rounded-lg shadow-md">
        <Toaster></Toaster>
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
            //   let biodata = getBiodataById(request.biodataId);
              return (
                <tr
                  key={request._id}
                  className="hover:bg-gray-50 border-t border-gray-100"
                >
                  <td className="px-4 py-3">{request?.requestedName || "N/A"}</td>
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
                      ? request?.mobile || "N/A"
                      : "--"}
                  </td>
                  <td className="px-4 py-3">
                    {request.status === "approved"
                      ? request?.requestedEmail || "N/A"
                      : "--"}
                  </td>
                  <td className="px-4 py-3">
                 <button
  onClick={() => handleOpenModal(request._id, request.biodataId)}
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 shadow-xl w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Confirm Deletion
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this contact request?
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyContactRequest;
