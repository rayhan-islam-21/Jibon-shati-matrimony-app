import { Link } from "react-router";

const BiodataCard = ({ profile }) => {
  return (
    <div
      key={profile?._id}
      className="bg-gradient-to-b from-purple-400  to-purple-600 border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg select-none transition-all duration-300 p-6 flex flex-col justify-between"
    >
      <img
        src={profile?.profileImage}
        alt="Profile"
        className="w-full ring ring-purple-200 h-60 md:h-68 object-cover rounded-lg drop-shadow-zinc-300   mb-4"
      />
      <div className="space-y-2 text-gray-700">
        <p className="text-lg font-semibold text-white">
          Biodata ID: {profile?.biodataId}
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="inline-block bg-indigo-100 text-black text-xs font-medium px-2 py-1 rounded-full">
            {profile?.biodataType}
          </span>
          <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
            {profile?.permanentDivision}
          </span>
        </div>
        <p className=" text-white">
          <span className="font-medium text-white">Age:</span> {profile?.age}
        </p>
        <p className="text-white">
          <span className="font-medium">Occupation:</span> {profile?.occupation}
        </p>
      </div>
      <Link
        to={`/biodata/${profile?._id}`}
        onClick={() => window.scrollTo(0, 0)}
        className="mt-5 text-center w-full cursor-pointer bg-gradient-to-l from-sky-500 to-sky-600 text-white py-2 rounded-lg font-medium hover:from-sky-600 hover:to-sky-400 transition duration-200"
      >
        View Profile
      </Link>
    </div>
  );
};

export default BiodataCard;
