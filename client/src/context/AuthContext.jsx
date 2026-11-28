import React, { createContext, useContext, useState } from "react";
import * as api from "../services/api.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const storedUser = JSON.parse(window.localStorage.getItem("authUser")) || null;
  const [user, setUser] = useState(storedUser);

  const login = async (credentials) => {
    const data = await api.login(credentials);
    const authUser = { ...data.user };
    window.localStorage.setItem("authUser", JSON.stringify(authUser));
    setUser(authUser);
    return authUser;
  };

  const register = async (payload) => {
    const data = await api.register(payload);
    const authUser = { ...data.user };
    window.localStorage.setItem("authUser", JSON.stringify(authUser));
    setUser(authUser);
    return authUser;
  };

  const logout = () => {
    window.localStorage.removeItem("authUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
