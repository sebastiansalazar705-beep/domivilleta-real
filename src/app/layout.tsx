import type { Metadata } from "next";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { ProtectedApp } from "@/components/auth/ProtectedApp";
import { StoreProvider } from "@/store/demo-store";

export const metadata: Metadata = {
  title: "DomiVilleta Demo Publica",
  description: "Demo navegable de domicilios locales para Villeta, Cundinamarca"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <StoreProvider>
          <Header />
          <main className="min-h-screen pb-20 lg:pb-8">
            <ProtectedApp>{children}</ProtectedApp>
          </main>
          <BottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
