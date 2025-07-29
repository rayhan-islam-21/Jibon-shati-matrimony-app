import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import useAxiosSecret from "./../../Hooks/useAxiosSecret";
import { useQuery } from "@tanstack/react-query";
import { GiMoneyStack } from "react-icons/gi";
import { BarChart2Icon } from "lucide-react";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const DashboardPieChart = () => {
  const axiosSecure = useAxiosSecret();

  const {data:biodata=[]} = useQuery({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/biodatas");
      return res.data.data;
    }
  });

 const { data: contactreq = [] } = useQuery({
    queryKey: ["total-revenue"],
    queryFn: async () => {
      const res = await axiosSecure.get("contact-request");
      return res.data;
    },
  });

    const totalRevenue = contactreq.filter((req) => req.paymentId).length * 5;

  const isMale = biodata.filter((item) => item.biodataType === "Male").length;
  const isFemale = biodata.filter((item) => item.biodataType === "Female").length;
  const isPremium = biodata.filter((item) => item.isPremium).length;
  const totalBiodata = biodata.length;


  const pieData = [
    { name: "Total Biodata", value: totalBiodata },
    { name: "Male Biodata", value: isMale },
    { name: "Female Biodata", value: isFemale },
    { name: "Premium Biodata", value:   isPremium },
  ];

  return (
    <div className="max-w-7xl mx-auto bg-white/70 p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-2xl md:text-3xl text-purple-600 font-semibold mb-4 text-center gap-1 flex justify-center items-center">
        <BarChart2Icon size={30}></BarChart2Icon> Biodata Overview
      </h2>
      <PieChart width={700} height={300} className="mx-auto w-96 h-96">
        <Pie
          data={pieData}
          cx="50%"
          cy="50%"
          scale={2}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          label
          className="text-center text-lg font-semibold w-96 h-96 "
        >
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend scale={6} className="w-4xl flex justify-between" />
      </PieChart>

      <div className="text-center mt-4 flex justify-center items-center gap-2 text-lg">
        <GiMoneyStack size={30} /> <strong>Total Revenue:</strong> ${totalRevenue}
      </div>
    </div>
  );
};

export default DashboardPieChart;
