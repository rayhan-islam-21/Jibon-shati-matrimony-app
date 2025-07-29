import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import toast, { Toaster } from "react-hot-toast";
import { useQuery } from "@tanstack/react-query";

const divisions = [
  "Dhaka",
  "Chattagra",
  "Rangpur",
  "Barisal",
  "Khulna",
  "Mymensingh",
  "Sylhet",
];

const biodataTypes = ["Male", "Female"];
const heights = [
  "4'5\"",
  "4'6\"",
  "4'7\"",
  "4'8\"",
  "4'9\"",
  "5'0\"",
  "5'1\"",
  "5'2\"",
  "5'3\"",
  "5'4\"",
  "5'5\"",
  "5'6\"",
  "5'7\"",
  "5'8\"",
  "5'9\"",
  "6'0\"",
  "6'1\"",
  "6'2\"",
  "6'3\"",
  "6'4\"",
  "6'5\"",
];
const occupations = ["Student", "Job", "Housewife"];
const races = ["Fair", "Medium", "Dark"];
const weights = Array.from({ length: 61 }, (_, i) => 40 + i); // 40–100

const EditBiodataForm = () => {
  const { user } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm();
  const axiosSecret = useAxiosSecret();
  const [dob, setDob] = useState(null);

  const { data: biodataExist = {}, refetch } = useQuery({
    queryKey: ["biodataExists", user?.email],
    queryFn: async () => {
      const res = await axiosSecret.get(`/biodatas/${user?.email}`);
      return res.data;
    },
  });

  useEffect(() => {
    if (biodataExist && biodataExist.name) {
      reset({
        name: biodataExist.name,
        age: biodataExist.age,
        weight: biodataExist.weight,
        height: biodataExist.height,
        occupation: biodataExist.occupation,
        race: biodataExist.race,
        fatherName: biodataExist.fatherName,
        motherName: biodataExist.motherName,
        permanentDivision: biodataExist.permanentDivision,
        presentDivision: biodataExist.presentDivision,
        expectedPartnerHeight: biodataExist.expectedPartnerHeight,
        expectedPartnerAge: biodataExist.expectedPartnerAge,
        expectedPartnerWeight: biodataExist.expectedPartnerWeight,
        email: biodataExist.email,
        mobileNumber: biodataExist.mobileNumber,
        biodataType: biodataExist.biodataType,
        profileImage: biodataExist.profileImage,
      });

      // If dob is saved as a string, convert to Date object
      setDob(new Date(biodataExist.dob));
    }
  }, [biodataExist, reset]);

  const handleFormSubmit = async (data) => {
    const fullData = {
      ...data,
      dob,
      age: Number(data.age),
      weight: Number(data.weight),
      expectedPartnerAge: Number(data.expectedPartnerAge),
      expectedPartnerWeight: Number(data.expectedPartnerWeight),
    };

    try {
      if (biodataExist && biodataExist._id) {
        // ✅ If biodata exists, update it
        await axiosSecret.patch(`/biodata/${biodataExist._id}`, fullData);
        toast.success("Biodata successfully updated");
      } else {
        // 🆕 If not exists, create new
        await axiosSecret.post("/biodatas", fullData);
        toast.success("Biodata successfully created");
      }
      refetch();
      reset();
      setDob(null);
    } catch (err) {
      console.error(err);
      toast.error("Failed to save biodata");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 bg-white rounded-xl shadow-lg">
      <Toaster></Toaster>
      <h2 className="text-3xl font-bold text-center text-purple-700 mb-8">
        Edit Your Biodata
      </h2>

      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="grid grid-cols-1 p-4 md:grid-cols-2 gap-6"
      >
        {/* Biodata Type */}
        <div>
          <label className="block mb-1 font-semibold">Biodata Type</label>
          <select
            {...register("biodataType", { required: true })}
            className="input-field"
          >
            <option value="">Select</option>
            {biodataTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.biodataType && (
            <p className="text-sm text-red-500">Required</p>
          )}
        </div>

        {/* Name */}
        <div>
          <label className="block mb-1 font-semibold">Name</label>
          <input
            type="text"
            {...register("name", { required: true })}
            defaultValue={user?.displayName}
            className="input-field"
          />
          {errors.name && <p className="text-sm text-red-500">Required</p>}
        </div>

        <div>
          <label className="block mb-1 font-semibold">Profile Image URL</label>
          <input
            type="text"
            {...register("profileImage", { required: true })}
            defaultValue={user?.photoURL}
            className="input-field"
          />
          {errors.profileImage && (
            <p className="text-sm text-red-500">Required</p>
          )}
        </div>
        {/* Date Picker */}
        <div>
          <label className="block mb-1 font-semibold">Date of Birth</label>
          <Controller
            control={control}
            name="dob"
            render={() => (
              <DatePicker
                selected={dob}
                onChange={(date) => setDob(date)}
                dateFormat="yyyy-MM-dd"
                className="input-field"
                placeholderText="Select date"
              />
            )}
          />
          {!dob && <p className="text-sm text-red-500">Required</p>}
        </div>

        {/* Height */}
        <div>
          <label className="block mb-1 font-semibold">Height</label>
          <select
            {...register("height", { required: true })}
            className="input-field"
          >
            <option value="">Select Height</option>
            {heights.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
          {errors.height && <p className="text-sm text-red-500">Required</p>}
        </div>

        {/* Weight (SELECT) */}
        <div>
          <label className="block mb-1 font-semibold">Weight (kg)</label>
          <select
            {...register("weight", { required: true })}
            className="input-field"
          >
            <option value="">Select Weight</option>
            {weights.map((w) => (
              <option key={w} value={w}>
                {w} kg
              </option>
            ))}
          </select>
          {errors.weight && <p className="text-sm text-red-500">Required</p>}
        </div>

        {/* Age */}
        <div>
          <label className="block mb-1 font-semibold">Age</label>
          <input
            type="number"
            {...register("age", { required: true, min: 18, max: 100 })}
            className="input-field"
          />
          {errors.age && <p className="text-sm text-red-500">18–100 only</p>}
        </div>

        {/* Occupation */}
        <div>
          <label className="block mb-1 font-semibold">Occupation</label>
          <select
            {...register("occupation", { required: true })}
            className="input-field"
          >
            <option value="">Select</option>
            {occupations.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        {/* Race */}
        <div>
          <label className="block mb-1 font-semibold">Race (Skin Color)</label>
          <select
            {...register("race", { required: true })}
            className="input-field"
          >
            <option value="">Select</option>
            {races.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Father & Mother Name */}
        <div>
          <label className="block mb-1 font-semibold">Father's Name</label>
          <input
            type="text"
            {...register("fatherName")}
            className="input-field"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Mother's Name</label>
          <input
            type="text"
            {...register("motherName")}
            className="input-field"
          />
        </div>

        {/* Permanent Division */}
        <div>
          <label className="block mb-1 font-semibold">Permanent Division</label>
          <select
            {...register("permanentDivision", { required: true })}
            className="input-field"
          >
            <option value="">Select</option>
            {divisions.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Present Division */}
        <div>
          <label className="block mb-1 font-semibold">Present Division</label>
          <select
            {...register("presentDivision", { required: true })}
            className="input-field"
          >
            <option value="">Select</option>
            {divisions.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Expected Partner Info */}
        <div>
          <label className="block mb-1 font-semibold">
            Expected Partner Age
          </label>
          <input
            type="number"
            {...register("expectedPartnerAge", { required: true })}
            className="input-field"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">
            Expected Partner Height
          </label>
          <select
            {...register("expectedPartnerHeight", { required: true })}
            className="input-field"
          >
            <option value="">Select</option>
            {heights.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
        </div>

        {/* Expected Partner Weight (SELECT) */}
        <div>
          <label className="block mb-1 font-semibold">
            Expected Partner Weight (kg)
          </label>
          <select
            {...register("expectedPartnerWeight", { required: true })}
            className="input-field"
          >
            <option value="">Select Weight</option>
            {weights.map((w) => (
              <option key={w} value={w}>
                {w} kg
              </option>
            ))}
          </select>
        </div>

        {/* Email & Mobile */}
        <div>
          <label className="block mb-1 font-semibold">Contact Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            value={user?.email}
            readOnly
            className="input-field bg-gray-100 cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Mobile Number</label>
          <input
            type="text"
            {...register("mobileNumber", {
              required: true,
              maxLength: 11,
              minLength: 11,
            })}
            className="input-field"
            max={11}
          />
          {errors.mobileNumber && (
            <p className="text-sm text-red-500">Required</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-purple-700 transition-all"
          >
            Save And Publish Now
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBiodataForm;
