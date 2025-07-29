import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "./../../Hooks/useAxiosSecret";
import { User, DollarSign, Users, ShieldCheck } from "lucide-react";
import { FaUserShield,FaFemale } from "react-icons/fa";
import DashboardPieChart from "./DashboardPieChart";

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div
    className={`p-6 rounded-2xl shadow-lg bg-gradient-to-br ${color} text-white flex items-center gap-4 transition-all hover:scale-[1.02]`}
  >
    <div className="p-3 bg-white/20 rounded-full">
      <Icon size={32} />
    </div>
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  </div>
);

const AdminDashboard = () => {
  const axiosSecure = useAxiosSecret();

  const {
    data: stats = {},
    isLoading,
    error,
  } = useQuery({
    queryKey: ["admin-dashboard-stats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/biodatas");
      return res.data.data;
    },
  });


  const { data: contactreq = [] } = useQuery({
    queryKey: ["total-revenue"],
    queryFn: async () => {
      const res = await axiosSecure.get("contact-request");
      return res.data;
    },
  });

  if (isLoading) return <div className="text-center mt-10">Loading...</div>;
  if (error)
    return (
      <div className="text-center mt-10 text-red-500">Error loading stats</div>
    );

  const maleBiodata = stats.filter((bio) => bio.biodataType === "Male").length;
  const femaleBiodata = stats.filter(
    (bio) => bio.biodataType === "Female"
  ).length;
  const premiumBiodata = stats.filter((bio) => bio.isPremium === true).length;
  const totalRevenue = contactreq.filter((req) => req.paymentId).length * 5;
  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-purple-700 flex items-center gap-1  mb-8">
        <FaUserShield className="text-5xl"></FaUserShield> Admin Dashboard
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Biodatas"
          value={stats.length || 0}
          icon={Users}
          color="from-purple-500 to-purple-700"
        />
        <StatCard
          title="Male Biodatas"
          value={maleBiodata}
          icon={User}
          color="from-blue-500 to-blue-700"
        />
        <StatCard
          title="Female Biodatas"
          value={femaleBiodata}
          icon={FaFemale}
          color="from-pink-500 to-pink-700"
        />
        <StatCard
          title="Premium Biodatas"
          value={premiumBiodata}
          icon={ShieldCheck}
          color="from-yellow-500 to-yellow-700"
        />
        <StatCard
          title="Total Revenue"
          value={`$${totalRevenue.toFixed(2)}`}
          icon={DollarSign}
          color="from-green-500 to-green-700"
        />
        
      </div>
      <div className="mt-16 max-w-7xl mx-auto">
              <DashboardPieChart></DashboardPieChart>
      </div>

    </div>
  );
};

export default AdminDashboard;
