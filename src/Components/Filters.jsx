import React from 'react';

const Filters = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full p-6 bg-white border border-black/10 rounded-xl">
      <h2 className="text-2xl font-bold text-gray-700 mb-6">Filters</h2>

      {/* Age Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Age Range: <span className="font-semibold text-blue-600">{filters.age}</span>
        </label>
        <input
          type="range"
          name="age"
          min="18"
          max="60"
          value={filters.age}
          onChange={handleChange}
          className="w-full accent-blue-500"
        />
      </div>

      {/* Biodata Type Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Biodata Type:
        </label>
        <select
          name="biodataType"
          onChange={handleChange}
          value={filters.biodataType}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      {/* Division Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Division:
        </label>
        <select
          name="presentDivision"
          onChange={handleChange}
          value={filters.presentDivision}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All</option>
          {[
            'Dhaka',
            'Chattagra',
            'Rangpur',
            'Barisal',
            'Khulna',
            'Mymensingh',
            'Sylhet',
          ].map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filters;
