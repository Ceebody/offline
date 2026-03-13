import React, { useState, useEffect, useMemo } from 'react';
import { fetchJobs } from '../services/jobApi';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import { MdErrorOutline } from 'react-icons/md';

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setLoading(true);
        // Default to get 50 jobs to make it faster or get all layout
        // Remotive api limit is 100 on default, getting all
        const data = await fetchJobs({ limit: 100 });
        setJobs(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch jobs. Please try again later.');
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  // Compute filter options dynamically
  const categories = useMemo(() => {
    const cats = jobs.map((job) => job.category).filter(Boolean);
    return [...new Set(cats)].sort();
  }, [jobs]);

  const jobTypes = useMemo(() => {
    const types = jobs.map((job) => job.job_type).filter(Boolean);
    return [...new Set(types)].sort();
  }, [jobs]);

  const locations = useMemo(() => {
    const locs = jobs.map((job) => job.candidate_required_location).filter(Boolean);
    return [...new Set(locs)].sort();
  }, [jobs]);

  // Filter jobs based on search term and selected filters
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchSearch = searchTerm === '' || 
        job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchCategory = selectedCategory === '' || job.category === selectedCategory;
      const matchType = selectedType === '' || job.job_type === selectedType;
      const matchLocation = selectedLocation === '' || job.candidate_required_location === selectedLocation;

      return matchSearch && matchCategory && matchType && matchLocation;
    });
  }, [jobs, searchTerm, selectedCategory, selectedType, selectedLocation]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Find Your Dream <span className="text-blue-600">Remote Job</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Discover thousands of remote opportunities from top companies worldwide. Work from anywhere, live everywhere.
        </p>
      </div>

      <div className="mb-10 w-full">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      <Filters 
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        jobTypes={jobTypes}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        locations={locations}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
      />

      <div className="mb-6 flex justify-between items-end">
        <h2 className="text-2xl font-bold text-gray-900">
          {loading ? 'Discovering opportunities...' : `Latest Jobs (${filteredJobs.length})`}
        </h2>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-500 font-medium">Fetching remote jobs...</p>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center flex flex-col items-center">
          <MdErrorOutline className="h-12 w-12 text-red-500 mb-3" />
          <h3 className="text-lg font-bold text-red-800 mb-2">Oops! Something went wrong</h3>
          <p className="text-red-600">{error}</p>
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-xl p-12 text-center shadow-sm">
          <div className="text-gray-400 mb-4 flex justify-center">
            <svg className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No jobs found</h3>
          <p className="text-gray-500">We couldn't find any jobs matching your current filters. Try adjusting your search criteria.</p>
          <button 
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('');
              setSelectedType('');
              setSelectedLocation('');
            }}
            className="mt-6 text-blue-600 font-medium hover:text-blue-800"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {filteredJobs.slice(0, 50).map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
      
      {!loading && !error && filteredJobs.length > 50 && (
        <div className="text-center mt-12 mb-8">
          <button className="bg-white hover:bg-gray-50 text-gray-800 font-semibold py-3 px-8 border border-gray-300 rounded-xl shadow-sm transition-colors duration-200">
            Show more jobs
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
