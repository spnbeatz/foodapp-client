import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card"
import { BackButton } from "@/components/backButton"
import { Input } from "@heroui/input"
import { Avatar } from "@heroui/avatar"
import { Button } from "@heroui/button"
import { useRef } from "react"
import { Icon } from "../../icon"

export const AvatarStep = ({
    avatar,
    email,
    setAvatar,
    back,
    goToRoleStep
}: {
    avatar: File | null,
    email: string,
    setAvatar: (file: File | null) => void,
    back: () => void,
    goToRoleStep: () => void
}) => {

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setAvatar(file);
        }
    };

    const getAvatarUrl = () => {
        if (avatar) {
            return URL.createObjectURL(avatar);
        } else {
            return "";
        }
    }


    return (
        <Card className="w-[450px] px-6 py-6">
            <CardHeader className="flex flex-col items-start justify-center gap-4 w-full text-default-600">
                <BackButton onClick={back} />
                <p className="text-xl font-semibold">Set your avatar!</p>
            </CardHeader>
            <CardBody className="w-full flex flex-col items-center justify-center gap-6">
                <Input type="file" className="hidden" ref={fileInputRef} onChange={(e) => handleFileChange(e)} />
                <div className="relative p-2 flex justify-center items-center">
                    <Avatar isBordered src={getAvatarUrl()} className="w-46 h-46 hover:scale-110 cursor-pointer duration-300" onClick={() => fileInputRef.current?.click()} />
                    {avatar && <div className="absolute  bottom-0 p-1 rounded-full bg-default-600 shadow cursor-pointer">
                        <Icon name="delete" className="w-3 h-3 brightness-200" onClick={() => setAvatar(null)} />
                    </div>}

                </div>

                <p className="text-xs text-default-500">{email}</p>
            </CardBody>
            <CardFooter className="w-full flex flex-row items-center justify-between gap-4">

                <Button variant="solid" onPress={goToRoleStep} className="w-full bg-amber-500 text-white" size="md" radius="sm">
                    Continue
                </Button>
            </CardFooter>
        </Card>
    )
}