"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  email: string;
  role: "student" | "admin" | "recruiter" | "alumni";
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: string) => Promise<void>;
  register: (email: string, password: string, name: string, role: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check localStorage for existing user
    const storedUser = localStorage.getItem("placementor_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, role: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    const userData: User = {
      email,
      role: role as "student" | "admin" | "recruiter" | "alumni",
      name: email.split("@")[0],
    };

    localStorage.setItem("placementor_user", JSON.stringify(userData));
    setUser(userData);

    // Redirect based on role
    const redirectMap = {
      student: "/student",
      admin: "/admin",
      recruiter: "/recruiter",
      alumni: "/alumni",
    };
    router.push(redirectMap[userData.role]);
  };

  const register = async (email: string, password: string, name: string, role: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    const userData: User = {
      email,
      role: role as "student" | "admin" | "recruiter" | "alumni",
      name,
    };

    localStorage.setItem("placementor_user", JSON.stringify(userData));
    setUser(userData);

    // Redirect based on role
    const redirectMap = {
      student: "/student",
      admin: "/admin",
      recruiter: "/recruiter",
      alumni: "/alumni",
    };
    router.push(redirectMap[userData.role]);
  };

  const logout = () => {
    localStorage.removeItem("placementor_user");
    setUser(null);
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
