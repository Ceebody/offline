import axios from 'axios';

const API_URL = 'https://remotive.com/api/remote-jobs';

export const fetchJobs = async (params = {}) => {
  try {
    const response = await axios.get(API_URL, { params });
    // Remotive API returns jobs in response.data.jobs
    return response.data.jobs;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
};
