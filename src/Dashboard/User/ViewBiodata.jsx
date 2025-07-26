import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import useAxiosSecret from "./../../Hooks/useAxiosSecret";
import toast, { Toaster } from "react-hot-toast";
import useAuth from "../../Hooks/useAuth";
import NoBiodata from "./NoBiodata";
import { BadgeCheck } from "lucide-react";

const ViewBiodata = () => {
  const axiosSecret = useAxiosSecret();
  const [showModal, setShowModal] = useState(false);

  const { user } = useAuth();

  // ✅ Fetch Biodata
  const { data: biodata, isLoading } = useQuery({
    queryKey: ["biodata",user],
    enabled : !!user.email,
    queryFn: async () => {
      const res = await axiosSecret.get(`/biodatas/${user.email}`);
      return res.data;
      
    },
    
  });

  const isPremium = biodata?.isPremium;

  const { mutate: requestPremium } = useMutation({
    mutationFn: async (email) => {
      return await axiosSecret.post(`/premium-request/${email}`, {
        email: user?.email,
        name: user?.displayName,
        biodataId: biodata?.biodataId,
        status: "pending",
      });
    },
    onSuccess: (data) => {
      toast.success(data.message || "Request sent to admin for approval!");
      setShowModal(false);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to send request");
    },
  });

  const { data: premiumUser = {}, refetch } = useQuery({
    queryKey: ["premium-request", user?.email],
    queryFn: async () => {
      const res = await axiosSecret.get(`/premium-request/${user?.email}`);
      return res.data;
    },
  });

  const requestSent = premiumUser[0]?.status === "pending";
  // const premiumUsers = premiumUser[0]?.status === "approved";

  refetch();

  if (isLoading)
    return (
      <p className="h-screen flex justify-center items-center">
        Loading biodata...
      </p>
    );
  if (!biodata || biodata.length === 0) {
    return <NoBiodata />;
  }

  return (
    <div className="max-w-4xl mx-auto py-6 md:p-8 bg-white shadow-lg rounded-3xl mt-12">
      <Toaster />

      <div className="flex flex-col px-4 md:flex-row md:justify-start md:items-center justify-center items-center biodatas-center gap-10">
        <img
          src={biodata.profileImage}
          alt="Profile"
          className="w-44 h-44 md:w-52 md:h-52 rounded-full object-cover shadow-lg  border-gradient-to-tr ring-4 ring-purple-500 from-purple-400 via-pink-500 to-red-500"
        />
        <div className="text-center  md:text-left space-y-3">
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-wide">
            {biodata.name}
          </h2>
          <div className="text-center md:text-left space-y-3">
            {isPremium && (
              <span className="flex items-center text-green-600 text-sm font-semibold">
                <BadgeCheck className="w-5 h-5" />
                Premium Member
              </span>
            )}
          </div>
          <p className="text-xl text-gray-700 font-medium">
            {biodata.biodataType} | Age: {biodata.age}
          </p>
          <p className="text-md text-gray-500 italic">
            Occupation: {biodata.occupation}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-10 mt-10 text-gray-700 text-base">
        {[
          {
            label: "Date of Birth",
            value: new Date(biodata.dob).toLocaleDateString(),
          },
          { label: "Height", value: biodata.height },
          { label: "Weight", value: `${biodata.weight} kg` },
          { label: "Race (Skin Color)", value: biodata.race },
          { label: "Father's Name", value: biodata.fatherName },
          { label: "Mother's Name", value: biodata.motherName },
          { label: "Permanent Division", value: biodata.permanentDivision },
          { label: "Present Division", value: biodata.presentDivision },
          { label: "Expected Partner Age", value: biodata.expectedPartnerAge },
          {
            label: "Expected Partner Height",
            value: biodata.expectedPartnerHeight,
          },
          {
            label: "Expected Partner Weight",
            value: biodata.expectedPartnerWeight,
          },
          { label: "Mobile Number", value: biodata.mobileNumber },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="flex flex-col md:flex-row md:biodatas-center gap-1 md:gap-3"
          >
            <span className="font-semibold text-gray-800 w-48 md:w-52">
              {label}:
            </span>
            <span className="text-gray-600">{value}</span>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        {isPremium ? (
          <div className="inline-flex items-center px-6 py-3 bg-green-100 text-green-800 font-semibold rounded-full shadow-sm">
            <BadgeCheck className="w-5 h-5 mr-2" />
            Premium Member
          </div>
        ) : requestSent ? (
          <button
            disabled
            className="inline-block bg-gradient-to-r cursor-not-allowed from-green-400 to-green-600 text-white font-bold px-8 py-3 rounded-full shadow-lg"
            aria-label="Request sent"
          >
            Request Already Sent to Admin
          </button>
        ) : (
          <button
            onClick={() => setShowModal(true)}
            className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:from-yellow-500 hover:to-yellow-700 focus:outline-none focus:ring-4 focus:ring-yellow-300 transition-transform transform hover:scale-105 active:scale-95 duration-300"
            aria-label="Make biodata premium"
          >
            Make Biodata Premium
          </button>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed h-screen items-center inset-0 bg-black/60 z-50 flex biodatas-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl text-center">
            <h3 className="text-2xl font-extrabold mb-5 text-gray-900">
              Confirm Premium Request
            </h3>
            <p className="text-gray-700 mb-8">
              Are you sure you want to request to make this biodata premium?
            </p>
            <div className="flex justify-center gap-6">
              <button
                onClick={() => requestPremium(biodata.email)}
                className="bg-green-600 hover:bg-green-700 focus:ring-green-400 focus:ring-4 text-white px-6 py-3 rounded-lg shadow-md font-semibold transition-colors duration-300"
                aria-label="Confirm premium request"
              >
                Yes
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="bg-red-600 hover:bg-red-700 focus:ring-red-400 focus:ring-4 text-white px-6 py-3 rounded-lg shadow-md font-semibold transition-colors duration-300"
                aria-label="Cancel premium request"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewBiodata;
