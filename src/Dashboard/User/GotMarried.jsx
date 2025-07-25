import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecret from "../../Hooks/useAxiosSecret";

const GotMarried = () => {
  const { register, handleSubmit, reset } = useForm();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecret();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const storyData = {
        selfBiodataId: data.selfBiodataId,
        partnerBiodataId: data.partnerBiodataId,
        image: data.imageUrl, // Use the image URL input
        story: data.story,
        postedBy: user?.email,
        marriageDate: new Date().toISOString(),
        stars: 5,
        status: "approved", // or "pending" if you want admin review
      };

      const postRes = await axiosSecure.post("/success-stories", storyData);
      if (postRes.data?.insertedId) {
        toast.success("Success story submitted!");
        reset();
        navigate("/dashboard");
      } else {
        toast.error("Submission failed.");
      }
    } catch (error) {
      toast.error("Something went wrong.");
      console.error(error);
    }
  };

  return (
    <div className="max-w-3xl h-[650px] mx-auto bg-white shadow-md p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Share Your Success Story 💍</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Your Biodata ID</label>
          <input
            {...register("selfBiodataId", { required: true })}
            type="text"
            placeholder="e.g. 1234"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Partner's Biodata ID</label>
          <input
            {...register("partnerBiodataId", { required: true })}
            type="text"
            placeholder="e.g. 5678"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Couple Image URL</label>
          <input
            {...register("imageUrl", { required: true })}
            type="url"
            placeholder="Paste direct image link"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Your Story</label>
          <textarea
            {...register("story", { required: true })}
            rows="4"
            placeholder="Share your experience using this website..."
            className="textarea textarea-bordered w-full"
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Submit Success Story 💌
        </button>
      </form>
    </div>
  );
};

export default GotMarried;
