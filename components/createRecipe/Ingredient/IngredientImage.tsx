type IngredientImageProps = {
  image: string;
  id: string;
  expanded: boolean;
};

export const IngredientImage = ({ image, id, expanded }: IngredientImageProps) => (
  <div className="flex flex-row justify-center items-center gap-4">
    <img
      src={image}
      alt={id}
      className={`${expanded ? "w-15 h-15" : "w-5 h-5"} object-cover rounded duration-200`}
    />
    <span className="font-medium text-sm">{id}</span>
  </div>
);
