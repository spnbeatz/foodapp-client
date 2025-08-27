import { Card, CardHeader, CardFooter, CardBody } from "@heroui/card"
import { Icon } from "../../icon"
import { Input } from "@heroui/input"
import { Button } from "@heroui/button"
import { Avatar } from "@heroui/avatar"
import { useState } from "react"
import { BackButton } from "@/components/backButton"
import { passwordValidate } from "@/utils/validate"

export const PasswordRegisterStep = ({
    password,
    setPassword,
    email,
    back,
    goToAvatarStep
}: {
    password: string,
    setPassword: (password: string) => void,
    email: string,
    back: () => void,
    goToAvatarStep: () => void
}) => {

    const [passwordConfirmation, setPasswordConfirmation] = useState("");

    const passwordsMatch = password === passwordConfirmation;


    return (
        <Card className="w-[450px] px-6 py-6">
            <CardHeader className="flex flex-col items-start justify-center gap-4 w-full text-default-600">
                <BackButton onClick={back} />
                <p className="text-xl font-semibold">Set your password!</p>

            </CardHeader>
            <CardBody className="w-full flex flex-col items-center justify-center gap-2">
                <Input
                    type="password"
                    label="Enter your password:"
                    placeholder="Enter your password"
                    labelPlacement="outside"
                    variant="bordered"
                    classNames={{
                        label: "text-xs",

                    }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    startContent={<Icon name="password" className="w-4 h-4" />}
                    isInvalid={password.length > 0 && !passwordValidate(password)}
                    errorMessage={"Password must be at least 8 characters long, contain at least one uppercase letter and one number"}
                />
                <Input
                    type="password"

                    placeholder="Confirm your password"
                    labelPlacement="outside"
                    variant="bordered"
                    classNames={{
                        label: "text-xs",

                    }}
                    isInvalid={!passwordsMatch}
                    errorMessage={!passwordsMatch ? "Passwords do not match" : ""}
                    value={passwordConfirmation}
                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                    startContent={<Icon name="password" className="w-4 h-4" />}
                />
                <Button variant="solid" className="w-full bg-amber-500 text-white mt-6" size="md" radius="sm" onPress={goToAvatarStep} isDisabled={!(passwordValidate(password) && passwordsMatch)}>
                    Continue
                </Button>
            </CardBody>
        </Card>
    )
}