import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card"
import { BackButton } from "@/components/backButton"
import { Icon } from "@/components/icon";
import { Button } from "@heroui/button";

export const RoleStep = ({
    back,
    toggleRole,
    roles
}: {
    back: () => void,
    toggleRole: (role: string) => void,
    roles: string[],
}) => {

    const rolesData = [
        { id: 1, name: "Chef", description: "I cook delicious meals", icon: "chef" },
        { id: 2, name: "Dietitian", description: "I plan healthy diets", icon: "dietitian" },
        { id: 3, name: "Trainer", description: "I help people stay fit", icon: "trainer" },
        { id: 4, name: "Foodie", description: "I love trying new foods", icon: "foodie" },
        { id: 5, name: "Other", description: "I have a different role", icon: "other" },
    ];

    return (
        <Card className="w-[450px] px-6 py-6">
            <CardHeader className="flex flex-col items-start justify-center gap-4 w-full text-default-600">
                <BackButton onClick={back} />
                <div className="flex flex-col items-start justify-center gap-2 w-full">
                    <p className="text-xl font-semibold">Who are you?</p>
                    <p className="text-xs">Select one or more roles you are.</p>
                </div>

            </CardHeader>
            <CardBody className="w-full flex flex-col items-center justify-center gap-2">
                <div className="w-full flex flex-col items-center justify-center gap-3">
                    {rolesData.map((role) => (
                        <Button
                            className={`w-full flex border-1 border-default-300 flex-row items-center justify-between p-4 h-16 rounded-md hover:bg-amber-300 cursor-pointer duration-200 ${roles.includes(role.name) ? "bg-amber-300" : "bg-transparent"}`}
                            key={role.id}
                            onPress={() => toggleRole(role.name)}
                        >
                            <div className="flex flex-col items-start justify-center">
                                <p className="text-sm font-semibold">{role.name}</p>
                                <p className="text-xs">{role.description}</p>
                            </div>

                            <Icon name={role.icon} className="w-10 h-10" />

                        </Button>
                    ))}
                </div>
            </CardBody>
            <CardFooter>
                <Button variant="solid" type="submit" className="w-full bg-amber-500 text-white" size="md" radius="sm">
                    Sign up
                </Button>
            </CardFooter>
        </Card>
    )
}