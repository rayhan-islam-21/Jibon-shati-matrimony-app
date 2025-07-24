import { Link } from "react-router";

const BiodataCard = ({ data }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={data.profileImage}
        alt="profile"
        className="h-68 w-full object-center object-cover"
      />
      <div className="p-4 space-y-2">
        <div className="text-sm text-gray-600">
          <span className="font-semibold">Biodata Id:</span> {data.biodataId}
        </div>
        <div className="text-sm text-gray-600">
          <span className="font-semibold">Type:</span> {data.biodataType}
        </div>
        <div className="text-sm text-gray-600">
          <span className="font-semibold"> Parmanent Division:</span> {data.permanentDivision}
        </div>
        <div className="text-sm text-gray-600">
          <span className="font-semibold">Age:</span> {data.age}
        </div>
        <div className="text-sm text-gray-600">
          <span className="font-semibold">Occupation:</span> {data.occupation}
        </div>

        <Link
          to={`/biodata/${data._id}`}
          className="inline-block mt-2 text-sm text-white bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md transition"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default BiodataCard;
