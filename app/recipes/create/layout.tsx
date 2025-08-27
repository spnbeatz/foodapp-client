import { PageWrapper } from "@/components/pageWrapper";
import { RecipeProvider } from "@/context/RecipeContext";

export default function CreateRecipeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageWrapper>
      <RecipeProvider>
        {children}
      </RecipeProvider>
    </PageWrapper>
  );
}