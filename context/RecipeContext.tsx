"use client"

import { createContext, useContext } from "react";
import { useCreateRecipe } from "@/hooks/useCreateRecipe";


const RecipeContext = createContext<ReturnType<typeof useCreateRecipe> | null>(null);

export const RecipeProvider = ({ children }: { children: React.ReactNode }) => {
  const recipe = useCreateRecipe();
  return <RecipeContext.Provider value={recipe}>{children}</RecipeContext.Provider>;
};

export const useRecipe = () => {
  const ctx = useContext(RecipeContext);
  if (!ctx) throw new Error("useRecipe must be used within RecipeProvider");
  return ctx;
};
