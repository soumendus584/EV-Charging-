// Determine API URL based on environment
const getAPIUrl = () => {
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  
  // Local development
  if (window.location.localhost || window.location.hostname === 'localhost') {
    return "http://localhost:5000";
  }
  
  // Production - use relative path for API calls if backend is on same domain
  // OR set REACT_APP_API_URL environment variable
  return window.location.origin;
};

export const API_URL = getAPIUrl();
