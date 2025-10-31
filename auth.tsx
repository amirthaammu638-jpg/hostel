// /lib/Auth.tsx
// Handles login, signup, logout, and session check via Node.js backend

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

const API_BASE = "http://localhost:5000/api/auth";

/**
 * ✅ Register a new user
 */
export async function registerUser(name: string, email: string, password: string) {
  try {
    const res = await fetch(`${API_BASE}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
      credentials: "include",
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed");
    return data;
  } catch (err) {
    console.error("Register Error:", err);
    throw err;
  }
}

/**
 * ✅ Login existing user
 */
export async function loginUser(email: string, password: string) {
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");
    return data;
  } catch (err) {
    console.error("Login Error:", err);
    throw err;
  }
}

/**
 * ✅ Check if user is authenticated
 */
export async function checkAuth(): Promise<{ success: boolean; user?: User }> {
  try {
    const res = await fetch(`${API_BASE}/check`, {
      method: "GET",
      credentials: "include",
    });

    const data = await res.json();
    if (!res.ok) return { success: false };
    return data;
  } catch (err) {
    console.error("Auth Check Error:", err);
    return { success: false };
  }
}

/**
 * ✅ Logout user
 */
export async function logoutUser() {
  try {
    const res = await fetch(`${API_BASE}/logout`, {
      method: "POST",
      credentials: "include",
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Logout failed");
    return data;
  } catch (err) {
    console.error("Logout Error:", err);
    throw err;
  }
}

// ----------------------
// ✅ Auth Context (Frontend Side)
// ----------------------
import React, { createContext, useContext, useState, useEffect } from "react";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const res = await checkAuth();
      if (res.success && res.user) setUser(res.user);
      setLoading(false);
    })();
  }, []);

  const login = async (email: string, password: string) => {
    const data = await loginUser(email, password);
    if (data.user) setUser(data.user);
  };

  const register = async (name: string, email: string, password: string) => {
    const data = await registerUser(name, email, password);
    if (data.user) setUser(data.user);
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
