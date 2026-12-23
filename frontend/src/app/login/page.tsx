"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/");
  }, [router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 text-sm" style={{ color: "var(--text-muted)" }}>
      Open access enabled — redirecting to MVSR Quantum Nexus...
    </div>
  );
}
