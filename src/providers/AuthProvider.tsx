import { useState, useEffect, ReactNode } from "react";
import { User } from "../types/types";
import { authService } from "../api/authService";
import { AuthContext } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  // Initialize user on app load (skip /login page)
  useEffect(() => {
    if (location.pathname === "/login") {
      setLoading(false);
      return;
    }

    const initializeUser = async () => {
      try {
        // Fetch current user, jika session valid
        const userData = await authService.fetchUser();
        setUser(userData);
      } catch (error) {
        setUser(null); // session tidak valid / belum login
      } finally {
        setLoading(false);
      }
    };

    initializeUser();
  }, [location.pathname]);

  // Login function
  const login = async (email: string, password: string) => {
    try {
      // Ambil CSRF cookie & login, authService sudah handle
      const userData = await authService.login(email, password);
      setUser(userData);

      // Setelah login berhasil, redirect ke halaman dashboard/home
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await authService.logout(); // akan redirect ke /login
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
