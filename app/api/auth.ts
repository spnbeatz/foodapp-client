import api from "./client";
import { LoginData, RegisterData } from "@/types/auth";

export const login = async (data: LoginData) => {
    const response = await api.post('/auth/login', data);
    return response.data; // token: ...
}

export const register = async (data: RegisterData) => {
    const formData = toFormData(data);
    const response = await api.post('/auth/register', formData, {
        headers: { "Content-Type": "multipart/form-data"}
    });
    return response.data; //user: ..
}

export const toFormData = (data: Record<string, any>): FormData => {
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });

  return formData;
};

export const checkEmail = async (email: string) => {
  const response = await api.get(`/auth/check-email/${email}`);
  return response.data;
}