import { useState } from "react";
import { Card } from "@heroui/card";
import { IngredientProps } from "@/types/products";
import { UnitType } from "@/data/products";
import { IngredientImage } from "./IngredientImage";
import { IngredientInputs } from "./IngredientInputs";
import { IngredientNutrition, NutritionsProgressBars } from "./IngredientNutrition";
import { IngredientActions } from "./IngredientActions";

type IngredientComponentProps = {
    ingredient: IngredientProps;
    index: number;
    availableUnits: UnitType[];
    onChange: (changes: Partial<IngredientProps>) => void;
    onDelete: () => void
};

export const Ingredient = ({ ingredient, availableUnits, onChange, onDelete }: IngredientComponentProps) => {
    const [expanded, setExpanded] = useState(true);

    return (
        <Card 
            className={`p-2 flex flex-row items-center gap-3 w-full duration-300 flex-wrap pr-10 ${expanded ? "pb-5" : "hover:bg-default-100"} relative duration-200`}
            
        >
            <div className="flex-1 flex flex-row gap-2 justify-between items-center" onClick={() => setExpanded(!expanded)}>
                <IngredientImage image={ingredient.image} id={ingredient.id} expanded={expanded} />
                {expanded && (
                    <IngredientInputs
                        quantity={ingredient.quantity}
                        unit={ingredient.unit}
                        availableUnits={availableUnits}
                        onChange={onChange}
                    />
                )}
            </div>

            <IngredientNutrition
                ingredient={ingredient}
                expanded={expanded}
            />
            {expanded && <NutritionsProgressBars ingredient={ingredient} />}
            <IngredientActions
                expanded={expanded}
                onDelete={onDelete}
                onToggleExpand={() => setExpanded(!expanded)}
            />
        </Card>
    );
};
