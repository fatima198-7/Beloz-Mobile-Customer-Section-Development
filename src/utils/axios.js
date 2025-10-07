import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://api.beloz.net",
});

// Add token automatically
axiosInstance.interceptors.request.use((config) => {
  const accessToken =
    localStorage.getItem("accessToken") ||
    sessionStorage.getItem("accessToken");

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});
