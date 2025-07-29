import React, { useEffect, useState } from "react";
import { Star, X } from "lucide-react";
import { BsChatLeftHeartFill } from "react-icons/bs";
import { motion } from "framer-motion";
import useAxiosSecret from "../Hooks/useAxiosSecret";

const SuccessStories = () => {
  const axiosSecure = useAxiosSecret();
  const [stories, setStories] = useState([]);
  const [selectedStory, setSelectedStory] = useState(null);
  const [sortOrder, setSortOrder] = useState("desc"); // 'asc' or 'desc'

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const res = await axiosSecure.get("/success-stories-count");

        const sorted = [...res.data].sort((a, b) => {
          const dateA = new Date(a.marriageDate);
          const dateB = new Date(b.marriageDate);
          return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
        });

        setStories(sorted);
      } catch (error) {
        console.error("Error fetching success stories:", error);
      }
    };

    fetchStories();
  }, [axiosSecure, sortOrder]);

  return (
    <motion.div className="py-20 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-10 px-4 sm:px-0">
        <div className="flex items-center gap-2">
          <span className="p-3 bg-white/70 rounded-full">
            <BsChatLeftHeartFill size={24} className="text-purple-600" />
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-purple-700 tracking-tight">
            Success Stories
          </h2>
        </div>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="desc">Newest First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>

      {stories.length === 0 ? (
        <p className="text-center text-gray-500">No success stories yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {stories.map((story) => (
            <motion.div
              key={story._id}
              className="relative group bg-gradient-to-b from-sky-400 to-sky-600 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
              animate={{ y: [0, 20, 0] }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop",
              }}
            >
              <div className="relative p-3">
                <img
                  src={story.image}
                  alt="Couple"
                  className="w-full h-72 object-cover rounded-2xl object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sky-400/20 to-transparent opacity-70 group-hover:opacity-90 transition duration-300"></div>
              </div>

              <div className="p-6">
                <p className="text-sm bg-purple-600 inline-block p-2 rounded-tl-2xl rounded-br-2xl mb-2 text-white">
                  <span className="font-medium text-white">Married on:</span>{" "}
                  {new Date(story.marriageDate).toLocaleDateString()}
                </p>

                <div className="flex items-center mb-4">
                  {Array.from({ length: story.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-white text-base leading-relaxed">
                  {story.story.slice(0, 140)}...
                  <button
                    onClick={() => setSelectedStory(story)}
                    className="ml-1 text-blue-100 underline hover:text-white"
                  >
                    Read more
                  </button>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/50 px-4">
          <div className="bg-gradient-to-r from-sky-600 to-sky-700 rounded-2xl max-w-xl w-full p-6 relative shadow-2xl">
            <button
              onClick={() => setSelectedStory(null)}
              className="absolute top-4 right-4 hover:scale-110 transition"
            >
              <X size={28} className="text-white" />
            </button>

            <div className="flex items-center mb-4">
              {Array.from({ length: selectedStory.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>

            <p className="text-white text-lg leading-relaxed whitespace-pre-wrap">
              {selectedStory.story}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default SuccessStories;
