import { UnitType, units } from "@/data/products";
import { Progress } from "@heroui/progress";
import { IngredientProps } from "@/types/products";

type IngredientNutritionProps = {
    ingredient: IngredientProps;
    expanded: boolean;
};

export const IngredientNutrition = ({ ingredient, expanded }: IngredientNutritionProps) => {
    const grams = units[ingredient.unit].grams;
    const calc = (val: number) => ((val / 100) * ingredient.quantity * grams).toFixed(0);

    return (
        <div
            className={`flex ${expanded ? "flex-col items-end justify-center gap-2" : "flex-row items-center justify-end gap-2"} duration-300`}
        >
            <div className="text-tiny text-default-500 py-1 px-2 bg-default-100 rounded-full">
                {calc(ingredient.kcal)} kcal
            </div>
        </div>
    );
};


export const NutritionsProgressBars = ({ ingredient }: {ingredient: IngredientProps}) => {

    const proteinCalories = ingredient.protein * 4;
    const fatCalories = ingredient.fat * 9;
    const carbonCalories = ingredient.carbon * 4;
    const sumCalories = proteinCalories + fatCalories + carbonCalories;
    const grams = units[ingredient.unit].grams;
    const calc = (val: number) => ((val / 100) * ingredient.quantity * grams).toFixed(0);

    return (
        <div className="w-full flex flex-col items-center justify-center gap-2 shrink-0">
            <div className="w-full flex flex-row justify-between items-center gap-2">
                <Progress 
                    size="sm" 
                    value={((proteinCalories / sumCalories) * 100)} 
                    className="w-[75%]"
                />
                <p className="text-tiny shrink-0 w-[25%] text-end text-default-500">{calc(ingredient.protein)}g proteins</p>
            </div>
            <div className="w-full flex flex-row justify-between items-center gap-2">
                <Progress 
                    color="warning" 
                    size="sm" 
                    value={((fatCalories / sumCalories) * 100)}
                    className="w-[75%]"
                    />
                <p className="text-tiny shrink-0 w-[25%] text-end text-default-500">{calc(ingredient.fat)}g fat</p>
            </div>
            <div className="w-full flex flex-row justify-between items-center gap-2">
                <Progress 
                    color="secondary" 
                    size="sm" 
                    value={((carbonCalories / sumCalories) * 100)}
                    className="w-[75%]"
                    />
                <p className="text-tiny shrink-0 w-[25%] text-end text-default-500">{calc(ingredient.carbon)}g carbon</p>
            </div>



        </div>
    )
}
