"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CommandSearch } from "./CommandSearch";
import { QuantumCursorEffects } from "./QuantumCursorEffects";
import { RouteProgressBar } from "./RouteProgressBar";
import { ToastHost } from "./ToastHost";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <RouteProgressBar />
      <QuantumCursorEffects />
      <ToastHost />
      <Navbar />
      <CommandSearch />
      <main id="main-content" className="relative z-10 flex-1 w-full">
        <div key={pathname} className="page-fade-enter">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
