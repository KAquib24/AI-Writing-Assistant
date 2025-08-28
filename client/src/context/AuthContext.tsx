import React, { createContext, useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import axios from "axios";

interface User {
  id: string;
  email: string;
  token: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Axios setup with token
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on startup
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    
    if (token && userData) {
      const userObj = JSON.parse(userData);
      setUser({ ...userObj, token });
      // Set default auth header
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      const userData = { 
        id: res.data.id, 
        email: res.data.email, 
        token: res.data.token 
      };
      
      setUser(userData);
      localStorage.setItem("user", JSON.stringify({ id: userData.id, email: userData.email }));
      localStorage.setItem("token", userData.token);
      api.defaults.headers.common["Authorization"] = `Bearer ${userData.token}`;
    } catch (error: any) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const register = async (email: string, password: string) => {
    try {
      const res = await api.post("/auth/register", { email, password });
      const userData = { 
        id: res.data.id, 
        email: res.data.email, 
        token: res.data.token 
      };
      
      setUser(userData);
      localStorage.setItem("user", JSON.stringify({ id: userData.id, email: userData.email }));
      localStorage.setItem("token", userData.token);
      api.defaults.headers.common["Authorization"] = `Bearer ${userData.token}`;
    } catch (error: any) {
      console.error("Registration error:", error);
      throw error;
    }
  };

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
  }, []);

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      register, 
      logout, 
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Export the configured axios instance
export { api };