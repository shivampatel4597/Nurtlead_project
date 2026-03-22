import axios from 'axios';

// Support runtime env first, fallback to build-time env
const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

const axiosInstance = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  withCredentials: true, // Needed for sending HttpOnly cookies
});

// Optional: Add request interceptor
axiosInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor for token refresh
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    console.warn(
      "❌ Axios error intercepted:",
      error?.response?.status,
      originalRequest.url
    );

    const isRefreshEndpoint = originalRequest.url.includes("/auth/refresh");

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isRefreshEndpoint
    ) {
      originalRequest._retry = true;

      try {
        await axiosInstance.post("/auth/refresh");
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error(
          "⛔ Refresh failed, redirecting to login:",
          refreshError?.response?.data
        );
        // window.location.href = "/signin"; // Update to your actual login path
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  } 
);

export default axiosInstance;
