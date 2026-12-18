import api from "./api";

export const login = (credentials) =>
  api.post("/api/auth/login", {
    email: credentials.email || credentials.username,
    password: credentials.password,
  });
export const register = (userData) => api.post("/api/auth/register", userData);
