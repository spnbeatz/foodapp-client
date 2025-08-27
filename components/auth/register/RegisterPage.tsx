import { useState } from "react"
import { EmailStep } from "../EmailStep";
import { PasswordRegisterStep } from "./PasswordRegisterStep";
import { AvatarStep } from "./AvatarStep";
import { RoleStep } from "./RoleStep";
import { Form } from "@heroui/form";
import { useAuth } from "@/context/AuthContext";
import { RegisterData } from "@/types/auth";

type RegisterDataProps = {
    email: string,
    password: string,
    roles: string[],
}

export const RegisterPage = () => {
    const [step, setStep] = useState<"email" | "password" | "avatar" | "role">("email");

    const { register } = useAuth();

    const [registerData, setRegisterData] = useState<RegisterDataProps>({
        email: "",
        password: "",
        roles: []
    });

    const [ avatar, setAvatar ] = useState<File | null>(null);

    const onChangeRegisterData = (key: string, value: string) => {
        setRegisterData((prev) => ({ ...prev, [key]: value }))
    }

    const toggleRole = (role: string) => {
        setRegisterData((prev) => {
            if (prev.roles.includes(role)) {
                return { ...prev, roles: prev.roles.filter(r => r !== role) }
            } else {
                return { ...prev, roles: [...prev.roles, role] }
            }
        })
    }

    const emailFormProps = {
        email: registerData.email,
        setEmail: (email: string) => onChangeRegisterData("email", email),
        emailError: null,
        goToPasswordStep: () => setStep("password"),
    }

    const passwordFormProps = {
        password: registerData.password,
        setPassword: (password: string) => onChangeRegisterData("password", password),
        email: "",
        back: () => setStep("email"),
        goToAvatarStep: () => setStep("avatar"),
    }

    const avatarFormProps = {
        avatar,
        email: registerData.email,
        setAvatar: (file: File | null) => setAvatar(file),
        back: () => setStep("password"),
        goToRoleStep: () => setStep("role"),
    }

    const roleFormProps = {
        back: () => setStep("avatar"),
        toggleRole,
        roles: registerData.roles,
    }

    const registerUser = () => {
        const regData: RegisterData = {
            username: "",
            email: registerData.email,
            password: registerData.password,
            avatar,
            roles: registerData.roles
        }

        register(regData);
    }

    const stepSwitch = () => {
        switch (step) {
            case "email":
                return <EmailStep {...emailFormProps} />;
            case "password":
                return <PasswordRegisterStep {...passwordFormProps} />;
            case "avatar":
                return <AvatarStep {...avatarFormProps} />;
            case "role":
                return <RoleStep {...roleFormProps}/>;

            default:
                return null;
        }
    }

    return (
        <Form onSubmit={() => registerUser()}>
            {stepSwitch()}
        </Form>
    )

}