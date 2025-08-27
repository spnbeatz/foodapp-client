import { PageWrapper } from "@/components/pageWrapper";

export default function RecipesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

    <PageWrapper>
      {children}
    </PageWrapper>

  )
}
