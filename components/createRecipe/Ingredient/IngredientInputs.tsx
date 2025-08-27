import { UnitType, units } from "@/data/products";
import { IngredientProps } from "@/types/products";

type IngredientInputsProps = {
  quantity: number;
  unit: UnitType;
  availableUnits: UnitType[];
  onChange: (changes: Partial<IngredientProps>) => void;
};

export const IngredientInputs = ({ quantity, unit, availableUnits, onChange }: IngredientInputsProps) => (
  <div className="flex gap-2 items-center">
    <input
      type="number"
      value={quantity}
      onChange={(e) => onChange({ quantity: Number(e.target.value) })}
      className="w-20 border text-default-500 border-default-100 rounded p-1 text-sm"
    />
    <select
      value={unit}
      onChange={(e) => onChange({ unit: e.target.value as UnitType })}
      className="border text-default-500 border-default-100 rounded p-1 text-sm"
    >
      {availableUnits.map((u) => (
        <option key={u} value={u}>
          {units[u].name}
        </option>
      ))}
    </select>
  </div>
);
