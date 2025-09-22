import apiClient from "./axiosConfig";
import { User } from "../types/types";
import { AxiosError } from "axios";

export const authService = {
  fetchUser: async (): Promise<User | null> => {
    try {
      const { data } = await apiClient.get("/api/user");
      return { ...data, roles: data.roles ?? [] };
    } catch (error) {
      if (error instanceof AxiosError) {
        throw new Error(error.response?.data?.message || "Error fetching user.");
      }
      throw new Error("Unexpected error. Please try again.");
    }
  },

  login: async (email: string, password: string) => {
    await apiClient.get("/sanctum/csrf-cookie");
    const { data } = await apiClient.post("/api/login", { email, password });
    return { ...data.user, roles: data.user.roles ?? [] };
  },

  logout: async () => {
    await apiClient.post("/api/logout");
    window.location.href = "/login";
  },
};
