import axios from "axios";

/**
 * Vectova API Client
 *
 * Configured using NEXT_PUBLIC_API_BASE_URL.
 * NOTE: Environment variables prefixed with NEXT_PUBLIC_ are exposed to client-side
 * browser code and must NEVER contain sensitive secrets, keys, or credentials.
 */
const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api";

const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
