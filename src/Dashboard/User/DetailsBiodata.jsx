import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import { BadgeCheck, User } from "lucide-react";

const DetailsBiodata = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecret();

  const fetchBiodataById = async (id) => {
    const res = await axiosSecure.get(`biodata/${id}`);
    return res.data;
  };

  const {
    data: biodata,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["biodata", id],
    queryFn: () => fetchBiodataById(id),
    enabled: !!id,
  });

  if (isLoading) return <p className="text-center text-lg mt-10">Loading biodata...</p>;
  if (isError) return <p className="text-center text-red-500 mt-10">Error: {error.message}</p>;

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 rounded-2xl bg-white shadow-xl border border-gray-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <img
          src={biodata?.profileImage}
          alt="Profile"
          className="w-48 h-48 rounded-full object-cover border-4 border-indigo-400 shadow"
        />
        <div>
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <User className="text-indigo-600" /> Biodata #{biodata._id?.slice(-5)}
          </h2>
          <p className="text-lg text-gray-600 mt-2">
            <BadgeCheck className="inline w-5 h-5 text-green-500 mr-1" />
            {biodata.biodataType}
          </p>
        </div>
      </div>

      {/* Info Section */}
      <div className="mt-8">
        <Section title="Personal Information">
          <Info label="Age" value={biodata.age} />
          <Info label="Height" value={biodata.height} />
          <Info label="Weight" value={biodata.weight} />
          <Info label="Date of Birth" value={biodata.dateOfBirth} />
          <Info label="Gender" value={biodata.gender} />
          <Info label="Marital Status" value={biodata.maritalStatus} />
          <Info label="Nationality" value={biodata.nationality} />
          <Info label="Religion" value={biodata.religion} />
        </Section>

        <Section title="Family Details">
          <Info label="Father's Name" value={biodata.fatherName} />
          <Info label="Mother's Name" value={biodata.motherName} />
          <Info label="Number of Siblings" value={biodata.siblings} />
        </Section>

        <Section title="Location">
          <Info label="Present Division" value={biodata.presentDivision} />
          <Info label="Permanent Division" value={biodata.permanentDivision} />
        </Section>

        <Section title="Education & Career">
          <Info label="Occupation" value={biodata.occupation} />
          <Info label="Education" value={biodata.education} />
          <Info label="Income" value={biodata.monthlyIncome} />
        </Section>

        <Section title="Additional Information">
          <Info label="Hobbies" value={biodata.hobbies} />
          <Info label="Expectations" value={biodata.partnerExpectation} />
        </Section>

        <div className="mt-10 text-center text-sm italic text-gray-500">
          Contact information is only available for premium members.
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, children }) => (
  <div className="mb-6">
    <h3 className="text-xl font-semibold text-indigo-700 border-b pb-1 mb-3">{title}</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
  </div>
);

const Info = ({ label, value }) => (
  <p className="text-gray-700">
    <span className="font-medium">{label}:</span> {value || "N/A"}
  </p>
);

export default DetailsBiodata;
