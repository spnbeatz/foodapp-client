"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checking, setChecking] = useState(false);
  const { profile } = useAuth();

  useEffect(() => {

    if (!profile) {
      router.push("/auth");
    } else {
      setChecking(false);
      router.push("/");
    }
  }, [router, profile]);

  if (checking) return <p>Ładowanie...</p>; // albo spinner

  return <>{children}</>;
}
