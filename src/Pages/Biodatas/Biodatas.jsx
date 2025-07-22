import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Filters from "./../../Components/Filters";
import BiodataCard from "./../../Components/BiodataCard";
import useAxiosSecret from "./../../Hooks/useAxiosSecret";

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

  console.log(biodatas.map((b) => b.name));


  console.log(biodatas);

  return (
    <div className="min-h-screen  py-8 ">
      <div className="max-w-7xl mx-auto">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Find Your Perfect Match 💕
          </h1>
          <p className="text-gray-600 mt-2">
            Filter and browse through top biodatas
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filter Sidebar – wider in lg */}
          <div className="w-full h-96 flex bg-white lg:w-1/4 p-6 rounded-2xl shadow-md">
            <Filters filters={filters} setFilters={setFilters} />
          </div>

          {/* Biodata Cards – updated to 2/3 width */}
          <div className="w-full lg:w-2/3">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <p className="text-gray-500 text-lg">Loading biodatas...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {biodatas.length > 0 ? (
                  biodatas.map((biodata) => (
                    <BiodataCard key={biodata._id} data={biodata} />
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
