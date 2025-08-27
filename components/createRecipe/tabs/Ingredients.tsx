import { TabWrapper } from "./TabWrapper"
import { SearchProduct } from "../SearchProduct"
// import { Ingredient } from "../Ingredient"
import { useRecipe } from "@/context/RecipeContext"
import { Card, CardBody, CardHeader } from "@heroui/card"
import { Divider } from "@heroui/divider"
import { Ingredient } from "../Ingredient/Ingredient"
import { Progress } from "@heroui/progress"
import { SummaryCard } from "../Ingredient/SummaryCard"


export const IngredientsTab = () => {

    const { addIngredient, updateIngredient, deleteIngredient, ingredients } = useRecipe();

    return (
        <div className="flex flex-row items-start justify-between gap-2 w-[600px]">
            <div className="flex flex-col w-full justify-start item-center gap-2">
                <SearchProduct addIngredient={addIngredient} />
                <div className="w-full flex flex-col justify-start items-center gap-4">
                    {ingredients.map((item, i) => {
                        return (
                            <Ingredient
                                key={item.id}
                                ingredient={item}
                                index={i}
                                availableUnits={item.availableUnits}
                                onChange={(changes) => updateIngredient(i, changes)}
                                onDelete={() => deleteIngredient(i)}
                            />
                        )
                    })}
                </div>
            </div>
            <SummaryCard />
        </div>
    )
}
