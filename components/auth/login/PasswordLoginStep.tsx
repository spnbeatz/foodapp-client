import { Card, CardHeader, CardFooter, CardBody } from "@heroui/card"
import { Icon } from "../../icon"
import { Input } from "@heroui/input"
import { Button } from "@heroui/button"
import { Avatar } from "@heroui/avatar"
import { BackButton } from "@/components/backButton"
import { passwordValidate } from "@/utils/validate"

export const PasswordLoginStep = ({
    password,
    setPassword,
    passwordError,
    user,
    back
}: {
    password: string,
    setPassword: (password: string) => void,
    passwordError: string | null,
    user: {email: string, avatar: string} | null,
    back: () => void
}) => {


    return (
        <Card className="w-[450px] px-6 py-6">
            <CardHeader className="flex flex-col items-start justify-center gap-4 w-full text-default-600">
                <BackButton onClick={back} />
                <div className="flex flex-col items-start justify-center gap-2 w-full">
                    <p className="text-lg font-semibold">Check your email</p>
                    <div className="flex flex-row items-center justify-start gap-3">
                        <Avatar
                            className="w-6 h-6 text-tiny"
                            src={user?.avatar}
                            isBordered

                        />
                        <p className="text-xs text-default-500">{user?.email}</p>
                    </div>
                </div>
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
                    isInvalid={password.length > 0 && !!passwordError}
                    errorMessage={passwordError}
                />
                <Button variant="solid" type="submit" className="w-full bg-amber-500 text-white" size="md" radius="sm">
                    Sign in
                </Button>
            </CardBody>
        </Card>
    )
}