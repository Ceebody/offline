import React from 'react';

const Filters = ({ categories, selectedCategory, setSelectedCategory, jobTypes, selectedType, setSelectedType, locations, selectedLocation, setSelectedLocation }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 mb-8">
      <div className="flex-1">
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <select
          id="category"
          className="block w-full rounded-lg border-gray-300 py-2.5 pl-3 pr-10 text-gray-900 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm outline-none transition-colors border"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
        <select
          id="type"
          className="block w-full rounded-lg border-gray-300 py-2.5 pl-3 pr-10 text-gray-900 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm outline-none transition-colors border"
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          <option value="">All Job Types</option>
          {jobTypes.map((type, idx) => (
            <option key={idx} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Region</label>
        <select
          id="location"
          className="block w-full rounded-lg border-gray-300 py-2.5 pl-3 pr-10 text-gray-900 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm outline-none transition-colors border"
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
        >
          <option value="">Worldwide</option>
          {locations.map((loc, idx) => (
            <option key={idx} value={loc}>{loc}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filters;
