import { useState, useEffect } from "react";
import { IngredientProps, ProductProps } from "@/types/products";
import { filterProductsByQuery } from "@/data/products";
import { ChangeEvent } from "react";
import { SearchInput } from "../searchInput";
import { ProductSearchItem } from "./ProducstSearchItem";


export const SearchProduct = ({
    addIngredient
}: {
    addIngredient: (item: IngredientProps) => void
}) => {

    const [searchValue, setSearchValue] = useState<string>("");
    const [searchItems, setSearchItems] = useState<ProductProps[]>([]);

    useEffect(() => {
        setSearchItems(filterProductsByQuery(searchValue));
    }, [searchValue])

    const handleSearchValue = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value)
    }

    const pushIngredient = (ingredient: IngredientProps) => {
        try {
            addIngredient(ingredient);
        } catch (error) {
            console.log(error)
        } finally {
            setSearchValue("");
            setSearchItems([]);
        }


    }

    return (
        <div className="w-full flex flex-col justify-start items-center gap-2">
            <SearchInput
                className="w-full"
                placeholder="Type to search ingredients..."
                value={searchValue}
                onChange={(e) => handleSearchValue(e)}
            />
            {searchValue.length > 0 && <div className="w-full rounded-xl h-auto py-2 flex flex-col gap-2">
                {searchValue.length > 0 && searchItems.map((product) => {
                    return <ProductSearchItem product={product} addIngredient={pushIngredient} />
                })}
            </div>}
        </div>
    )
}