import { IngredientProps, ProductProps } from "@/types/products"
import { Image } from "@heroui/image"
import { Button } from "@heroui/button"
import { Icon } from "../icon"

export const ProductSearchItem = ({ product, addIngredient }: { product: ProductProps, addIngredient: (ingredient: IngredientProps) => void }) => {

  const initialIngredient: IngredientProps = {
    id: product.name,
    image: product.image,
    unit: product.availableUnits?.[0] ?? "g",
    kcal: product.calories,
    quantity: 100,
    fat: product.fat,
    carbon: product.carbon,
    protein: product.protein,
    availableUnits: product.availableUnits
  }

  return (
    <>
      <Button onPress={() => addIngredient(initialIngredient)} className="shrink-0 w-full h-auto flex flex-row items-center justify-between bg-transparent hover:bg-default-50">
        <div className="text-default-500 text-sm w-full flex flex-row gap-4 justify-start items-center">
          <div className="w-10 h-10 flex justify-center items-center rounded-lg overflow-hidden shrink-0">
            <Image src={product.image} className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col items-start justify-center gap-1">
            <p className="break-words">
              {product.name}
            </p>
            <div className="flex flex-row items-center justify-center gap-2 text-tiny text-default-500 shrink-0">
              <p className="py-1 px-2 bg-default-100 rounded-full"><b>kcal:</b> {product.calories}</p>
              <p className="py-1 px-2 bg-default-100 rounded-full"><b>P:</b> {product.protein}g</p>
              <p className="py-1 px-2 bg-default-100 rounded-full"><b>F:</b> {product.fat}g</p>
              <p className="py-1 px-2 bg-default-100 rounded-full"><b>C:</b> {product.carbon}g</p>

            </div>

          </div>


        </div>
        <Icon name="leaf" className="w-4 h-4" />

      </Button>

    </>

  )
}