import { Input } from "@heroui/input"
import { SearchIcon } from "./icons";
import { ChangeEvent } from "react";

export const SearchInput = ({
    className,
    placeholder,
    value,
    onChange,
}: {
    className: string,
    placeholder?: string,
    value?: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
}) => {
    return (
        <div className="w-full h-auto">
            <Input
                aria-label="Search"
                className={`${className}`}
                classNames={{
                    inputWrapper: "bg-default-100 px-4",
                    input: "text-sm",
                }}
                labelPlacement="outside"
                placeholder={placeholder || "Search..."}
                startContent={
                    <SearchIcon className="text-base text-default-400 pointer-events-none flex-shrink-0" />
                }
                value={value}
                onChange={onChange}
                type="search"
            />
        </div>
    )
}
