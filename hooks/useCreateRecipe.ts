import { useState, useEffect, ChangeEvent } from "react";
import { IRecipe, MealType, StepProps } from "@/types/recipes";
import { IngredientProps } from "@/types/products";
import { units } from "@/data/products";
import { Button } from "@heroui/button";
import { Modal } from "@heroui/modal";

const initialRecipeData: IRecipe = {
  name: "",
  image: "",
  description: "",
  steps: [{
    text: "",
    image: undefined
  }],
  ingredients: [],
  prepareTime: 0,
  portions: 0,
  tags: []
};

export function useCreateRecipe() {
  const [recipeData, setRecipeData] = useState<IRecipe>(initialRecipeData);
  const [recipeImage, setRecipeImage] = useState<File | null>(null);
  const [generalStepValidate, setGeneralStepValidate] = useState(false);
  const [stepsAreValid, setStepsAreValid] = useState(false);
  const [ingredients, setIngredients] = useState<IngredientProps[]>([]);
  const [mealTypes, setMealTypes] = useState<MealType[]>([]);



  // General
  const setImage = (image: File) => setRecipeImage(image);

  const changeText = <K extends keyof Pick<IRecipe, "name" | "description">>(
    field: K,
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRecipeData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const changeNumbers = <K extends keyof Pick<IRecipe, "prepareTime" | "portions">>(
    field: K,
    num: string | number | undefined
  ) => {
    setRecipeData(prev => ({ ...prev, [field]: Number(num) }))
  }

  const setTags = (tagText: string | undefined) => {
    const tags = tagText ? tagText.split(",") : [];
    setRecipeData(prev => ({ ...prev, tags }))
  }

  const toggleMealType = (type: MealType) => {
    setMealTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)  // usuwa, jeśli jest
        : [...prev, type]               // dodaje, jeśli nie ma
    );
  };

  // Steps
  const addStep = () =>
    setRecipeData(prev => ({ ...prev, steps: [...prev.steps, { text: '', image: undefined }] }));

  const editStep = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const updatedSteps = [...recipeData.steps];
    updatedSteps[index].text = e.target.value;
    setRecipeData(prev => ({ ...prev, steps: updatedSteps }));
  };

  const deleteStep = (indexToRemove: number) =>
    setRecipeData(prev => ({
      ...prev,
      steps: prev.steps.filter((_, index) => index !== indexToRemove)
    }));

  const addStepImage = (image: File | undefined, index: number) => {
    const updatedSteps = [...recipeData.steps];
    updatedSteps[index].image = image;
    setRecipeData(prev => ({ ...prev, steps: updatedSteps }))
  }

  const reorderSteps = (steps: StepProps[]) => {
    setRecipeData(prev => ({ ...prev, steps }))
  }

  // Ingredients
  const addIngredient = (item: IngredientProps) => {
    setIngredients(prev => [item, ...prev]);
  }


  const updateIngredient = (index: number, changes: Partial<IngredientProps>) =>
    setIngredients(prev =>
      prev.map((ingredient, i) =>
        i === index ? { ...ingredient, ...changes } : ingredient
      )
    );

  const deleteIngredient = (index: number) =>
    setIngredients(prev => prev.filter((_, i) => i !== index));

  const totals = ingredients.reduce(
    (acc, ing) => {
      const grams = units[ing.unit].grams;
      acc.kcal += (ing.kcal / 100) * ing.quantity * grams;
      acc.protein += (ing.protein / 100) * ing.quantity * grams;
      acc.fat += (ing.fat / 100) * ing.quantity * grams;
      acc.carbon += (ing.carbon / 100) * ing.quantity * grams;
      return acc;
    },
    { kcal: 0, protein: 0, fat: 0, carbon: 0 }
  );

  // Effects
  useEffect(() => {
    if (recipeImage) {
      setRecipeData(prev => ({
        ...prev,
        image: URL.createObjectURL(recipeImage)
      }));
    }
  }, [recipeImage]);

  useEffect(() => {
    setGeneralStepValidate(
      recipeData.name.length > 0 &&
      recipeData.description.length > 0 &&
      recipeImage != null
    );
    setStepsAreValid(recipeData.steps.every(step => step.text.trim().length > 0));
  }, [recipeData, recipeImage]);

  return {
    recipeData,
    recipeImage,
    generalStepValidate,
    stepsAreValid,
    ingredients,
    setImage,
    changeText,
    toggleMealType,
    mealTypes,
    addStep,
    editStep,
    deleteStep,
    addIngredient,
    updateIngredient,
    deleteIngredient,
    changeNumbers,
    setTags,
    addStepImage,
    reorderSteps,
    totals
  };
}


