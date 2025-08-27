export const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full h-full max-w-7xl px-6 mx-auto">
      {children}
    </div>
  );
}