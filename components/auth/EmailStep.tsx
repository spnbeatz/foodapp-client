import { Card, CardFooter, CardHeader, CardBody } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Icon } from "../icon";
import { useAuth } from "@/context/AuthContext";

export const EmailStep = ({
    email,
    setEmail,
    emailError,
    goToPasswordStep,
}: {
    email: string,
    setEmail: (email: string) => void,
    emailError: string | null,
    goToPasswordStep: () => void
}) => {

    const { isLoginPage, setIsLoginPage } = useAuth();

    const handleLoginPageToggle = () => {
        setIsLoginPage(!isLoginPage);
    }


    return (
        <Card className="w-[450px] px-6 py-6">
            <CardHeader className="flex flex-col items-start justify-center gap-1 w-full text-default-600">
                <p className="text-xl font-semibold">{isLoginPage ? "Sign in" : "Sign up"}</p>
                <p className="text-sm">Let's tasty food to world!</p>
            </CardHeader>
            <CardBody className="w-full flex flex-col items-center justify-center gap-6">
                <div className="w-full flex flex-col items-center justify-center gap-2">
                    <Input
                        label="Enter your email address:"
                        placeholder="Enter your email"
                        className="w-full text-default-500"
                        startContent={<Icon name="email" className="w-4 h-4" />}
                        variant="bordered"
                        radius="sm"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        isInvalid={!!emailError && email.length > 0}
                        errorMessage={emailError}
                        labelPlacement="outside"
                        classNames={{
                            label: "text-xs text-default-100",
                        }}

                    />
                    <Button isDisabled={!!emailError && email.length > 0} variant="solid" className="w-full bg-amber-500 text-white" size="md" radius="sm" onPress={goToPasswordStep}>
                        Continue
                    </Button>
                </div>

            </CardBody>
            <CardFooter className="w-full">
                <p className="text-xs text-default-500 text-start w-full">{isLoginPage ? "Don't have an account?" : "Do you have an account?"} <span onClick={handleLoginPageToggle} className="text-default-600 cursor-pointer">{isLoginPage ? "Sign up" : "Sign in"}</span></p>
            </CardFooter>
        </Card>
    )

}