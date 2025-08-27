import { TabWrapper } from "./TabWrapper"

import { useRecipe } from "@/context/RecipeContext"
import { Image } from "@heroui/image";
import { Divider } from "@heroui/divider";
import { IngredientProps } from "@/types/products";
import { StepProps } from "@/types/recipes";
import { Progress } from "@heroui/progress";
import { Icon } from "@/components/icon";
import { mealTypes } from "@/data/recipes";

export const SummaryTab = () => {

    const { recipeData, ingredients } = useRecipe();

    return (
        <TabWrapper>
            <Image src={recipeData.image} />

            <Title title={recipeData.name} />
            <Divider />
            <Description text={recipeData.description} />
            <Label label="Nutrition" />
            <InfoCard />
            <IngredientList ingredients={ingredients} />
            <StepsList steps={recipeData.steps} />
        </TabWrapper>
    )
}

const Title = ({ title }: { title: string }) => {
    return (
        <p className="w-full text-3xl text-default-600 font-semibold first-letter:uppercase">{title}</p>
    )
}

const Description = ({ text }: { text: string }) => {
    return (
        <div className="w-full text-sm">
            <p>{text}</p>
        </div>
    )
}

const IngredientList = ({ ingredients }: { ingredients: IngredientProps[] }) => {
    return (
        <>

            <Label label="Ingredients" />

            <ul className="list-disc w-full pl-10">
                {ingredients.map((item) => {
                    return (
                        <li className="text-sm">
                            {item.id} {item.quantity} {item.unit}
                        </li>
                    )
                })}
            </ul>
        </>
    )
}

const StepsList = ({ steps }: { steps: StepProps[] }) => {
    return (
        <>

            <Label label="Steps" />

            <ul className="w-full">
                {steps[0].text.length > 0 && steps.map((step, index) => {
                    return (
                        <li className="mb-2 text-sm flex flex-col items-center justify-center gap-2">
                            <p className="w-full">{index + 1}. {step.text}</p>
                            {step.image && <Image src={URL.createObjectURL(step.image)} />}

                        </li>
                    )
                })}
            </ul>
        </>
    )
}

const Label = ({ label }: { label: string }) => {
    return (
        <div className="w-full text-default-600 text-xl font-semibold mt-4">
            {label}
        </div>
    )
}

const InfoCard = () => {

    const { totals, recipeData, mealTypes: meals } = useRecipe();

    const percentage = {
        protein: ((totals.protein * 4) / totals.kcal) * 100,
        fat: ((totals.fat * 9) / totals.kcal) * 100,
        carbon: ((totals.carbon * 4) / totals.kcal) * 100
    }

    return (
        <div className="w-full flex flex-row items-center justify-between gap-10">
            <div className="w-[60%] flex flex-col items-center justify-center gap-2">
                <Progress size="md" color="primary"
                    value={percentage.protein} showValueLabel
                    label={`Protein - ${totals.protein.toFixed(0)}g 
                    (${Number(totals.protein.toFixed(0)) / recipeData.portions}g per portion)`}
                    classNames={{
                        label: "text-xs",
                        value: "text-xs"
                    }}
                />
                <Progress size="md" color="warning"
                    value={percentage.fat} showValueLabel
                    label={`Fat - ${totals.fat.toFixed(0)}g (${Number(totals.fat.toFixed(0)) / recipeData.portions}g per portion)`}
                    classNames={{
                        label: "text-xs",
                        value: "text-xs"
                    }}
                />
                <Progress size="md" color="secondary"
                    value={percentage.carbon} showValueLabel
                    label={`Carbon - ${totals.carbon.toFixed(0)}g (${Number(totals.carbon.toFixed(0)) / recipeData.portions}g per portion)`}
                    classNames={{
                        label: "text-xs",
                        value: "text-xs"
                    }}
                />
            </div>
            <div className="w-[40%] flex flex-col justify-between gap-4">
                <div className="w-full pt-4 flex flex-row items-start justify-between text-tiny text-default-500 gap-8">
                    <div className="flex flex-col items-start justify-center gap-1">
                        <Icon name="burn" className="w-12 h-12" />
                        <p>{totals.kcal.toFixed(0) || "?"} kcal</p>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-1">
                        <Icon name="clock" className="w-12 h-12" />
                        <p>{recipeData.prepareTime || "?"} min</p>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-1">
                        <Icon name="lunch3" className="w-12 h-12" />
                        <p>{recipeData.portions || "?"} portions</p>
                    </div>
                </div>
                <div className="flex flex-row items-center justify-between py-4">
                    {mealTypes.map((type) => (
                        <Icon name={type} className={`w-5 h-5 ${meals.includes(type) ? "" : "opacity-25"}`} />
                    ))}
                </div>
            </div>

        </div>
    )
}