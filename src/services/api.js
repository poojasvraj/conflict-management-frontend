import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8082",
  headers: { "Content-Type": "application/json" },
  timeout: 90000, // the free Render backend can take over a minute to wake up
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("crdus_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function getApiErrorMessage(error) {
  const data = error?.response?.data;
  if (typeof data === "string" && data.trim()) return data;
  return data?.message || data?.error || error?.message || "Something went wrong. Please try again.";
}

export default api;
