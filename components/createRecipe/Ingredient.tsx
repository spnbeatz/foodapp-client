import { UnitType, units } from "@/data/products";
import { IngredientProps } from "@/types/products";
import { useState } from "react";
import { Card } from "@heroui/card";
import { Icon } from "../icon";

type IngredientComponentProps = {
  ingredient: IngredientProps;
  index: number;
  availableUnits: UnitType[];
  onChange: (changes: Partial<IngredientProps>) => void;
  onDelete: () => void
};

export const Ingredient = ({ ingredient, availableUnits, onChange, onDelete }: IngredientComponentProps) => {

  const [expanded, setExpanded] = useState<boolean>(true);

  return (
    <Card className="p-2 flex flex-row items-center gap-3 w-full duration-300 flex-wrap pr-10 pb-5">


      <div className="flex-1 flex flex-row gap-1 justify-between items-center">
        <div className="flex flex-row justify-center items-center gap-2">
          <img
            src={ingredient.image}
            alt={ingredient.id}
            className={`${expanded ? "w-15 h-15" : "w-5 h-5"} object-cover rounded duration-200`}
          />
          <span className="font-medium text-sm">{ingredient.id}</span>
        </div>

        {expanded && <div className="flex gap-2 items-center">
          <input
            type="number"
            value={ingredient.quantity}
            onChange={(e) => onChange({ quantity: Number(e.target.value) })}
            className="w-20 border text-default-500 border-default-100 rounded p-1 text-sm"
          />
          <select
            value={ingredient.unit}
            onChange={(e) => onChange({ unit: e.target.value as UnitType })}
            className="border text-default-500 border-default-100 rounded p-1 text-sm"
          >
            {availableUnits.map((u) => (
              <option key={u} value={u}>
                {units[u].name}
              </option>
            ))}
          </select>
        </div>}
      </div>
      <div className={`flex ${expanded ? "flex-row items-end justify-center gap-2" : "flex-row items-center justify-end gap-2"} duration-300`}>
        <div className="text-tiny text-default-500 py-1 px-2 bg-default-100 rounded-full">
          {(
            (ingredient.kcal / 100) *
            ingredient.quantity *
            units[ingredient.unit].grams
          ).toFixed(0)} kcal
        </div>
        {expanded && <div className="text-tiny text-default-500 py-1 px-2 bg-default-100 rounded-full">
          {(
            (ingredient.protein / 100) *
            ingredient.quantity *
            units[ingredient.unit].grams
          ).toFixed(0)}g P
        </div>}
        {expanded&& <div className="text-tiny text-default-500 py-1 px-2 bg-default-100 rounded-full">
          {(
            (ingredient.fat / 100) *
            ingredient.quantity *
            units[ingredient.unit].grams
          ).toFixed(0)}g F
        </div>}
        {expanded && <div className="text-tiny text-default-500 py-1 px-2 bg-default-100 rounded-full">
          {(
            (ingredient.carbon / 100) *
            ingredient.quantity *
            units[ingredient.unit].grams
          ).toFixed(0)}g C
        </div>}
      </div>
      <div className={`absolute right-2 ${expanded ? "top-3" : ""} flex flex-row items-center justify-center gap-4 cursor-pointer`}>

        <Icon name="delete" className="w-4 h-4" onClick={onDelete} />
      </div>
      <div className="w-full h-2 hover:bg-default-100 duration-200 py-1.5 absolute bottom-0 left-0 flex justify-center items-center" onClick={() => setExpanded(!expanded)}>
        <Icon name="down" className={`w-4 h-4 ${!expanded ? "" : "rotate-180"} duration-250`} />
      </div>

    </Card>
  );
};