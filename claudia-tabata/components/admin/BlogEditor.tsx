"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createPost, updatePost, type BlogPost } from "@/lib/actions/blog";
import { generateSlug } from "@/lib/utils";
import { ArrowLeft, Save, Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  "Comunicación", "Aprendizaje", "Terapia", "Familia",
  "Educación Especial", "Recursos", "Noticias", "General",
];

type Props = { post?: BlogPost };

export default function BlogEditor({ post }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title:          post?.title          ?? "",
    slug:           post?.slug           ?? "",
    excerpt:        post?.excerpt        ?? "",
    content:        post?.content        ?? "",
    category:       post?.category       ?? "General",
    cover_image_url: post?.cover_image_url ?? "",
    author:         post?.author         ?? "Claudia Tabata",
    is_published:   post?.is_published   ?? false,
    read_time_mins: post?.read_time_mins ?? 5,
  });

  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");

  const handleTitleChange = (val: string) => {
    setForm((f) => ({
      ...f,
      title: val,
      slug: post ? f.slug : generateSlug(val), // don't auto-update slug when editing
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.title || !form.content) {
      setError("El título y el contenido son obligatorios.");
      return;
    }
    startTransition(async () => {
      try {
        if (post) {
          await updatePost(post.$id, form);
        } else {
          await createPost(form);
        }
        router.push("/admin/blog");
        router.refresh();
      } catch (err: unknown) {
        setError("Error al guardar. Verifica que el API key tenga permisos.");
        console.error(err);
      }
    });
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
        <Link href="/admin/blog" style={{
          display: "flex", alignItems: "center", gap: "0.4rem",
          color: "#6B7280", textDecoration: "none", fontSize: "0.88rem",
        }}>
          <ArrowLeft size={16} /> Volver
        </Link>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "#111827" }}>
            {post ? "Editar artículo" : "Nuevo artículo"}
          </h1>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <label style={{
            display: "flex", alignItems: "center", gap: "0.5rem",
            cursor: "pointer", fontSize: "0.88rem", color: "#374151",
          }}>
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={e => setForm({ ...form, is_published: e.target.checked })}
              style={{ width: 16, height: 16 }}
            />
            {form.is_published ? (
              <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "#2E7D32", fontWeight: 600 }}>
                <Eye size={15} /> Publicar
              </span>
            ) : (
              <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "#6B7280" }}>
                <EyeOff size={15} /> Borrador
              </span>
            )}
          </label>
          <button
            type="submit"
            form="blog-form"
            disabled={isPending}
            style={{
              display: "flex", alignItems: "center", gap: "0.5rem",
              background: "linear-gradient(135deg, #E91E8C, #F48EC8)",
              color: "white", border: "none", borderRadius: "2rem",
              padding: "0.65rem 1.35rem", fontWeight: 600,
              fontSize: "0.9rem", cursor: "pointer",
              boxShadow: "0 4px 16px rgba(233,30,140,0.3)",
              opacity: isPending ? 0.75 : 1,
            }}
          >
            {isPending ? <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> : <Save size={16} />}
            {isPending ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </div>

      {error && (
        <div style={{
          background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.25)",
          borderRadius: "0.75rem", padding: "0.875rem 1.25rem",
          color: "#DC2626", fontSize: "0.88rem", marginBottom: "1.5rem",
        }}>
          {error}
        </div>
      )}

      <form id="blog-form" onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "1.5rem" }}>

          {/* Main editor */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* Title */}
            <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <input
                type="text"
                placeholder="Título del artículo..."
                value={form.title}
                onChange={e => handleTitleChange(e.target.value)}
                style={{
                  width: "100%", border: "none", outline: "none",
                  fontSize: "1.5rem", fontFamily: "'Playfair Display', serif",
                  color: "#111827", fontWeight: 700,
                  background: "transparent",
                }}
                required
              />
              <div style={{ marginTop: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ color: "#9CA3AF", fontSize: "0.78rem" }}>Slug:</span>
                <input
                  type="text"
                  value={form.slug}
                  onChange={e => setForm({ ...form, slug: e.target.value })}
                  style={{
                    border: "1px solid #E5E7EB", borderRadius: "0.4rem",
                    padding: "0.2rem 0.5rem", fontSize: "0.78rem",
                    color: "#6B7280", flex: 1, outline: "none",
                  }}
                  placeholder="mi-articulo-url"
                />
              </div>
            </div>

            {/* Excerpt */}
            <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <label style={{ display: "block", fontWeight: 600, fontSize: "0.85rem", color: "#374151", marginBottom: "0.5rem" }}>
                Resumen / Extracto
              </label>
              <textarea
                value={form.excerpt}
                onChange={e => setForm({ ...form, excerpt: e.target.value })}
                placeholder="Breve descripción del artículo (aparece en las tarjetas del blog)..."
                rows={2}
                style={{
                  width: "100%", border: "1px solid #E5E7EB", borderRadius: "0.5rem",
                  padding: "0.75rem", fontSize: "0.9rem", resize: "vertical",
                  fontFamily: "var(--font-sans)", outline: "none", color: "#374151",
                }}
              />
            </div>

            {/* Content editor */}
            <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              {/* Tab bar */}
              <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1rem", borderBottom: "1px solid #F3F4F6", paddingBottom: "0.75rem" }}>
                {(["edit", "preview"] as const).map((tab) => (
                  <button key={tab} type="button" onClick={() => setActiveTab(tab)} style={{
                    padding: "0.4rem 1rem", borderRadius: "0.5rem", border: "none",
                    background: activeTab === tab ? "#E91E8C" : "transparent",
                    color: activeTab === tab ? "white" : "#6B7280",
                    fontWeight: 600, fontSize: "0.82rem", cursor: "pointer",
                  }}>
                    {tab === "edit" ? "✏️ Escribir" : "👁 Vista previa"}
                  </button>
                ))}
                <span style={{ marginLeft: "auto", color: "#9CA3AF", fontSize: "0.75rem", alignSelf: "center" }}>
                  Soporta Markdown
                </span>
              </div>

              {activeTab === "edit" ? (
                <textarea
                  value={form.content}
                  onChange={e => setForm({ ...form, content: e.target.value })}
                  placeholder={`# Título del artículo\n\nEscribe aquí el contenido usando **Markdown**.\n\n## Subtítulo\n\nPuedes usar:\n- **Negritas**\n- *Cursivas*\n- Listas\n- [Links](https://...)\n- Etc.`}
                  rows={20}
                  required
                  style={{
                    width: "100%", border: "1px solid #E5E7EB", borderRadius: "0.5rem",
                    padding: "1rem", fontSize: "0.9rem", resize: "vertical",
                    fontFamily: "'Courier New', monospace", outline: "none",
                    lineHeight: 1.7, color: "#374151",
                  }}
                />
              ) : (
                <div
                  className="blog-preview"
                  style={{
                    minHeight: 400, padding: "1rem",
                    border: "1px solid #E5E7EB", borderRadius: "0.5rem",
                    color: "#374151", lineHeight: 1.75, fontSize: "0.95rem",
                  }}
                  dangerouslySetInnerHTML={{
                    __html: form.content
                      .replace(/^### (.+)$/gm, "<h3>$1</h3>")
                      .replace(/^## (.+)$/gm, "<h2>$1</h2>")
                      .replace(/^# (.+)$/gm, "<h1>$1</h1>")
                      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                      .replace(/\*(.+?)\*/g, "<em>$1</em>")
                      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" style="color:#00BCD4">$1</a>')
                      .replace(/^- (.+)$/gm, "<li>$1</li>")
                      .replace(/\n\n/g, "<br/><br/>") || "<p style='color:#9CA3AF'>El contenido aparecerá aquí...</p>",
                  }}
                />
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* Category */}
            <div style={{ background: "white", borderRadius: "1rem", padding: "1.25rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <label style={{ display: "block", fontWeight: 600, fontSize: "0.85rem", color: "#374151", marginBottom: "0.5rem" }}>
                Categoría
              </label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                style={{
                  width: "100%", padding: "0.65rem 0.875rem",
                  border: "1px solid #E5E7EB", borderRadius: "0.5rem",
                  fontSize: "0.88rem", outline: "none", color: "#374151",
                }}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Cover image */}
            <div style={{ background: "white", borderRadius: "1rem", padding: "1.25rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <label style={{ display: "block", fontWeight: 600, fontSize: "0.85rem", color: "#374151", marginBottom: "0.5rem" }}>
                Imagen de portada (URL)
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={form.cover_image_url}
                onChange={e => setForm({ ...form, cover_image_url: e.target.value })}
                style={{
                  width: "100%", padding: "0.65rem 0.875rem",
                  border: "1px solid #E5E7EB", borderRadius: "0.5rem",
                  fontSize: "0.85rem", outline: "none", color: "#374151",
                }}
              />
              {form.cover_image_url && (
                <img src={form.cover_image_url} alt="preview"
                  style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: "0.5rem", marginTop: "0.75rem" }}
                  onError={e => (e.currentTarget.style.display = "none")}
                />
              )}
            </div>

            {/* Author & Read time */}
            <div style={{ background: "white", borderRadius: "1rem", padding: "1.25rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: 600, fontSize: "0.85rem", color: "#374151", marginBottom: "0.5rem" }}>Autora</label>
                <input type="text" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })}
                  style={{
                    width: "100%", padding: "0.65rem 0.875rem",
                    border: "1px solid #E5E7EB", borderRadius: "0.5rem",
                    fontSize: "0.85rem", outline: "none",
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: 600, fontSize: "0.85rem", color: "#374151", marginBottom: "0.5rem" }}>
                  Tiempo de lectura (min)
                </label>
                <input type="number" min={1} max={60} value={form.read_time_mins}
                  onChange={e => setForm({ ...form, read_time_mins: Number(e.target.value) })}
                  style={{
                    width: "100%", padding: "0.65rem 0.875rem",
                    border: "1px solid #E5E7EB", borderRadius: "0.5rem",
                    fontSize: "0.85rem", outline: "none",
                  }}
                />
              </div>
            </div>

          </div>
        </div>
      </form>

      <style jsx global>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .blog-preview h1 { font-family: 'Playfair Display', serif; font-size: 1.5rem; margin: 1rem 0 0.5rem; }
        .blog-preview h2 { font-family: 'Playfair Display', serif; font-size: 1.25rem; margin: 1rem 0 0.5rem; }
        .blog-preview h3 { font-size: 1.1rem; margin: 0.75rem 0 0.4rem; }
        .blog-preview li { margin-left: 1.5rem; list-style: disc; }
      `}</style>
    </div>
  );
}
