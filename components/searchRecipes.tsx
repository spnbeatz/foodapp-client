import { Kbd } from "@heroui/kbd";
import { Input } from "@heroui/input";
import { SearchIcon } from "./icons";
import {
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownSection,
    DropdownItem
} from "@heroui/dropdown";
import { Button } from "@heroui/button";
import FilterIcon from "@/assets/icons/filters.png"

export const SearchRecipes = () => {
    return (
        <div className="w-full h-auto">
            <Input
                aria-label="Search"
                classNames={{
                    inputWrapper: "bg-default-100 pr-0",
                    input: "text-sm",
                }}
                endContent={
                    <SearchFilter />
                }
                labelPlacement="outside"
                placeholder="Search..."
                startContent={
                    <SearchIcon className="text-base text-default-400 pointer-events-none flex-shrink-0" />
                }
                type="search"
            />
        </div>
    )
}

const SearchFilter = () => {
    return (
        <Dropdown>
            <DropdownTrigger className="bg-transparent">
                <Button>
                    <img src={FilterIcon.src} className="w-5 h-5" />
                </Button>
            </DropdownTrigger>
            <DropdownMenu aria-label="Example with disabled actions" disabledKeys={["edit", "delete"]}>
                <DropdownItem key="new">New file</DropdownItem>
                <DropdownItem key="copy">Copy link</DropdownItem>
                <DropdownItem key="edit">Edit file</DropdownItem>
                <DropdownItem key="delete" className="text-danger" color="danger">
                    Delete file
                </DropdownItem>
            </DropdownMenu>
        </Dropdown>
    )
}