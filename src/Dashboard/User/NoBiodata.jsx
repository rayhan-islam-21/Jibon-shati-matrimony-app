import { Link } from "react-router";

const NoBiodata = () => {
  return (
    <Link to="/dashboard/edit-biodata">
      <div className="flex flex-col h-screen bg-white/95 rounded-2xl items-center justify-center py-20">
        <svg
          className="w-24 h-24 text-gray-400 mb-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4v16m8-8H4"
          ></path>
        </svg>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          No Biodata Submitted Yet
        </h3>
        <p className="text-gray-500 max-w-xs text-center">
          It looks like you haven't submitted your biodata yet. Please add your
          information to get started.
        </p>
      </div>
    </Link>
  );
};

export default NoBiodata;
