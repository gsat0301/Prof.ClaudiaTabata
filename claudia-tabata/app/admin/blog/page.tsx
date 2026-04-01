import { getAllPosts, deletePost } from "@/lib/actions/blog";
import Link from "next/link";
import { Plus, Edit2, Trash2, Eye, EyeOff, FileText } from "lucide-react";

export default async function AdminBlogPage() {
  const posts = await getAllPosts();

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: "#111827" }}>
            Blog
          </h1>
          <p style={{ color: "#6B7280", fontSize: "0.9rem" }}>
            {posts.length} {posts.length === 1 ? "artículo" : "artículos"} en total
          </p>
        </div>
        <Link href="/admin/blog/nueva" style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          background: "linear-gradient(135deg, #E91E8C, #F48EC8)",
          color: "white", borderRadius: "2rem", padding: "0.65rem 1.35rem",
          fontWeight: 600, fontSize: "0.9rem", textDecoration: "none",
          boxShadow: "0 4px 16px rgba(233,30,140,0.3)",
        }}>
          <Plus size={18} /> Nuevo artículo
        </Link>
      </div>

      {/* Table */}
      {posts.length === 0 ? (
        <div style={{
          background: "white", borderRadius: "1rem",
          padding: "4rem 2rem", textAlign: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}>
          <FileText size={48} color="#D1D5DB" style={{ margin: "0 auto 1rem" }} />
          <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#374151", marginBottom: "0.5rem" }}>
            No hay artículos todavía
          </h3>
          <p style={{ color: "#9CA3AF", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
            Crea tu primer artículo para empezar el blog.
          </p>
          <Link href="/admin/blog/nueva" style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: "linear-gradient(135deg, #E91E8C, #F48EC8)",
            color: "white", borderRadius: "2rem", padding: "0.65rem 1.5rem",
            fontWeight: 600, textDecoration: "none",
          }}>
            <Plus size={16} /> Crear primer artículo
          </Link>
        </div>
      ) : (
        <div style={{
          background: "white", borderRadius: "1rem",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          overflow: "hidden",
          border: "1px solid rgba(0,0,0,0.05)",
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #F3F4F6" }}>
                {["Título", "Categoría", "Estado", "Fecha", "Acciones"].map((h) => (
                  <th key={h} style={{
                    padding: "0.875rem 1.25rem", textAlign: "left",
                    fontSize: "0.75rem", fontWeight: 700, color: "#6B7280",
                    letterSpacing: "0.05em", textTransform: "uppercase",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {posts.map((post, i) => (
                <tr key={post.$id} style={{
                  borderBottom: i < posts.length - 1 ? "1px solid #F9FAFB" : "none",
                }}>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ fontWeight: 600, color: "#111827", fontSize: "0.9rem", marginBottom: "0.2rem" }}>
                      {post.title}
                    </div>
                    <div style={{ color: "#9CA3AF", fontSize: "0.75rem" }}>
                      /{post.slug}
                    </div>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <span style={{
                      background: "#EDE9FE", color: "#7C3AED",
                      borderRadius: "2rem", padding: "0.2rem 0.6rem",
                      fontSize: "0.72rem", fontWeight: 600,
                    }}>
                      {post.category}
                    </span>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: "0.35rem",
                      background: post.is_published ? "rgba(76,175,80,0.1)" : "rgba(156,163,175,0.15)",
                      color: post.is_published ? "#2E7D32" : "#6B7280",
                      borderRadius: "2rem", padding: "0.25rem 0.7rem",
                      fontSize: "0.75rem", fontWeight: 600,
                    }}>
                      {post.is_published ? <Eye size={12} /> : <EyeOff size={12} />}
                      {post.is_published ? "Publicado" : "Borrador"}
                    </span>
                  </td>
                  <td style={{ padding: "1rem 1.25rem", color: "#6B7280", fontSize: "0.82rem" }}>
                    {new Date(post.$createdAt).toLocaleDateString("es-VE", {
                      day: "2-digit", month: "short", year: "numeric",
                    })}
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <Link href={`/admin/blog/${post.$id}`} style={{
                        display: "flex", alignItems: "center", gap: "0.3rem",
                        background: "#EFF6FF", color: "#2563EB",
                        borderRadius: "0.5rem", padding: "0.4rem 0.75rem",
                        fontSize: "0.78rem", fontWeight: 600, textDecoration: "none",
                      }}>
                        <Edit2 size={13} /> Editar
                      </Link>
                      {post.is_published && (
                        <Link href={`/blog/${post.slug}`} target="_blank" style={{
                          display: "flex", alignItems: "center",
                          background: "#F0FFF4", color: "#2E7D32",
                          borderRadius: "0.5rem", padding: "0.4rem 0.75rem",
                          fontSize: "0.78rem", fontWeight: 600, textDecoration: "none",
                        }}>
                          <Eye size={13} />
                        </Link>
                      )}
                      <DeleteButton id={post.$id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function DeleteButton({ id }: { id: string }) {
  return (
    <form action={async () => {
      "use server";
      await deletePost(id);
    }}>
      <button type="submit" style={{
        display: "flex", alignItems: "center",
        background: "#FFF5F5", color: "#DC2626",
        border: "none", cursor: "pointer",
        borderRadius: "0.5rem", padding: "0.4rem 0.75rem",
        fontSize: "0.78rem", fontWeight: 600,
      }}
        onClick={(e) => {
          if (!confirm("¿Seguro que deseas eliminar este artículo?")) e.preventDefault();
        }}
      >
        <Trash2 size={13} />
      </button>
    </form>
  );
}
