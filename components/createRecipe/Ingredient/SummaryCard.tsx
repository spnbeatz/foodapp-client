import { useRecipe } from "@/context/RecipeContext";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { units } from "@/data/products";


export const SummaryCard = () => {

    const { totals } = useRecipe();

    const percentage = {
        protein: ((totals.protein * 4) / totals.kcal) * 100,
        fat: ((totals.fat * 9) / totals.kcal) * 100,
        carbon: ((totals.carbon * 4) / totals.kcal) * 100
    }

    return (
        <Card className="w-49 h-53 rounded-xl">
            <CardHeader className="text-sm flex flex-col gap-2 text-default-500">
                <p>Summary</p>
                <Divider />
            </CardHeader>
            <CardBody className="flex flex-col items-center justify-start gap-2">
                <div className="rounded-full flex items-center justify-center bg-default w-[90%] aspect-2/1 shrink-0 text-default-600">
                    {totals.kcal.toFixed(0)} kcal
                </div>
                <div className="flex flex-row justify-between items-center w-[90%] gap-2">
                    <div className="flex flex-col justify-center items-center w-full h-full">

                        <CustomProgress progress={percentage.protein} text={String(totals.protein.toFixed())} />
                        <Indicator letter="P" />
                    </div>
                    <div className="flex flex-col justify-center items-center w-full">
                        <CustomProgress progress={percentage.fat} color="warning" text={String(totals.fat.toFixed())} />
                        <Indicator letter="F" />
                    </div>
                    <div className="flex flex-col justify-center items-center w-full">
                        <CustomProgress progress={percentage.carbon} color="secondary" text={String(totals.carbon.toFixed())} />
                        <Indicator letter="C" />
                    </div>
                </div>
            </CardBody>
        </Card>
    )
}

const CustomProgress = ({ progress, text, color }: { progress?: number, text?: string, color?: "primary" | "secondary" | "warning" }) => {

    const colors = {
        primary: "bg-primary",
        secondary: "bg-secondary",
        warning: "bg-warning"
    }

    return (
        <div className="w-full bg-default-200 aspect-1/2 rounded-full relative overflow-hidden flex flex-col justify-center items-center">
            <div
                className={` w-full absolute bottom-0 z-10 ${color ? colors[color] : "bg-primary"}`}
                style={{ height: `${progress}%` }}
            ></div>
            <div className="absolute z-20 text-[10px] font-semibold text-shadow-md flex flex-col items-center justify-center gap-0 p-1 bg-default/50 shadow-xl rounded-full">
                <div className="">
                    {text}
                </div>
                <div className="">
                    g
                </div>
            </div>

        </div>
    )
}

const Indicator = ({ letter }: { letter: string }) => {
    return (
        <div className="w-4 h-4 bg-default rounded-full absolute bottom-3 z-30 text-[10px] flex justify-center items-center">
            {letter}
        </div>
    )
}