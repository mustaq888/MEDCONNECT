export const BASE_URL = import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "http://localhost:8000/api/v1" : "/api/v1");
export const token = localStorage.getItem("token");
