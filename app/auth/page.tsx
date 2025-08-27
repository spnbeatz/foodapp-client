"use client"

import { useState } from "react";

import { LoginPage } from "@/components/auth/login/LoginPage";
import { RegisterPage } from "@/components/auth/register/RegisterPage";
import { useAuth } from "@/context/AuthContext";

export default function AuthPage() {

    const { isLoginPage } = useAuth();

    return (
        <div className="flex items-center justify-center w-full h-full">
            {isLoginPage ? <LoginPage /> : <RegisterPage />}
        </div>

    )

}

