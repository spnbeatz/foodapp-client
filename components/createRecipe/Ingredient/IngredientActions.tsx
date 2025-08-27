import { Icon } from "@/components/icon";

type IngredientActionsProps = {
  expanded: boolean;
  onDelete: () => void;
  onToggleExpand: () => void;
};

export const IngredientActions = ({ expanded, onDelete, onToggleExpand }: IngredientActionsProps) => (
  <>
    <div className={`absolute right-2 ${expanded ? "top-3" : ""} flex flex-row items-center justify-center gap-4 cursor-pointer`}>
      <Icon name="delete" className="w-4 h-4" onClick={onDelete} />
    </div>
    {expanded && <div
      className="w-full h-2 hover:bg-default-100 duration-200 py-1.5 absolute bottom-0 left-0 flex justify-center items-center"
      onClick={onToggleExpand}
    >
      <Icon name="down" className={`w-4 h-4 ${!expanded ? "" : "rotate-180"} duration-250`} />
    </div>}
  </>
);
