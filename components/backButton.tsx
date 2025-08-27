import { Icon } from "./icon";

export const BackButton = ({ onClick }: { onClick: () => void }) => {
    return (
        <div className="flex flex-row items-center justify-start gap-2 cursor-pointer" onClick={onClick}>
            <Icon name="arrow" className="w-3 h-3 " />
            <p className="text-sm">Back</p>
        </div>
    );
}