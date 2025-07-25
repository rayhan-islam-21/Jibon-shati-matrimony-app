import { Filter } from 'lucide-react';
import React from 'react';

const Filters = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full bg-gradient-to-br from-white via-blue-50 to-purple-100 p-6 rounded-2xl shadow-lg border border-blue-100">
      <h2 className="text-2xl   flex items-center gap-1 font-semibold text-indigo-700 mb-6"> <Filter size={30}></Filter> Filter Biodatas</h2>

      {/* Age Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Age Range: <span className="font-semibold text-indigo-600">{filters.age}</span>
        </label>
        <input
          type="range"
          name="age"
          min="18"
          max="60"
          value={filters.age}
          onChange={handleChange}
          className="w-full accent-indigo-600 transition-all duration-300"
        />
        <div className="text-xs text-gray-500 mt-1 flex justify-between">
          <span>18</span>
          <span>60</span>
        </div>
      </div>

      {/* Biodata Type Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Biodata Type
        </label>
        <select
          name="biodataType"
          onChange={handleChange}
          value={filters.biodataType}
          className="w-full bg-white border border-indigo-200 rounded-lg px-4 py-2 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 hover:ring-2 hover:ring-indigo-300 transition-all"
        >
          <option value="">All</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      {/* Division Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Division
        </label>
        <select
          name="presentDivision"
          onChange={handleChange}
          value={filters.presentDivision}
          className="w-full bg-white border border-indigo-200 rounded-lg px-4 py-2 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 hover:ring-2 hover:ring-indigo-300 transition-all"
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
