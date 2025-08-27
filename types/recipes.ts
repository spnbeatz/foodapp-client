import { IngredientProps } from "./products"

export type MealType = "breakfast" | "2nd breakfast" | "lunch" | "snack" | "dinner"

export type RecipeType = {
  image: string,
  name: string,
  mealType: MealType,
  vege: boolean
}

export interface IRecipe {
  name: string,
  image: string,
  description: string,
  steps: StepProps[],
  ingredients: IngredientProps[],
  prepareTime: number,
  portions: number,
  tags: string[]

}

export type RecipeStep = {
  id: number,
  text: string
}

export type RecipeIgredient = {
  _id: string,
  name: string,
  unit: string,
  quanity: number
}

export type StepProps = {
  text: string,
  image?: File
}