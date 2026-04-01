"use client";

import { useEffect } from "react";
import { client } from "@/lib/appwrite-client";

/**
 * AppwritePing — pings the Appwrite backend on app load to verify connectivity.
 * This component renders nothing visible; it exists only for the side effect.
 */
export default function AppwritePing() {
  useEffect(() => {
    client
      .ping()
      .then(() => {
        console.log("[Appwrite] ✅ Conexión verificada — ClaudiaTabata project OK");
      })
      .catch((err: unknown) => {
        console.warn("[Appwrite] ⚠️ No se pudo conectar al backend:", err);
      });
  }, []);

  return null;
}
