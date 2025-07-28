import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import toast from "react-hot-toast";

const FavouritesBio = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecret();
  const queryClient = useQueryClient();
  const userEmail = user?.email;

  const [selectedBio, setSelectedBio] = useState(null); // For modal

  const { data: favourites = [], isLoading } = useQuery({
    queryKey: ["favourites", userEmail],
    queryFn: async () => {
      const res = await axiosSecure.get(`/favourites/${userEmail}`);
      return res.data;
    },
    enabled: !!userEmail,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.delete(`/favourites/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["favourites", userEmail]);
    },
  });

  const handleDelete = (bio) => {
    setSelectedBio(bio);
  };

  const confirmDelete = () => {
    if (selectedBio?._id) {
      deleteMutation.mutate(selectedBio._id);
      toast.success("Deleted Successfully");
      setSelectedBio(null);
    }
  };

  if (isLoading) return <p className="text-center mt-5 text-lg">Loading...</p>;

  return (
    <div className="md:p-6 p-3 bg-white h-screen rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">
        My Favourites Biodata
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-xl overflow-hidden">
          <thead className="bg-purple-100 text-purple-800">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Name</th>
              <th className="px-4 py-3 text-left font-semibold">Biodata ID</th>
              <th className="px-4 py-3 text-left font-semibold">
                Permanent Address
              </th>
              <th className="px-4 py-3 text-left font-semibold">Occupation</th>
              <th className="px-6 py-3 text-left font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {favourites.map((bio) => (
              <tr
                key={bio._id}
                className="hover:bg-gray-50  border-t border-gray-100"
              >
                <td className="px-4 py-3">{bio.name}</td>
                <td className="px-4 py-3">{bio.biodataId}</td>
                <td className="px-4 py-3">{bio.permanentAddress}</td>
                <td className="px-4 py-3">{bio.occupation}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleDelete(bio)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {favourites.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No favourites found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {selectedBio && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Confirm Deletion
            </h3>
            <p className="text-gray-600">
              Are you sure you want to delete the biodata for{" "}
              <span className="font-bold">{selectedBio.name}</span>?
            </p>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedBio(null)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-1 rounded"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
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

export default FavouritesBio;
