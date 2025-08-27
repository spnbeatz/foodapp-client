import Background from "@/assets/images/background.jpg";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

      <div className="w-full h-full flex justify-center items-center relative">
        <img src={Background.src}  className="absolute"/>
        {children}
      </div>

  );
}
