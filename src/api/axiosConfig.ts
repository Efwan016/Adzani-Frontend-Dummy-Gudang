import axios from "axios";
import Cookies from "js-cookie";

const apiClient = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

const csrfClient = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true,
});

// Interceptor global
apiClient.interceptors.request.use(async (config) => {
  if (config.url?.includes("/login") || config.url?.includes("/register")) {
    await csrfClient.get("/sanctum/csrf-cookie");
  }

  const csrfToken = Cookies.get("XSRF-TOKEN");
  if (csrfToken) {
    config.headers["X-XSRF-TOKEN"] = csrfToken;
  }

  return config;
});

export default apiClient;
