
import { Input } from "@heroui/input";
import { Image } from "@heroui/image";
import { Textarea } from "@heroui/input";
import { TabWrapper } from "./TabWrapper";
import { useRecipe } from "@/context/RecipeContext";
import { useState, useEffect } from "react";
import { Button } from "@heroui/button";
import { Icon } from "@/components/icon";
import { useRef } from "react";
import React from "react";
import { mealTypes } from "@/data/recipes";
import { Card } from "@heroui/card";
import {Chip} from "@heroui/chip";

export const GeneralTab = React.memo<React.FC>(() => {

    const { changeText, changeNumbers, setTags, recipeImage, setImage, recipeData } = useRecipe();
    const [tagText, setTagText] = useState<string>();

    const imageInputRef = useRef<HTMLInputElement>(null);

    return (
        <TabWrapper>
            <Input
                type="text"
                className="w-[600px]"
                placeholder="Enter recipe name"
                label="Name"
                value={recipeData.name}
                onChange={(e) => changeText("name", e)}
            />
            <Input
                ref={imageInputRef}
                type="file"
                label="Image"
                placeholder="Click here to choose an image"
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setImage(file);
                }}
            />
            <Button className="w-full h-[400px] bg-default-100 hover:bg-default-200 relative flex justify-center items-center" onPress={() => imageInputRef.current?.click()}>
                <Icon name="picture" className="w-5 h-5 absolute" />
                {recipeImage && (
                    <img
                        src={URL.createObjectURL(recipeImage)}
                        className="absolute inset-0 w-full h-full object-cover"

                    />
                )}
            </Button>


            <Textarea
                label="Description"
                placeholder="Enter recipe description"
                value={recipeData.description}
                onChange={(e) => changeText("description", e)}
            />
            <MealTypes />
            <div className="w-full flex flex-row items-center justify-start gap-2">
                <Input type="number" label="Time" placeholder="min" className="w-[20%]" value={recipeData.prepareTime.toString()} onChange={(e) => changeNumbers("prepareTime", e.target.value)} />
                <Input type="number" label="Portions" placeholder="portion" className="w-[20%]" value={recipeData.portions.toString()} onChange={(e) => changeNumbers("portions", e.target.value)} />
                <Input label="Tags" placeholder="Use ',' between tags" className="w-full" value={tagText} onChange={(e) => setTags(e.target.value)} />
            </div>
            <TagList />
        </TabWrapper>
    )
})

const MealTypes = () => {

    const { mealTypes: meals, toggleMealType } = useRecipe()

    return (
        <div className="flex flex-row justify-between items-center gap-2 w-full">
            {mealTypes.map((type) => (
                <Button className={`px-4 h-15 text-sm flex 
                    justify-center items-center text-default-500 bg-default-100 
                    hover:bg-default-200 ${meals.includes(type) && "border-3 border-default-300"}`}
                    onPress={() => toggleMealType(type)}
                >
                    <Icon name={type} className="w-4 h-4" />
                    {type}
                    
                </Button>
            ))}

        </div>
    )
}

const TagList = () => {
    const { recipeData } = useRecipe();

    return (
        <div className="w-full flex flex-row flex-wrap justify-start items-center gap-2">
            {recipeData.tags.map((tag) => {
                return (
                    <Chip onClose={() => console.log("close")}>{tag}</Chip>
                )
            })}
        </div>

    )
}