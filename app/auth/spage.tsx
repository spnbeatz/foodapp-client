"use client"

import { Card } from "@heroui/card";
import { useEffect, useState } from "react";
import { Input } from "@heroui/input";
import { Form } from "@heroui/form";
import { Button } from "@heroui/button";
import { Icon } from "@/components/icon";

type AuthData = {
  email: string,
  password: string
}


export default function AuthPage() {

  const [form, setForm] = useState<"login" | "register">("login");
  const [emailErrorMessage, setEmailErrorMessage] = useState<string | null>(null);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState<string | null>(null);
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  const [authData, setAuthData] = useState<AuthData>({
    email: "",
    password: ""
  });

  useEffect(() => {
    // Email validation
    if (!authData.email) {
      setEmailErrorMessage("Email is required");
    } else if (!/\S+@\S+\.\S+/.test(authData.email)) {
      setEmailErrorMessage("Invalid email format");
    } else {
      setEmailErrorMessage(null);
    }

    // Password validation
    if (!authData.password) {
      setPasswordErrorMessage("Password is required");
    } else if (authData.password.length < 6 || !/[A-Z]/.test(authData.password) || !/\d/.test(authData.password)) {
      setPasswordErrorMessage("Password must be at least 6 characters long, contain at least one uppercase letter and one number");
    } else {
      setPasswordErrorMessage(null);
    }
  }, [authData.email, authData.password]);

  const onChangeAuthData = (key: string, value: string) => {
    setAuthData((prev) => ({ ...prev, [key]: value }))
  }

  const switchForm = () => {
    setForm(form == "login" ? "register" : "login")
  }


  return (
    <Card className="w-[400px] px-10 py-10">
      <Form className="w-full flex flex-col items-center justify-center gap-4">
        <p className="text-5xl font-semibold text-default-500">{form == "login" ? "Login" : "Register"}</p>
        <p className="text-default-400 text-center">Please enter your credentials to {form == "login" ? "login" : "register"}.</p>
        {form == "register" && <Input 
          type="text"
          startContent={<Icon name="user" className="w-4 h-4" />}
          placeholder="Username"
          size="lg"
        />}
        <Input
          startContent={<Icon name="email" className="w-4 h-4" />}
          type="email"
          placeholder="E-mail"
          isClearable
          size="lg"
          isInvalid={!!emailErrorMessage && authData.email.length > 0}
          onChange={(e) => onChangeAuthData("email", e.target.value)}
          errorMessage={emailErrorMessage}
          variant="flat"
          value={authData.email}

        />
        <Input
          type="password"
          placeholder="Password"
          startContent={<Icon name="password" className="w-4 h-4" />}
          size="lg"
          variant="flat"
          isInvalid={!!passwordErrorMessage && authData.password.length > 0}
          onChange={(e) => onChangeAuthData("password", e.target.value)}
          errorMessage={passwordErrorMessage}
          value={authData.password}
        />
        {form == "register" && <Input
          type="password"
          placeholder="Confirm Password"
          startContent={<Icon name="password" className="w-4 h-4" />}
          size="lg"
          variant="flat"
          isInvalid={confirmPassword.length > 0 && authData.password !== confirmPassword}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          errorMessage={"Passwords do not match"}
        />}
        <Button type="submit" className="w-full" size="lg" variant="solid">
          {form === "login" ? "Login" : "Register"}
        </Button>
        <Button
          variant="bordered"
          className="w-full"
          size="lg"
          onPress={switchForm}>
            {form === "login" ? "Register" : "Login"}
          </Button>
      </Form>
    </Card>
  );
}
