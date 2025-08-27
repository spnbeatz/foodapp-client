import { DroppableProvided } from "@hello-pangea/dnd"

export const TabWrapper = ({children, provided}: {children: React.ReactNode, provided?: DroppableProvided}) => {
    return (
        <div className="w-[600px] flex flex-col items-center justify-start gap-2" ref={provided?.innerRef} {...provided?.droppableProps}>
            {children}
        </div>
    )
}