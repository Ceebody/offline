import React from 'react';
import { MdWorkOutline } from 'react-icons/md';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <MdWorkOutline className="h-6 w-6" />
            </div>
            <span className="font-bold text-xl text-gray-900 tracking-tight">
              Remote<span className="text-blue-600">Jobs</span>
            </span>
          </div>
          <div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm">
              Post a Job
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
