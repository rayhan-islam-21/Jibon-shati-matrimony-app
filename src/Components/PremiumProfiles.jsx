import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import useAxiosSecret from "../Hooks/useAxiosSecret";
import useAuth from "../Hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { BadgeCheck, UserCircle } from "lucide-react";

const PremiumProfiles = () => {
  const [sortOrder, setSortOrder] = useState("asc");
  const axiosSecure = useAxiosSecret();
  const navigate = useNavigate();
  const { user } = useAuth();

  const { data: premium = [], isPending } = useQuery({
    queryKey: ["premium-profiles",user?.email],
    queryFn: async () => {
      
      const res = await axiosSecure.get("/premium-section");
      return res.data;
    },
  });

  const premiumUsersData = premium.filter((profile) => profile.isPremium);
  const premiumUsers = premiumUsersData.slice(0, 6);
  console.log(premiumUsers)

  const sortedProfiles = useMemo(() => {
    return [...premiumUsers].sort((a, b) =>
      sortOrder === "asc" ? a.age - b.age : b.age - a.age
    );
  }, [premiumUsers, sortOrder]);

  console.log(sortedProfiles)

  const handleViewProfile = (id) => {
    if (user) {
      navigate(`/biodata/${id}`);
    } else {
      navigate("/auth/login");
    }
  };

  if (isPending) {
    return (
      <p className="text-center my-12 text-lg text-gray-500">
        Loading premium profiles...
      </p>
    );
  }

  return (
    <div className="my-12 px-4 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
        <h2 className=" text-2xl md:text-4xl font-extrabold text-purple-600 flex items-center justify-center gap-2">
          <BadgeCheck size={32} />{" "}
          <span className="text-purple-600">Premium Members</span>
        </h2>
        <div className="relative w-fit">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="appearance-none border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-700"
          >
            <option value="asc">Sort by Age: Ascending</option>
            <option value="desc">Sort by Age: Descending</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Cards Section */}
      {sortedProfiles.length === 0 ? (
        <p className="text-center text-gray-500">No premium profiles found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProfiles.map((profile) => (
            <div
              key={profile._id}
              className="bg-gradient-to-b from-purple-500  to-purple-700 border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg  transition-all duration-300 p-6 flex flex-col justify-between"
            >
              <img
                src={profile?.profileImage}
                alt="Profile"
                className="w-full h-68 md:h-80 object-cover rounded-xl mb-4"
              />
              <div className="space-y-2 text-gray-700">
                <p className="text-lg font-semibold text-white">
                  Biodata ID: {profile.biodataId}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-block bg-indigo-100 text-black text-xs font-medium px-2 py-1 rounded-full">
                    {profile.biodataType}
                  </span>
                  <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
                    {profile.permanentDivision}
                  </span>
                </div>
                <p className=" text-white">
                  <span className="font-medium text-white">Age:</span> {profile.age}
                </p>
                <p className="text-white">
                  <span className="font-medium">Occupation:</span>{" "}
                  {profile.occupation}
                </p>
              </div>
              <button
                onClick={() => handleViewProfile(profile._id)}
                className="mt-5 w-full cursor-pointer bg-gradient-to-l from-sky-500 to-sky-600 text-white py-2 rounded-lg font-medium hover:from-sky-600 hover:to-sky-400 transition duration-200"
              >
                View Profile
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PremiumProfiles;
