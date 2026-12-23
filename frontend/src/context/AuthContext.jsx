import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Check whether the browser already has a valid login cookie.
  useEffect(() => {
    const checkLogin = async () => {
      try {
        const response = await api.get("/auth/me");
        setUser(response.data.user);
      } catch {
        setUser(null);
      } finally {
        setCheckingAuth(false);
      }
    };
    checkLogin();
  }, []);

  const login = async (formData) => {
    const response = await api.post("/auth/login", formData);
    setUser(response.data.user);
    return response.data;
  };

  const signup = async (formData) => {
    const response = await api.post("/auth/signup", formData);
    setUser(response.data.user);
    return response.data;
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, checkingAuth, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);