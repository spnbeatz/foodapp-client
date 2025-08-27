import { StepProps } from "@/types/recipes"
import { useRecipe } from "@/context/RecipeContext"
import { Input, Textarea } from "@heroui/input"
import { Icon } from "../icon"
import { useRef, useState } from "react"
import { Image } from "@heroui/image"
import { DraggableProvided } from "@hello-pangea/dnd"
import React from "react"

export const Step = React.memo(({ step, index, ref }: { step: StepProps, index: number, ref: DraggableProvided }) => {

    const { editStep, deleteStep, addStepImage, recipeData } = useRecipe();


    const handleSetStepImage = (image: File | undefined) => {
        addStepImage(image, index);
    }


    return (
        <div className="w-full flex flex-row justify-between items-start gap-2">
            <Textarea
                key={`Step no. ${index + 1}`}
                label={`Step no. ${index + 1}`}
                onChange={(e) => editStep(e, index)}
                value={step.text}
                className="w-full"
                classNames={{ inputWrapper: "pb-6 pr-6", input: "text-xs " }}
                startContent={
                    <div ref={ref.innerRef} {...ref.dragHandleProps} {...ref.dragHandleProps} className="bottom-2 absolute">
                        <Icon name="drag1" className="w-4 h-4  rotate-90 cursor-grab" />
                    </div>

                }
                endContent={(

                    <StepActions
                        onDelete={() => deleteStep(index)}
                        index={index}
                        handleSetStepImage={handleSetStepImage}
                    />
                )}
            />

            {recipeData.steps[index].image &&
                <div className="relative w-25 h-25 shrink-0 overflow-hidden rounded-md group">
                    <img
                        src={URL.createObjectURL(recipeData.steps[index].image)}
                        alt="preview"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div
                        onClick={() => handleSetStepImage(undefined)}
                        className="absolute cursor-pointer w-full h-full bg-default-50/80 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center">
                        <Icon
                            name="delete"
                            className="w-5 h-5"
                        />
                    </div>
                </div>

            }
        </div>

    )
})

const StepActions = ({
    onDelete,
    index,
    handleSetStepImage
}: {
    onDelete?: () => void,
    index: number,
    handleSetStepImage: (image: File | undefined) => void
}) => {

    const imageInputRef = useRef<HTMLInputElement>(null);

    return (
        <div className="flex flex-row items-center justify-center gap-2 py-3 absolute top-0 right-2 h-full">
            <div className="flex flex-col items-center justify-between h-full">
                <Icon name="delete" className="w-4 h-4 cursor-pointer" onClick={onDelete} />
                <Icon name="picture" className="w-4 h-4 cursor-pointer" onClick={() => imageInputRef.current?.click()} />
                <Input type="file" accept="image/*" className="w-2 hidden" ref={imageInputRef} onChange={(e) => handleSetStepImage(e.target.files?.[0])} />
            </div>
        </div>

    )
}