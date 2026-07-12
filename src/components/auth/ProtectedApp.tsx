"use client";

import { ProtectedRoute } from "./ProtectedRoute";
import { useStore } from "@/store/demo-store";

export function ProtectedApp({ children }: { children: React.ReactNode }) {
  const store = useStore();
  return <ProtectedRoute session={store.demoSession}>{children}</ProtectedRoute>;
}

