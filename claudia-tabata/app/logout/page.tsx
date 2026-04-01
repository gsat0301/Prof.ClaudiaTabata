"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    // Clear the server-side session cookie
    fetch("/api/auth/session", { method: "DELETE" })
      .catch(() => {/* ignorar errores */})
      .finally(() => {
        router.push("/login");
      });
  }, [router]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--grad-hero)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: "1rem",
      color: "white",
    }}>
      <Loader2 size={40} style={{ animation: "spin 1s linear infinite", color: "#00BCD4" }} />
      <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.75)" }}>Cerrando sesión...</p>
      <style jsx global>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
