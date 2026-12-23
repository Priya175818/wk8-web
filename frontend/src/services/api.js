import axios from "axios";

// withCredentials lets the browser send the HttpOnly login cookie.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://wk8-web.onrender.com/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;