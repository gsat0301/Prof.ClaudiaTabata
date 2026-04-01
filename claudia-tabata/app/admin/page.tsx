import { getDashboardStats } from "@/lib/actions/admin";
import { getAllPosts } from "@/lib/actions/blog";
import { BookOpen, Users, FileText, TrendingUp, Plus } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const [stats, posts] = await Promise.all([
    getDashboardStats(),
    getAllPosts(),
  ]);

  const recentPosts = posts.slice(0, 5);

  const statCards = [
    { label: "Cursos",        value: stats.totalCourses,     icon: BookOpen, color: "#00BCD4", bg: "rgba(0,188,212,0.08)" },
    { label: "Estudiantes",   value: stats.totalUsers,       icon: Users,    color: "#4CAF50", bg: "rgba(76,175,80,0.08)" },
    { label: "Inscripciones", value: stats.totalEnrollments, icon: TrendingUp, color: "#E91E8C", bg: "rgba(233,30,140,0.08)" },
    { label: "Posts del Blog",value: stats.totalPosts,       icon: FileText, color: "#9C27B0", bg: "rgba(156,39,176,0.08)" },
  ];

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: "#111827", marginBottom: "0.25rem" }}>
          Dashboard
        </h1>
        <p style={{ color: "#6B7280", fontSize: "0.9rem" }}>
          Bienvenida, Claudia. Aquí tienes un resumen de tu plataforma.
        </p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.25rem", marginBottom: "2.5rem" }}>
        {statCards.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} style={{
            background: "white", borderRadius: "1rem",
            padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            border: "1px solid rgba(0,0,0,0.05)",
            display: "flex", alignItems: "center", gap: "1.25rem",
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: "0.875rem",
              background: bg, display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <Icon size={24} color={color} />
            </div>
            <div>
              <div style={{ fontSize: "1.9rem", fontWeight: 800, color: "#111827", lineHeight: 1, fontFamily: "'Playfair Display', serif" }}>
                {value}
              </div>
              <div style={{ fontSize: "0.8rem", color: "#9CA3AF", marginTop: "0.2rem" }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        {/* Recent Blog Posts */}
        <div style={{
          background: "white", borderRadius: "1rem",
          padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          border: "1px solid rgba(0,0,0,0.05)",
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "#111827" }}>
              Posts Recientes
            </h2>
            <Link href="/admin/blog/nueva" style={{
              display: "flex", alignItems: "center", gap: "0.35rem",
              background: "linear-gradient(135deg, #E91E8C, #F48EC8)",
              color: "white", borderRadius: "2rem",
              padding: "0.4rem 0.875rem", fontSize: "0.78rem",
              fontWeight: 600, textDecoration: "none",
            }}>
              <Plus size={14} /> Nuevo
            </Link>
          </div>

          {recentPosts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "#9CA3AF" }}>
              <FileText size={32} style={{ opacity: 0.4, margin: "0 auto 0.75rem" }} />
              <p style={{ fontSize: "0.85rem" }}>No hay posts aún.</p>
              <Link href="/admin/blog/nueva" style={{ color: "#E91E8C", fontSize: "0.82rem", fontWeight: 600 }}>
                Crear el primero →
              </Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {recentPosts.map((post) => (
                <Link key={post.$id} href={`/admin/blog/${post.$id}`} style={{
                  display: "flex", alignItems: "center", gap: "0.875rem",
                  padding: "0.75rem", borderRadius: "0.625rem",
                  background: "#F9FAFB", textDecoration: "none",
                  transition: "background 0.15s",
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
                    background: post.is_published ? "#4CAF50" : "#9CA3AF",
                  }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "#111827", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {post.title}
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "#9CA3AF" }}>
                      {post.is_published ? "✅ Publicado" : "⏸ Borrador"} · {post.category}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Quick access */}
        <div style={{
          background: "white", borderRadius: "1rem",
          padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          border: "1px solid rgba(0,0,0,0.05)",
        }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "#111827", marginBottom: "1.25rem" }}>
            Acciones Rápidas
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              { href: "/admin/blog/nueva", label: "✏️ Escribir nuevo post", color: "#E91E8C" },
              { href: "/admin/blog", label: "📝 Administrar blog", color: "#9C27B0" },
              { href: "/admin/estudiantes", label: "👥 Ver estudiantes", color: "#00BCD4" },
              { href: "/admin/cursos", label: "📚 Ver cursos", color: "#4CAF50" },
              { href: "/blog", label: "🌐 Ver blog público ↗", color: "#374151" },
            ].map(({ href, label, color }) => (
              <Link key={href} href={href} style={{
                display: "block", padding: "0.75rem 1rem",
                borderRadius: "0.625rem", textDecoration: "none",
                background: "#F9FAFB", color, fontWeight: 500,
                fontSize: "0.88rem", transition: "background 0.15s",
                border: "1px solid rgba(0,0,0,0.04)",
              }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
