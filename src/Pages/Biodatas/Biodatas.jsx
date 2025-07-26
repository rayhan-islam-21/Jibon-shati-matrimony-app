import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Filters from "./../../Components/Filters";
import BiodataCard from "./../../Components/BiodataCard";
import useAxiosSecret from "./../../Hooks/useAxiosSecret";
import { FaHeart } from 'react-icons/fa';

const Biodatas = () => {
  const axiosSecure = useAxiosSecret();
 const [filters, setFilters] = useState({
  age: 60,
  biodataType: '',
  presentDivision: '',
});

  const { data: biodatas = [], isLoading } = useQuery({
    queryKey: ["biodatas", filters],
    queryFn: async () => {
      const res = await axiosSecure.get("/biodatas", {
        params: filters,
      });
      return res.data;
    },
  });




  return (
    <div className="min-h-screen px-6  py-8 ">
      <div className=" w-8xl mx-auto">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className=" text-2xl md:text-4xl flex items-center justify-center gap-2  font-bold text-purple-600">
            Find Your Perfect Match <FaHeart></FaHeart>
          </h1>
          <p className="text-gray-600 text-sm md:text-lg mt-2">
            Filter and browse through top biodatas
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filter Sidebar – wider in lg */}
          <div className="w-full lg:h-[800px] md:sticky md:top-[0%] flex bg-gradient-to-b from-purple-500 to-purple-700 lg:w-1/4 p-4 rounded-2xl shadow-md">
            <Filters filters={filters} setFilters={setFilters} />
          </div>

          {/* Biodata Cards – updated to 2/3 width */}
          <div className="w-full lg:w-4/5">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <p className="text-gray-500 text-lg">Loading biodatas...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {biodatas.length > 0 ? (
                  biodatas.map((biodata) => (
                    <BiodataCard key={biodata._id} profile={biodata} />
                  ))
                ) : (
                  <div className="col-span-full h-96 flex justify-center items-center  text-red-500 p-3 text-center text-3xl font-bold italic">
                    No biodata found matching your criteria.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Biodatas;
