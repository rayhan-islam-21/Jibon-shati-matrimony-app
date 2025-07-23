import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from './../../Hooks/useAxiosSecret';

const AdminDashboard = () => {
  const axiosSecure = useAxiosSecret();

  const { data: stats = {}, isLoading, error } = useQuery({
    queryKey: ["admin-dashboard-stats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/biodatas");
      return res.data;
    },
  });


  const maleBiodata = stats.filter(bio => bio.biodataType === "Male").length;
  const femaleBiodata = stats.filter(bio => bio.biodataType === "Female").length;
  const premiumBiodata = stats.filter(bio => bio.isPremium === true).length;

  const {data:contactreq ={}} = useQuery({
    queryKey: ["total-revenue"],
    queryFn: async () => {
      const res = await axiosSecure.get("contact-request");
      return res.data;
    },
  })

  const request = contactreq.filter(req=> req.paymentId );
  const totalRevenue = request.length * 5


  if (isLoading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">Error loading stats</div>;

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold text-purple-600 mb-6">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-700">Total Biodatas</h3>
          <p className="text-3xl text-indigo-600 font-bold">{stats.length || 0}</p>
        </div>
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-700">Male Biodatas</h3>
          <p className="text-3xl text-blue-500 font-bold">{maleBiodata || 0}</p>
        </div>
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-700">Female Biodatas</h3>
          <p className="text-3xl text-pink-500 font-bold">{femaleBiodata || 0}</p>
        </div>
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-700">Premium Biodatas</h3>
          <p className="text-3xl text-yellow-500 font-bold">{premiumBiodata || 0}</p>
        </div>
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-700">Total Revenue</h3>
          <p className="text-3xl text-green-600 font-bold">${totalRevenue?.toFixed(2) || "0.00"}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
