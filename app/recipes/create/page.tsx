"use client"

import { Tabs, Tab } from "@heroui/tabs";
import { Divider } from "@heroui/divider";

import { GeneralTab } from "@/components/createRecipe/tabs/General";
import { StepsTab } from "@/components/createRecipe/tabs/Steps";
import { IngredientsTab } from "@/components/createRecipe/tabs/Ingredients";
import { TabTitle } from "@/components/createRecipe/tabs/TabTitle";
import { useRecipe } from "@/context/RecipeContext";
import { SummaryTab } from "@/components/createRecipe/tabs/Summary";
import { CancelModal } from "@/components/CancelModal";
import { useDisclosure } from "@heroui/modal";
import { useRouter } from "next/navigation";
import { BackButton } from "@/components/backButton";

export default function CreateRecipePage() {

  const { generalStepValidate, stepsAreValid } = useRecipe();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const router = useRouter();

  const goToRecipePage = () => {
    router.push("/recipes");
  }


  return (
    <div className="flex flex-col justify-start items-center gap-4">
      <div className="w-[750px] flex flex-row items-center justify-start gap-28">
        <BackButton onClick={onOpen} />
        <p className="text-xl text-default-500 font-bold w-full" onClick={() => onOpen()}>Create Recipe</p>
      </div>

      <Tabs placement="start" fullWidth size="md">

        <Tab title={<TabTitle title="General" icon="picture" done={generalStepValidate} />} key={`generaltab-${generalStepValidate}`} className="flex justify-start">
          <GeneralTab />
        </Tab>

        <Tab title={<TabTitle title="Steps" icon="step" done={stepsAreValid} />} className="flex justify-start">
          <StepsTab />
        </Tab>

        <Tab title={<TabTitle title="Ingredients" icon="ingredients" done={false} />} className="flex justify-start">
          <IngredientsTab />
        </Tab>

        <Tab title={<TabTitle title="Summary" icon="summary" done={false} />} className="flex justify-start">
          <SummaryTab />
        </Tab>
      </Tabs>
      <CancelModal isOpen={isOpen} onOpenChange={onOpenChange} onConfirm={goToRecipePage} />


    </div>
  );
}
