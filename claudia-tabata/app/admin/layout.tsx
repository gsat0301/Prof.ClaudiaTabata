import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Client, Account } from "node-appwrite";
import AdminSidebar from "@/components/admin/AdminSidebar";

export const metadata = {
  title: "Panel de Administración — Claudia Tabata",
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Server-side role check: verify the session cookie and admin label
  const cookieStore = await cookies();
  const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? "";
  const sessionSecret =
    cookieStore.get(`a_session_${projectId}`)?.value ??
    cookieStore.get(`a_session_${projectId}_legacy`)?.value;

  if (!sessionSecret) {
    redirect("/login?redirect=/admin");
  }

  try {
    // Build a scoped client with the user's session token
    const endpoint =
      process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ?? "https://nyc.cloud.appwrite.io/v1";
    const client = new Client()
      .setEndpoint(endpoint)
      .setProject(projectId)
      .setSession(sessionSecret);

    const account = new Account(client);
    const user = await account.get();

    if (!user.labels?.includes("admin")) {
      // Authenticated but not admin → send to student dashboard
      redirect("/dashboard");
    }
  } catch {
    // Invalid / expired session
    redirect("/login?redirect=/admin");
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F0F9FF" }}>
      <AdminSidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
        {/* Top bar */}
        <header style={{
          background: "white",
          borderBottom: "1px solid rgba(0,188,212,0.12)",
          padding: "1rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky", top: 0, zIndex: 100,
        }}>
          <div style={{ color: "#374151", fontSize: "0.85rem" }}>
            Panel de Administración
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: "0.5rem",
            background: "rgba(76,175,80,0.1)",
            border: "1px solid rgba(76,175,80,0.3)",
            borderRadius: "2rem",
            padding: "0.3rem 0.85rem",
            fontSize: "0.75rem",
            color: "#2E7D32",
            fontWeight: 600,
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#4CAF50" }} />
            Admin
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: "2rem" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
