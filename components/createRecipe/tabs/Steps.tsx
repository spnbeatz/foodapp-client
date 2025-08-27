import { TabWrapper } from "./TabWrapper"
import { Textarea } from "@heroui/input"
import { Icon } from "@/components/icon"
import { Button } from "@heroui/button"
import { useRecipe } from "@/context/RecipeContext"
import { StepProps } from "@/types/recipes"
import { Step } from "../Step"
import { DragDropContext, Draggable, Droppable, DraggableStyle, DraggableStateSnapshot, DropResult } from "@hello-pangea/dnd"

export const StepsTab = () => {

  const { addStep, recipeData, reorderSteps } = useRecipe();

  const handleDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    if (!destination) return;

    if (
      source.index === destination.index &&
      source.droppableId === destination.droppableId
    ) {
      return;
    }

    const reordered = Array.from(recipeData.steps);
    const [moved] = reordered.splice(source.index, 1);
    reordered.splice(destination.index, 0, moved);

    reorderSteps(reordered);

  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="droppable-1" isCombineEnabled>
        {(provided, snapshot) => (
          <TabWrapper provided={provided}>

            {recipeData.steps.map((step: StepProps, index: number) => {
              return (
                <Draggable draggableId={`draggable-${index}`} index={index} key={index}>
                  {(provided, snapshot) => (
                    <div
                      className="w-full"
                      style={getStyle(provided.draggableProps.style, snapshot)}
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.draggableProps}
                    >
                      <Step step={step} index={index} ref={provided} />
                    </div>

                  )}
                </Draggable>

              )
            })}

            {provided.placeholder}


            <Button className=" w-[600px]" onPress={() => addStep()}>
              Add next step +
            </Button>

          </TabWrapper>
        )}
      </Droppable>
    </DragDropContext >
  )
}

function getStyle(style: DraggableStyle | undefined, snapshot: DraggableStateSnapshot) {
  if (!snapshot.isDropAnimating) {
    return style;
  }
  return {
    ...style,
    // cannot be 0, but make it super tiny
    transitionDuration: `0.001s`,
  };
}
