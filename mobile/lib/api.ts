import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthResponse, Task, CreateTaskInput, UpdateTaskInput } from "../types";

// Change this to your machine's IP when testing on a physical device
const API_URL = "http://10.0.2.2:5000"; // Android emulator default
// const API_URL = "http://localhost:5000"; // iOS simulator
// const API_URL = "http://192.168.x.x:5000"; // Physical device (use your LAN IP)

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach token to every request
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authApi = {
  signup: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/signup", { name, email, password });
    await AsyncStorage.setItem("token", data.token);
    await AsyncStorage.setItem("user", JSON.stringify(data.user));
    return data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/login", { email, password });
    await AsyncStorage.setItem("token", data.token);
    await AsyncStorage.setItem("user", JSON.stringify(data.user));
    return data;
  },

  logout: async (): Promise<void> => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
  },

  getStoredUser: async (): Promise<AuthResponse["user"] | null> => {
    const user = await AsyncStorage.getItem("user");
    const token = await AsyncStorage.getItem("token");
    if (user && token) return JSON.parse(user);
    return null;
  },
};

// Tasks API
export const tasksApi = {
  getAll: async (): Promise<Task[]> => {
    const { data } = await api.get<Task[]>("/tasks");
    return data;
  },

  create: async (input: CreateTaskInput): Promise<Task> => {
    const { data } = await api.post<Task>("/tasks", input);
    return data;
  },

  update: async (id: string, input: UpdateTaskInput): Promise<Task> => {
    const { data } = await api.patch<Task>(`/tasks/${id}`, input);
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};
