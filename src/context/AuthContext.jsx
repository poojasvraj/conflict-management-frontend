import { createContext, useContext, useMemo, useState } from "react";
import { login as loginRequest, register as registerRequest } from "../services/authService";

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem("crdus_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [loading] = useState(false);

  async function signIn(credentials) {
    const response = await loginRequest(credentials);
    const data = response.data || {};
    if (!data.token) throw new Error("The login response did not contain a JWT token.");
    const tokenType = data.tokenType || "Bearer";
    const nextUser = {
      username: data.username || credentials.username || credentials.email || "User",
      role: String(data.role || "USER").replace(/^ROLE_/, "").toUpperCase(),
    };
    localStorage.setItem("crdus_token", data.token);
    localStorage.setItem("crdus_token_type", tokenType);
    localStorage.setItem("crdus_user", JSON.stringify(nextUser));
    setUser(nextUser);
    return nextUser;
  }

  async function signUp(userData) {
    return registerRequest(userData);
  }

  function signOut() {
    localStorage.removeItem("crdus_token");
    localStorage.removeItem("crdus_token_type");
    localStorage.removeItem("crdus_user");
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, signIn, signUp, signOut }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider");
  return value;
}
