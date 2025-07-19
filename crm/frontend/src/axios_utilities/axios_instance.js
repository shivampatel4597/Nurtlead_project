import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,
  withCredentials: true // Needed for sending HttpOnly cookies
});

// Optional: Add request interceptor if needed
axiosInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor for handling token refresh
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
   console.log(originalRequest)
    console.warn("❌ Axios error intercepted:", error?.response?.status, originalRequest.url);

    const isRefreshEndpoint = originalRequest.url.includes("/auth/refresh");

    if (error.response?.status === 401 && !originalRequest._retry && !isRefreshEndpoint) {
      console.log("🔄 Trying to refresh token...");

      originalRequest._retry = true;

      try {
        const res = await axiosInstance.post("/auth/refresh");
        console.log("✅ Token refreshed successfully");

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error("⛔ Refresh failed, redirecting to login:", refreshError?.response?.data);
      //  window.location.href = "/signin"; // Update to your actual login path
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);


export default axiosInstance;
