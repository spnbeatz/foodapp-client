"use client"

import { title } from "@/components/primitives";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Image } from "@heroui/image";
import { Button } from "@heroui/button";
import { recipes as exampleRecipes } from "@/data/recipes";
import { RecipeType } from "@/types/recipes";
import MeatIcon from '@/assets/icons/meat.png';
import LeafIcon from '@/assets/icons/leaf.png';
import { useState, useEffect } from "react";
import { SearchRecipes } from "@/components/searchRecipes";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icon";

const searchInitialValue = {
  value: "",
  filters: {
    mealType: { value: null, active: false },
    vege: { value: false, active: false },
    price: { min: null, max: null, active: false }
  }
}

type SearchValue = typeof searchInitialValue;

export default function RecipesPage() {



  const [recipes, setRecipes] = useState<RecipeType[]>(exampleRecipes);

  const [searchValue, setSearchValue] = useState<SearchValue>(searchInitialValue);

  useEffect(() => {
    // wołanie o przpisy do api po zmianie searchValue i setRecipes
  }, [searchValue])

  return (
    <div className="w-full h-full flex flex-col gap-8 items-center justify-start">
      <div className="w-full flex flex-row items-center justify-between gap-4">
        <SearchRecipes />
        <AddRecipeButton />
      </div>

      <Grid cols={5} gap={4}>
        {recipes.map((recipe: RecipeType) => {
          return (
            <DishCard recipe={recipe} />
          )
        })}
      </Grid>
    </div>
  );
}

const DishCard = ({
  recipe
}: {
  recipe: RecipeType
}) => {

  const [cardHovered, setCardHovered] = useState<boolean>(false);

  return (
    <Card isFooterBlurred className="border-none" radius="lg" onMouseEnter={() => setCardHovered(true)} onMouseLeave={() => setCardHovered(false)}>
      <Image
        alt={recipe.name}
        className="object-cover"
        height={300}
        src={recipe.image}
        width={300}
      />
      <MealTypeChip mealType={recipe.mealType} className="absolute top-2 left-2 z-10" />
      <DishTypeIcon vege={recipe.vege} className="absolute top-2 right-2 z-10" />
      <CardFooter className="flex flex-col duration-300 items-center justify-center bg-black/40 before:bg-black/50 border-white/20 border-1 overflow-hidden py-1 absolute before:rounded-xl rounded-large bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10">
        <p className="text-small font-semibold text-white/80">{recipe.name}</p>

        {cardHovered && (
          <div className="w-full flex flex-col items-center justify-center">

            <p className="text-tiny text-white/80">production cost: 10$</p>
            <p className="text-tiny text-white/80">sell cost: 20$</p>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

type GridProps = {
  children: React.ReactNode;
  cols?: number;
  gap?: number;
  className?: string;
};

const colsMap: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
};

const gapMap: Record<number, string> = {
  0: "gap-0",
  2: "gap-2",
  4: "gap-4",
  6: "gap-6",
  8: "gap-8",
};

export const Grid: React.FC<GridProps> = ({
  children,
  cols = 3,
  gap = 4,
  className = "",
}) => {
  return (
    <div className={`grid ${colsMap[cols]} ${gapMap[gap]} ${className}`}>
      {children}
    </div>
  );
};

const DishTypeIcon = ({ vege, className }: { vege: boolean, className?: string }) => {
  return (
    <div
      className={`text-tiny text-white bg-black/40 p-1 rounded-full border-white/20 border-1 ${className}`}
      color="default"
    >
      <img src={vege ? LeafIcon.src : MeatIcon.src} className="w-4 h-4" />
    </div>
  )
}

const MealTypeChip = ({ mealType, className }: { mealType: string, className?: string }) => {
  return (
    <div
      className={`text-tiny text-white bg-black/40 p-1 rounded-full border-white/20 px-2 border-1 ${className}`}
      color="default"
    >
      <p>{mealType}</p>
    </div>
  )
}

const AddRecipeButton = () => {

  const router = useRouter();

  return (
    <Button className="text-xl text-default-500 bg-default-100 hover:bg-default-300 duration-200 rounded-lg" onPress={() => router.push("/recipes/create")}>
      <Icon name="ingredients" className="w-5 h-5"/>
      +
    </Button>
  )

}