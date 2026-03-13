import React from 'react';
import { MdLocationOn, MdAttachMoney, MdBusiness, MdCategory, MdAccessTime } from 'react-icons/md';
import { formatDistanceToNow } from 'date-fns';

const JobCard = ({ job }) => {
  // Format the publication date securely
  let timeAgo = '';
  try {
    const date = new Date(job.publication_date);
    timeAgo = formatDistanceToNow(date, { addSuffix: true });
  } catch (error) {
    timeAgo = job.publication_date;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col h-full group">
      <div className="p-6 flex-grow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            {job.company_logo ? (
              <img 
                src={job.company_logo} 
                alt={`${job.company_name} logo`} 
                className="w-12 h-12 object-contain rounded bg-gray-50 p-1"
                onError={(e) => { e.target.style.display = 'none' }}
              />
            ) : (
              <div className="w-12 h-12 rounded bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xl">
                {job.company_name.charAt(0)}
              </div>
            )}
            <div>
              <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                {job.title}
              </h3>
              <div className="flex items-center text-gray-500 text-sm mt-1">
                <MdBusiness className="mr-1" />
                <span className="line-clamp-1">{job.company_name}</span>
              </div>
            </div>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {job.job_type || 'Full Time'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-center text-gray-600 text-sm">
            <MdLocationOn className="text-gray-400 mr-2 flex-shrink-0" />
            <span className="truncate">{job.candidate_required_location || 'Worldwide'}</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <MdCategory className="text-gray-400 mr-2 flex-shrink-0" />
            <span className="truncate">{job.category}</span>
          </div>
          {job.salary && (
            <div className="flex items-center text-gray-600 text-sm col-span-2">
              <MdAttachMoney className="text-gray-400 mr-2 flex-shrink-0" />
              <span className="truncate font-medium text-gray-800">{job.salary}</span>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between mt-auto">
        <div className="flex items-center text-xs text-gray-500">
          <MdAccessTime className="mr-1" />
          {timeAgo}
        </div>
        <a 
          href={job.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Apply Now
        </a>
      </div>
    </div>
  );
};

export default JobCard;
