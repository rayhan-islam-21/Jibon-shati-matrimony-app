import { useQuery } from "@tanstack/react-query";
import { Users } from "lucide-react";
import React from "react";
import CountUp from "react-countup";
import { FaUsers, FaMale, FaFemale, FaHeart } from "react-icons/fa";
import useAxiosSecret from "../Hooks/useAxiosSecret";
import useAuth from "../Hooks/useAuth";

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div
    className={`p-6 rounded-2xl shadow-lg bg-gradient-to-br ${color} text-white flex items-center gap-4 transition-all hover:scale-[1.02] duration-300`}
  >
    <div className="p-3 bg-white/20 rounded-full">
      <Icon size={32} />
    </div>
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <p className="text-3xl font-bold">
        <CountUp end={value} duration={2.5} separator="," />
      </p>
    </div>
  </div>
);

const SuccessCounter = ({ stats }) => {
  const { user } = useAuth();

  const axiosSecure = useAxiosSecret();

  const { data: biodata = [] } = useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/countersection");
      return res.data;
    }
  });

  const { data: succesStory = [] } = useQuery({
    queryKey: ["success-stories"],
    queryFn: async () => {
      const res = await axiosSecure.get("/success-stories-count");
      return res.data;
    },
  });

  const totalBiodata = biodata.length;
  const totalMale = biodata.filter(
    (profile) => profile.biodataType === "Male"
  ).length;
  const totalFemale = biodata.filter(
    (profile) => profile.biodataType === "Female"
  ).length;
  const totalMarriages = succesStory.length || 0;

  return (
    <section className="my-12 max-w-7xl mx-auto">
      <h2 className="text-2xl md:text-4xl flex items-center  gap-2 font-bold text-center mb-10 text-purple-800">
        <span className="p-3 bg-white/70 rounded-full">
          {" "}
          <Users size={30} />
        </span>{" "}
        Our Success in Numbers
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Biodatas"
          value={totalBiodata}
          icon={FaUsers}
          color="from-purple-500 to-purple-700"
        />
        <StatCard
          title="Boys Biodata"
          value={totalMale}
          icon={FaMale}
          color="from-blue-500 to-blue-700"
        />
        <StatCard
          title="Girls Biodata"
          value={totalFemale}
          icon={FaFemale}
          color="from-pink-500 to-pink-700"
        />
        <StatCard
          title="Marriages Completed"
          value={totalMarriages}
          icon={FaHeart}
          color="from-red-500 to-red-700"
        />
      </div>
    </section>
  );
};

export default SuccessCounter;
