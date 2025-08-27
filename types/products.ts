import { UnitType } from "@/data/products";


export type ProductProps = {
  name: string,
  image: string,
  calories: number,
  protein: number,
  fat: number,
  carbon: number,
  type: string,
  availableUnits: UnitType[];
}

export type IngredientProps = {
  id: string,
  image: string,
  unit: UnitType,
  kcal: number,
  quantity: number,
  fat: number,
  carbon: number,
  protein: number,
  availableUnits: UnitType[];
}