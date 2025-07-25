import React, { useState } from "react";
import useAxiosSecret from "./../../Hooks/useAxiosSecret";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import useAuth from "./../../Hooks/useAuth";

const ApprovedPremium = () => {
  const axiosSecure = useAxiosSecret();
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const [showModal, setShowModal] = useState(false);
  const [selectedBiodata, setSelectedBiodata] = useState(null);

  const {
    data: premiumBio = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["approved-premium"],
    queryFn: async () => {
      const res = await axiosSecure.get("/premium-request");
      return res.data;
    },
  });

  // ✅ Mutation: Make biodata premium
  const makePremiumMutation = useMutation({
    mutationFn: async (biodataId) => {
      const res = await axiosSecure.patch(
        `/biodatas/make-premium/${biodataId}`
      );
      return res.data;
    },
  });

  // ✅ Mutation: Approve premium request (status update)
  const approveRequestMutation = useMutation({
    mutationFn: async (email) => {
      const res = await axiosSecure.patch(`/premium-request/${email}`, {
        status: "approved",
      });
      return res.data;
    },
  });

  // ✅ Handle confirmation click
  const handleMakePremium = async () => {
    try {
      await makePremiumMutation.mutateAsync(selectedBiodata.biodataId);
      await approveRequestMutation.mutateAsync(selectedBiodata.email);

      toast.success("User has been made premium!");
      queryClient.invalidateQueries(["approved-premium"]);
    } catch (error) {
      toast.error("Failed to update premium status.");
    } finally {
      setShowModal(false);
    }
  };

  const openModal = (bio) => {
    setSelectedBiodata(bio);
    setShowModal(true);
  };

  if (isLoading) return <p className="text-center py-10">Loading...</p>;
  if (error)
    return (
      <p className="text-center text-red-500 py-10">Error loading data.</p>
    );

  return (
    <div className="md:p-6 p-3 h-screen bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">
        Premium Approval Requests
      </h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-xl overflow-hidden">
          <thead className="bg-purple-100 text-purple-800">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Name</th>
              <th className="px-4 py-3 text-left font-semibold">Email</th>
              <th className="px-4 py-3 text-left font-semibold">Biodata ID</th>
              <th className="px-4 py-3 text-left font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {premiumBio.length === 0 ? (
              <tr className="hover:bg-gray-50 border-t border-gray-100">
                <td colSpan="4" className="px-4 py-3 text-center">
                  No premium requests found.
                </td>
              </tr>
            ) : (
              premiumBio.slice().reverse().map((bio) => (
                <tr
                  key={bio._id}
                  className="hover:bg-gray-50 border-t border-gray-100"
                >
                  <td className="px-4 py-3">{bio.name}</td>
                  <td className="px-4 py-3">{bio.email}</td>
                  <td className="px-4 py-3">{bio.biodataId}</td>
                  <td className="px-4 py-3">
                    {bio.status === "approved" ? (
                      <button className="bg-blue-200 text-blue-800 px-4 py-2 rounded cursor-pointer font-semibold">
                        Premium User
                      </button>
                    ) : (
                      <button
                        onClick={() => openModal(bio)}
                        className="bg-green-500 text-white px-4 py-2 cursor-pointer rounded hover:bg-green-600"
                      >
                        Make Premium
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && selectedBiodata && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-xs bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg shadow-md max-w-sm w-full">
            <h3 className="text-xl font-semibold mb-4">
              Confirm Premium Access
            </h3>
            <p className="mb-4">
              Are you sure you want to make{" "}
              <span className="font-bold">{selectedBiodata.name}</span>’s
              biodata premium?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleMakePremium}
                className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600"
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

export default ApprovedPremium;
