import { getPostBySlug, getPublishedPosts } from "@/lib/actions/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, Tag, ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";

// Needed for static generation (optional — remove for always-fresh)
export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Artículo no encontrado" };
  return {
    title: `${post.title} — Claudia Tabata`,
    description: post.excerpt,
  };
}

// Simple markdown → HTML converter
function markdownToHtml(md: string): string {
  return md
    .replace(/^# (.+)$/gm, '<h1 style="font-family:\'Playfair Display\',serif;font-size:2rem;margin:1.5rem 0 0.75rem;color:#111827">$1</h1>')
    .replace(/^## (.+)$/gm, '<h2 style="font-family:\'Playfair Display\',serif;font-size:1.5rem;margin:1.25rem 0 0.5rem;color:#111827">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 style="font-size:1.2rem;margin:1rem 0 0.4rem;color:#1F2937;font-weight:700">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, '<code style="background:#F3F4F6;padding:0.15rem 0.4rem;border-radius:0.3rem;font-size:0.88em;font-family:monospace">$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" style="color:#00BCD4;font-weight:600;text-decoration:underline" target="_blank">$1</a>')
    .replace(/^- (.+)$/gm, '<li style="margin:0.25rem 0 0.25rem 1.5rem;list-style:disc;color:#374151">$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li style="margin:0.25rem 0 0.25rem 1.5rem;list-style:decimal;color:#374151">$2</li>')
    .replace(/^> (.+)$/gm, '<blockquote style="border-left:4px solid #00BCD4;padding:0.75rem 1.25rem;margin:1rem 0;background:rgba(0,188,212,0.06);border-radius:0 0.5rem 0.5rem 0;color:#374151;font-style:italic">$1</blockquote>')
    .replace(/---/g, '<hr style="border:none;border-top:1px solid #E5E7EB;margin:1.5rem 0">')
    .replace(/\n\n/g, "</p><p>")
    .replace(/^(?!<[h|l|b|p|u|o])/gm, "")
    .trim();
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getPostBySlug(slug),
    getPublishedPosts(),
  ]);

  if (!post || !post.is_published) notFound();

  const otherPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);
  const htmlContent = markdownToHtml(post.content);

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "5rem" }}>

        {/* Hero */}
        <section style={{
          background: post.cover_image_url
            ? `linear-gradient(rgba(6,16,26,0.75), rgba(6,16,26,0.85)), url(${post.cover_image_url}) center/cover`
            : "linear-gradient(160deg, #06101A 0%, #0A1F2F 60%, #0A2818 100%)",
          padding: "4rem 1.5rem 3rem",
          textAlign: "center",
        }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.35rem",
              background: "rgba(0,188,212,0.15)", border: "1px solid rgba(0,188,212,0.3)",
              borderRadius: "2rem", padding: "0.2rem 0.7rem",
              color: "#00BCD4", fontSize: "0.75rem", fontWeight: 700,
              marginBottom: "1.25rem",
            }}>
              <Tag size={11} /> {post.category}
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              color: "white", lineHeight: 1.3, marginBottom: "1rem",
            }}>
              {post.title}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.05rem", marginBottom: "1.5rem", lineHeight: 1.6 }}>
              {post.excerpt}
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1.5rem", color: "rgba(255,255,255,0.5)", fontSize: "0.82rem" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                ✍️ {post.author}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <Calendar size={13} />
                {post.published_at
                  ? new Date(post.published_at).toLocaleDateString("es-VE", { day: "2-digit", month: "long", year: "numeric" })
                  : new Date(post.$createdAt).toLocaleDateString("es-VE", { day: "2-digit", month: "long", year: "numeric" })}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <Clock size={13} /> {post.read_time_mins} min de lectura
              </span>
            </div>
          </div>
        </section>

        {/* Content */}
        <section style={{ padding: "3rem 1.5rem", background: "white" }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>

            {/* Back link */}
            <Link href="/blog" style={{
              display: "inline-flex", alignItems: "center", gap: "0.4rem",
              color: "#6B7280", fontSize: "0.88rem", textDecoration: "none",
              marginBottom: "2.5rem",
            }}>
              <ArrowLeft size={15} /> Volver al blog
            </Link>

            {/* Article body */}
            <article>
              <div
                style={{
                  fontSize: "1.05rem", lineHeight: 1.85,
                  color: "#374151", fontFamily: "var(--font-sans)",
                }}
                dangerouslySetInnerHTML={{ __html: `<p>${htmlContent}</p>` }}
              />
            </article>

            {/* WhatsApp CTA */}
            <div style={{
              marginTop: "3rem",
              background: "linear-gradient(135deg, rgba(0,188,212,0.06), rgba(76,175,80,0.06))",
              border: "1px solid rgba(0,188,212,0.15)",
              borderRadius: "1.25rem",
              padding: "2rem",
              textAlign: "center",
            }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "#111827", marginBottom: "0.5rem" }}>
                ¿Tienes alguna pregunta?
              </p>
              <p style={{ color: "#6B7280", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                Escríbeme directamente, con gusto te ayudo.
              </p>
              <a
                href={`https://wa.me/584244469589?text=${encodeURIComponent(`Hola Claudia, leí tu artículo "${post.title}" y tengo una consulta 😊`)}`}
                target="_blank" rel="noopener noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.5rem",
                  background: "linear-gradient(135deg, #25D366, #128C7E)",
                  color: "white", borderRadius: "2rem",
                  padding: "0.75rem 1.75rem", fontWeight: 700,
                  fontSize: "0.95rem", textDecoration: "none",
                  boxShadow: "0 8px 24px rgba(37,211,102,0.3)",
                }}
              >
                <MessageCircle size={18} /> Consultar por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Related posts */}
        {otherPosts.length > 0 && (
          <section style={{ padding: "3rem 1.5rem", background: "#F8FDFF" }}>
            <div style={{ maxWidth: 1280, margin: "0 auto" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "#111827", marginBottom: "1.5rem" }}>
                Más artículos
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem" }}>
                {otherPosts.map((p) => (
                  <Link key={p.$id} href={`/blog/${p.slug}`} style={{ textDecoration: "none" }}>
                    <div style={{
                      background: "white", borderRadius: "1rem",
                      padding: "1.25rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      border: "1px solid rgba(0,0,0,0.05)",
                      transition: "transform 0.2s",
                    }}>
                      <p style={{ color: "#00BCD4", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "0.5rem" }}>
                        {p.category}
                      </p>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", color: "#111827", lineHeight: 1.4, marginBottom: "0.5rem" }}>
                        {p.title}
                      </h3>
                      <span style={{ color: "#E91E8C", fontSize: "0.82rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.25rem" }}>
                        Leer <ArrowRight size={13} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
