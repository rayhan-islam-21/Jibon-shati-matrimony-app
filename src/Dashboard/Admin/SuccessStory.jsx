import React, { useEffect, useState } from "react";
import useAxiosSecret from "../../Hooks/useAxiosSecret";

const AdminSuccessStories = () => {
  const axiosSecure = useAxiosSecret();
  const [stories, setStories] = useState([]);
  const [selectedStory, setSelectedStory] = useState(null);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const res = await axiosSecure.get("/success-stories-count");
        setStories(res.data);
      } catch (error) {
        console.error("Error fetching success stories:", error);
      }
    };

    fetchStories();
  }, [axiosSecure]);

  return (
    <div className="p-6 h-screen bg-white rounded-2xl">
      <h1 className="text-xl md:text-3xl font-bold mb-4 text-purple-600">Success Stories</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-xl overflow-hidden">
          <thead className="bg-purple-100 text-purple-800">
            <tr className="bg-gray-100 text-left">
              <th className="px-4 py-3 text-left font-semibold">Male Biodata ID</th>
              <th className="px-4 py-3 text-left font-semibold">Female Biodata ID</th>
              <th className="px-4 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {stories.map((story) => (
              <tr key={story._id} className="hover:bg-gray-50 border-t border-gray-100">
                <td  className="px-4 py-3 ">
                  {story.selfGender === "Male"
                    ? story.selfBiodataId
                    : story.partnerBiodataId}
                </td>
                <td className="px-4 py-3 ">
                  {story.selfGender === "Female"
                    ? story.selfBiodataId
                    : story.partnerBiodataId}
                </td>

                <td className="px-4 py-2 ">
                  <button
                    onClick={() => setSelectedStory(story)}
                    className="bg-indigo-600 cursor-pointer text-white px-4 py-3 rounded hover:bg-indigo-700 transition"
                  >
                    View Story
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {selectedStory && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg relative">
            <button
              onClick={() => setSelectedStory(null)}
              className="absolute top-2 cursor-pointer right-3 text-gray-500 hover:text-red-500 text-xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-xl font-semibold mb-2">Their Love Story</h2>
            <p className="text-gray-700">{selectedStory.story}</p>
            <div className="text-sm text-gray-500 mt-4">
              Married on:{" "}
              {new Date(selectedStory.marriageDate).toLocaleDateString()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSuccessStories;
