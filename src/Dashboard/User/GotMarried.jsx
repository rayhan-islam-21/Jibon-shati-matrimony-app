import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import { GiBigDiamondRing } from "react-icons/gi";
import { GiLoveLetter } from "react-icons/gi";
import { useQuery } from "@tanstack/react-query";
import StarRatingInput from "../../Components/Ratting";

// inside return:

const GotMarried = () => {
  const { register, handleSubmit, reset } = useForm();
  const [partnerGender, setPartnerGender] = useState("");
  const { user } = useAuth();
  const axiosSecure = useAxiosSecret();
  const navigate = useNavigate();
  const [rating, setRating] = useState(5); // default rating
  const { data: biodata = {}, isLoading } = useQuery({
    queryKey: ["biodatas", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/biodatas/${user?.email}`);
      return res.data;
    },
  });

  const { data: contactRequest = [], isPending } = useQuery({
    queryKey: ["conatct-request", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/contact-request/${user?.email}`);
      return res.data;
    },
  });

  const { data: married = [] } = useQuery({
    queryKey: ["married", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/success-stories/${user?.email}`);
      return res.data;
    },
  });

  const handlePartnerSelect = async (partnerId) => {
    console.log(partnerId)
  if (!partnerId) return;
  try {
    const res = await axiosSecure.get(`/biodatass/${partnerId}`);
    setPartnerGender(res.data?.biodataType || "");
  } catch (error) {
    console.error("Error fetching partner biodata:", error);
  }
};

console.log(partnerGender)

  const isAlreadyMarried = married[0]?.status === "approved";
  console.log(isAlreadyMarried);

  const approvedConatct = contactRequest.filter(
    (contact) => contact.status === "approved"
  );
  console.log(approvedConatct);

  const contactedBioId = approvedConatct.map((contact) => contact.biodataId);
  console.log(contactedBioId);

  const onSubmit = async (data) => {
    try {
      const storyData = {
        selfBiodataId: biodata.biodataId,
        partnerBiodataId: data.partnerBiodataId,
        selfGender : biodata.biodataType,
        PartnerGender : partnerGender,
        image: data.imageUrl,
        story: data.story,
        postedBy: user?.email,
        marriageDate: new Date().toISOString(),
        rating,
        status: "approved",
      };
      console.log(storyData);
      const postRes = await axiosSecure.post("/success-stories", storyData);
      if (postRes.data?.insertedId) {
        toast.success("Success story submitted!");
        reset();
        navigate("/dashboard");
      } else {
        toast.error("Submission failed.");
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || "Submission failed");
      }
      reset();
    }
  };

  return (
    <div className="max-w-3xl mx-auto select-none mt-10 p-8 rounded-2xl bg-gradient-to-br from-white via-sky-100 to-indigo-100 shadow-xl border border-indigo-200">
      <div className="text-center mb-6">
        <h2 className="md:text-4xl text-2xl flex items-center gap-1 justify-center font-bold text-indigo-600 mb-2">
          <GiBigDiamondRing /> Share Your Love Story
        </h2>
        <p className="text-gray-600 text-sm text-balance md:text-lg">
          Let the world know how you found your life partner through us.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Your Biodata ID
          </label>
          <input
            {...register("selfBiodataId", { required: true })}
            defaultValue={biodata.biodataId || ""}
            readOnly
            
            type="text"
            placeholder="e.g. 1234"
            className="w-full rounded-lg border cursor-not-allowed bg-gray-200 border-gray-300 focus:ring-2 focus:ring-gray-400 focus:outline-none p-3 shadow-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Partner's Biodata ID
          </label>
          <select
            {...register("partnerBiodataId", { required: true })}
             onChange={(e) => handlePartnerSelect(e.target.value)}
            defaultValue=""
            className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none p-3 shadow-sm"
          >
            {contactedBioId.length === 0 ? (
              <option value="" disabled>
                No approved contacts available-(please contact someone first & wait for approval)
              </option>
              ) : (
                <option value="" disabled>  
                Select Partner's Biodata ID
              </option>
              )}
            {contactedBioId.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Couple Image URL
          </label>
          <input
            {...register("imageUrl", { required: true })}
            type="text"
            placeholder="Paste direct image link"
            className={`w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none p-3 shadow-sm`}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Your Story
          </label>
          <textarea
            {...register("story", { required: true })}
            rows="5"
            placeholder="Share your beautiful journey..."
            className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none p-3 shadow-sm"
          ></textarea>
        </div>
        <div className=" flex items-center gap-4">
          <StarRatingInput rating={rating} setRating={setRating} />
        </div>

        <button
          type="submit"
          disabled={isAlreadyMarried}
          className={`w-full flex justify-center items-center gap-2 py-3 px-6 rounded-xl 
    ${
      isAlreadyMarried
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-indigo-600 hover:bg-indigo-700"
    } 
    text-white font-semibold text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 shadow-md`}
        >
          <GiLoveLetter size={24} className="animate-pulse" />
          {isAlreadyMarried ? "Already Submitted" : "Submit Your Story"}
        </button>
      </form>
    </div>
  );
};

export default GotMarried;
