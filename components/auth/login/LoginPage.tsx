"use client";

import { useEffect, useState } from "react";
import { EmailStep } from "../EmailStep";
import { PasswordLoginStep } from "./PasswordLoginStep";
import { Form } from "@heroui/form";
import { useAuth } from "@/context/AuthContext";
import { checkEmail } from "@/app/api/auth";
import { passwordValidate } from "@/utils/validate";

type LoginDataProps = {
    email: string,
    password: string
}

export const LoginPage = () => {

    const { login } = useAuth();

    const [loginData, setLoginData] = useState<LoginDataProps>({
        email: "",
        password: ""
    });

    const [checkedData, setCheckedData] = useState<{ email: string, avatar: string } | null>(null)

    const [step, setStep] = useState<"email" | "password">("email");

    const [emailError, setEmailError] = useState<string | null>(null);
    const [passwordError, setPasswordError] = useState<string | null>(null);

    useEffect(() => {
        if (!loginData.email && loginData.email.length > 0) {
            setEmailError("Email is required");
        } else if (!/\S+@\S+\.\S+/.test(loginData.email) && loginData.email.length > 0) {
            setEmailError("Invalid email format");
        } else {
            setEmailError(null);
        }
    }, [loginData.email]);

/*     useEffect(() => {
        if (!passwordValidate(loginData.password)) {
            setPasswordError("Password must be at least 8 characters long, contain at least one uppercase letter and one number")
        } else {
            setPasswordError(null);
        }
    }, [loginData.password]) */

    const onChangeLoginData = (key: string, value: string) => {
        setLoginData((prev) => ({ ...prev, [key]: value }))
    }

    const goToPasswordStep = async () => {
        if (emailError !== null || !loginData.email) {
            return;
        } else {
            await checkUserExists()
        }
    }

    const checkUserExists = async () => {
        const user = await checkEmail(loginData.email);
        if (user) {
            setCheckedData(user);
            setStep("password")
        } else {
            setEmailError("This user does not exists, please type correct or register")
        }
    }

    const loginUser = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        login({ email: loginData.email, password: loginData.password }, (error) => {
            console.log(error, "login error")
            setPasswordError("Wrong password! Try again!")
        })
    }

    const emailFormProps = {
        email: loginData.email,
        setEmail: (email: string) => onChangeLoginData("email", email),
        emailError: emailError,
        goToPasswordStep: goToPasswordStep,
    }

    const passwordFormProps = {
        password: loginData.password,
        setPassword: (password: string) => onChangeLoginData("password", password),
        passwordError,
        user: checkedData,
        back: () => setStep("email"),
    }



    const stepSwitch = () => {
        switch (step) {
            case "email":
                return <EmailStep {...emailFormProps} />;

            case "password":
                return <PasswordLoginStep {...passwordFormProps} />;
            default:
                return null;
        }
    }



    return (
        <Form onSubmit={loginUser}>
            {stepSwitch()}
        </Form>
    )

}