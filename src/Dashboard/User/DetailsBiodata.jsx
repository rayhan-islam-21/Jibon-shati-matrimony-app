import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import { BadgeCheck, User, Heart, PhoneCall } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import useAuth from "../../Hooks/useAuth";

const DetailsBiodata = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecret();
  const { user } = useAuth();

  const { data: currentUserBio = {}, isLoading } = useQuery({
    queryKey: ["biodatas", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/biodatas/${user?.email}`);
      return res.data;
    },
  });

  const premiumUser = currentUserBio?.isPremium;

  const { data: contact = {}, isPending: isContactpending } = useQuery({
    queryKey: ["contact", id],
    enabled: !!user?.email && !!id,
    queryFn: async () => {
      const res = await axiosSecure.get(`/contact-request/approve/${id}`);
      return res.data;
    },
  });

  const { data: contactsRequest = [] } = useQuery({
    queryKey: ["contact", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/contact-request/${user?.email}`);
      return res.data;
    },
  });

  const {
    data: biodata = {},
    isError,
    error,
    isPending,
  } = useQuery({
    queryKey: ["biodata", id],
    enabled: !!user?.email && !!id,

    queryFn: async () => {
      const res = await axiosSecure.get(`biodata/${id}`);
      return res.data;
    },
  });

  const handleRequestContact = () => {
    navigate(`/checkout/${biodata._id}`);
  };

  // ✅ Fetch current user's favourites to prevent duplicates
  const { data: favourites = [], refetch: refetchFavourites } = useQuery({
    queryKey: ["favourites", user?.email],

    queryFn: async () => {
      const res = await axiosSecure.get(`/favourites/${user?.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });
  if (isPending) {
    return (
      <p className="text-center text-lg h-screen justify-center flex items-center">
        Loading biodata...
      </p>
    );
  }
  const isPageLoading = isPending || isLoading || isContactpending;

  if (isPageLoading) {
    return (
      <p className="text-center text-lg h-screen justify-center flex items-center">
        Loading biodata...
      </p>
    );
  }

  const {
    name,
    profileImage,
    height,
    weight,
    age,
    occupation,
    race,
    fatherName,
    motherName,
    permanentDivision,
    presentDivision,
    expectedPartnerAge,
    expectedPartnerHeight,
    expectedPartnerWeight,
    dob,
    mobileNumber,
    email,
    _id,
    isPremium,
    biodataId,
  } = biodata;

  const formattedDob = new Date(dob).toLocaleDateString();

  // ✅ Prevent duplicate add
  const isAlreadyFavourite = favourites?.some(
    (fav) => fav.biodataId === biodataId
  );
  const isPaymentDone = contactsRequest?.some(
    (req) => req.biodataId === biodataId
  );

  const handleAddToFavourites = async () => {
    if (isAlreadyFavourite) {
      toast.error("Already added to Favourites.");
      return;
    }

    const favouriteData = {
      biodataId: biodataId,
      name,
      userEmail: user?.email,
      occupation,
      permanentAddress: permanentDivision,
    };

    try {
      await axiosSecure.post("/favourites", favouriteData);
      toast.success("Added to Favourites!");
      refetchFavourites(); // refresh favourites
    } catch (err) {
      toast.error("Failed to add. Try again.");
    }
  };

  // const isPremiumUser = user?.role === "premium";

  return (
    <div className="max-w-5xl mx-auto mt-10 mb-16 p-6 rounded-3xl bg-white shadow-xl border border-gray-200">
      {/* Header */}
      <Toaster />
      <div className="flex flex-col md:flex-row items-center gap-8">
        <img
          src={profileImage}
          alt="Profile"
          className="w-44 h-44 rounded-full object-cover border-4 border-indigo-400 shadow-lg"
        />
        <div>
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <User className="text-indigo-600" />
            {name || "No Name"}{" "}
            <span className="text-gray-500 text-xl">#{biodataId}</span>
          </h2>
          <p className="text-lg text-gray-600 mt-1 flex items-center">
            <BadgeCheck className="inline w-5 h-5 text-green-500 mr-1" />
            {biodata?.biodataType}
          </p>
          {isPremium && (
            <p className="text-sm text-yellow-500 font-semibold mt-1">
              🌟 Premium Member
            </p>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 mt-6">
        <button
          onClick={handleAddToFavourites}
          disabled={isAlreadyFavourite || user?.email === email}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
            isAlreadyFavourite || user?.email === email
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-pink-100 hover:bg-pink-200 text-pink-700"
          }`}
        >
          <Heart className="w-5 h-5" />
          {isAlreadyFavourite || user?.email === email
            ? user?.email === email
              ? "Yourself"
              : "Already in Favourites"
            : "Add to Favourites"}
        </button>

        {/* ✅ Only show request contact button if user is NOT premium */}
        {!premiumUser && (
          <button
            onClick={handleRequestContact}
            disabled={isPaymentDone || user?.email === email}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              isPaymentDone || user?.email === email
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-indigo-100 hover:bg-indigo-200 text-indigo-700"
            }`}
          >
            <PhoneCall className="w-5 h-5" />
            {user?.email === email
              ? "Yourself"
              : isPaymentDone
              ? "Contact Requested"
              : "Request Contact Info"}
          </button>
        )}
      </div>

      {/* Info Sections */}
      <div className="mt-10 space-y-8">
        <Section title="🧍 Personal Information">
          <Info label="Age" value={age} />
          <Info label="Gender" value={biodata?.biodataType} />
          <Info label="Height" value={height} />
          <Info label="Weight" value={weight + " Kg"} />
          <Info label="Date of Birth" value={formattedDob} />
          <Info label="Race" value={race} />
          <Info label="Occupation" value={occupation} />
        </Section>

        <Section title="👨‍👩‍👧 Family Information">
          <Info label="Father's Name" value={fatherName} />
          <Info label="Mother's Name" value={motherName} />
        </Section>

        <Section title="📍 Location">
          <Info label="Present Division" value={presentDivision} />
          <Info label="Permanent Division" value={permanentDivision} />
        </Section>

        <Section title="❤️ Partner Preferences">
          <Info label="Expected Partner Age" value={expectedPartnerAge} />
          <Info label="Expected Partner Height" value={expectedPartnerHeight} />
          <Info
            label="Expected Partner Weight"
            value={expectedPartnerWeight + " Kg"}
          />
        </Section>

        <Section title="📞 Contact Info">
          {premiumUser ? (
            <>
              <Info label="Phone" value={mobileNumber} />
              <Info label="Email" value={email} />
            </>
          ) : (
            <div className="text-center text-sm italic text-red-500">
              Contact information is only available for premium members.
            </div>
          )}
        </Section>
      </div>
    </div>
  );
};

const Section = ({ title, children }) => (
  <div>
    <h3 className="text-xl font-semibold text-indigo-700 border-b pb-1 mb-4">
      {title}
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
  </div>
);

const Info = ({ label, value }) => (
  <p className="text-gray-700">
    <span className="font-medium">{label}:</span> {value || "N/A"}
  </p>
);

export default DetailsBiodata;
