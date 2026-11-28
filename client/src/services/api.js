const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

export const login = (credentials) => request("/auth/login", { method: "POST", body: credentials });
export const register = (payload) => request("/auth/register", { method: "POST", body: payload });
export const getCompanies = () => request("/companies");
export const createCompany = (payload) => request("/companies", { method: "POST", body: payload });
export const getFeedback = () => request("/feedback");
export const createFeedback = (payload) => request("/feedback", { method: "POST", body: payload });
