"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useLogin, useRegister } from "@/hooks/useAuth";
import { LoginData, RegisterData } from "@/types/auth";
import { useProfile } from "@/hooks/useUser";
import { User } from "@/types/user";


interface AuthContextProps {
  profile?: User | null;
  login: (credentials: LoginData, callback: (error:string) => void) => void;
  register: (data: RegisterData) => void;
  logout: () => void;
  isLoginPage: boolean;
  setIsLoginPage: (isLoginPage: boolean) => void;
}

const AuthContext = createContext<AuthContextProps | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {

  const loginMutation = useLogin();
  const registerMutation = useRegister();
  const { data: profile, refetch: refetchUser } = useProfile();


  const [isLoginPage, setIsLoginPage] = useState<boolean>(true);


  useEffect(() => {
    console.log(profile, " profile")
  }, [profile])

  const login = (credentials: LoginData, callback?: (error: string) => void) => {
    loginMutation.mutate(credentials, {
      onError: (error) => {
        const message =
          error instanceof Error ? error.message : "Wystąpił nieznany błąd";
        callback?.(message);
      },
    })

  };

  const register = (data: RegisterData) => {

    registerMutation.mutate(data, {
      onSuccess: () => {
        login({ email: data.email, password: data.password })
      },
      onError: () => console.log("failed to register")
    });
  }

  const logout = () => {
    localStorage.removeItem("token");
    refetchUser();
  };

  return (
    <AuthContext.Provider value={{ profile, login, register, logout, isLoginPage, setIsLoginPage }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
