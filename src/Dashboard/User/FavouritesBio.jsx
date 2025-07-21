import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecret from '../../Hooks/useAxiosSecret';

const FavouritesBio = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecret();
  const queryClient = useQueryClient();
  const userEmail = user?.email;

  const [selectedBio, setSelectedBio] = useState(null); // For modal

  const { data: favourites = [], isLoading } = useQuery({
    queryKey: ['favourites', userEmail],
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
      queryClient.invalidateQueries(['favourites', userEmail]);
    },
  });

  const handleDelete = (bio) => {
    setSelectedBio(bio);
  };

  const confirmDelete = () => {
    if (selectedBio?._id) {
      deleteMutation.mutate(selectedBio._id);
      setSelectedBio(null);
    }
  };

  if (isLoading) return <p className="text-center mt-5 text-lg">Loading...</p>;

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">My Favourites Biodata</h2>

      <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 bg-white">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium">Name</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Biodata ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Permanent Address</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Occupation</th>
              <th className="px-6 py-3 text-center text-sm font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {favourites.map((bio) => (
              <tr key={bio._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{bio.name}</td>
                <td className="px-6 py-4">{bio.biodataId}</td>
                <td className="px-6 py-4">{bio.permanentAddress}</td>
                <td className="px-6 py-4">{bio.occupation}</td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => handleDelete(bio)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded transition"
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
              Are you sure you want to delete the biodata for{' '}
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
