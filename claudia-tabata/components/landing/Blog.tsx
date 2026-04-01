"use client";

import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import Link from "next/link";

const posts = [
  {
    id: "comunicacion-aumentativa-ninos",
    slug: "comunicacion-aumentativa-ninos",
    title: "¿Qué es la Comunicación Aumentativa y cómo puede ayudar a tu hijo?",
    excerpt:
      "La Comunicación Aumentativa y Alternativa (CAA) es un conjunto de estrategias que apoyan o reemplazan el habla cuando esta es difícil o imposible...",
    category: "Comunicación",
    categoryColor: "#E91E8C",
    date: "25 Mar 2026",
    readTime: "5 min",
  },
  {
    id: "senales-dislexia",
    slug: "senales-dislexia-ninos",
    title: "10 señales tempranas de dislexia que todo padre debe conocer",
    excerpt:
      "La dislexia es una de las dificultades del aprendizaje más comunes. Detectarla a tiempo hace una enorme diferencia en el desarrollo del niño...",
    category: "Aprendizaje",
    categoryColor: "#00BCD4",
    date: "18 Mar 2026",
    readTime: "7 min",
  },
  {
    id: "juego-terapeutico",
    slug: "beneficios-terapia-juego",
    title: "Los beneficios de la terapia basada en juego que te sorprenderán",
    excerpt:
      "El juego no es solo diversión: es la forma natural en que los niños aprenden, procesan emociones y desarrollan habilidades esenciales...",
    category: "Terapia",
    categoryColor: "#4CAF50",
    date: "10 Mar 2026",
    readTime: "6 min",
  },
];

function BlogCard({ post }: { post: typeof posts[0] }) {
  return (
    <article className="card" style={{ display: "flex", flexDirection: "column" }}>
      {/* Image placeholder */}
      <div style={{
        width: "100%",
        aspectRatio: "16/9",
        background: `linear-gradient(135deg, rgba(0,188,212,0.06), rgba(76,175,80,0.06))`,
        border: "2px dashed rgba(0,188,212,0.25)",
        borderRadius: "var(--radius-md) var(--radius-md) 0 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem",
      }}>
        <div style={{ fontSize: "2rem" }}>📝</div>
        <div style={{ color: "#00BCD4", fontSize: "0.78rem", fontWeight: 600 }}>
          📸 Imagen del artículo
        </div>
        <div style={{ color: "#9CA3AF", fontSize: "0.7rem", textAlign: "center" }}>
          800×450px recomendado
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", flex: 1 }}>
        {/* Category */}
        <span style={{
          display: "inline-flex", alignItems: "center", gap: "0.35rem",
          background: `${post.categoryColor}18`,
          color: post.categoryColor,
          border: `1px solid ${post.categoryColor}33`,
          borderRadius: "var(--radius-full)",
          padding: "0.2rem 0.65rem",
          fontSize: "0.7rem", fontWeight: 700,
          alignSelf: "flex-start",
          marginBottom: "0.75rem",
        }}>
          <Tag size={11} /> {post.category}
        </span>

        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.05rem",
          color: "var(--gray-900)",
          lineHeight: 1.4,
          marginBottom: "0.65rem",
        }}>
          {post.title}
        </h3>

        <p style={{
          color: "var(--gray-600)",
          fontSize: "0.86rem",
          lineHeight: 1.65,
          flex: 1,
          marginBottom: "1rem",
        }}>
          {post.excerpt}
        </p>

        {/* Meta */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          paddingTop: "1rem", borderTop: "1px solid #F3F4F6",
        }}>
          <div style={{ display: "flex", gap: "1rem" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "#9CA3AF", fontSize: "0.78rem" }}>
              <Calendar size={12} /> {post.date}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "#9CA3AF", fontSize: "0.78rem" }}>
              <Clock size={12} /> {post.readTime}
            </span>
          </div>
          <Link
            href={`/blog/${post.slug}`}
            style={{
              display: "flex", alignItems: "center", gap: "0.3rem",
              color: "#00BCD4", fontSize: "0.82rem", fontWeight: 600,
              textDecoration: "none",
              transition: "var(--transition-fast)",
            }}
          >
            Leer <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Blog() {
  return (
    <section id="blog" className="section" style={{
      background: "linear-gradient(180deg, #F0FFF4 0%, #F8FDFF 100%)",
    }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Blog Gratuito</span>
          <h2 className="section-title">
            Recursos y artículos sobre{" "}
            <span className="gradient-text-cyan">educación especial</span>
          </h2>
          <p className="section-subtitle">
            Artículos, consejos y recursos gratuitos para familias, docentes y profesionales que trabajan con personas con necesidades especiales.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.75rem",
          marginBottom: "3rem",
        }}>
          {posts.map((post) => <BlogCard key={post.id} post={post} />)}
        </div>

        {/* Subscribe box */}
        <div style={{
          background: "linear-gradient(135deg, #06101A, #0A1F2F)",
          borderRadius: "var(--radius-xl)",
          padding: "3rem 2rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}>
          <div className="orb orb-magenta" style={{ width: 300, height: 300, top: -100, right: -50, opacity: 0.3 }} />
          <div className="orb orb-cyan" style={{ width: 200, height: 200, bottom: -80, left: -30, opacity: 0.3 }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{
              fontSize: "2.5rem", marginBottom: "0.5rem",
              animation: "float 3s ease-in-out infinite",
              display: "inline-block",
            }}>📬</div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              color: "white", fontSize: "1.75rem", marginBottom: "0.75rem",
            }}>
              Suscríbete al boletín gratuito
            </h3>
            <p style={{ color: "rgba(255,255,255,0.65)", marginBottom: "2rem", fontSize: "0.95rem", maxWidth: 480, margin: "0 auto 1.75rem" }}>
              Recibe artículos, recursos y tips sobre educación especial directamente en tu correo. Sin spam, solo contenido de valor.
            </p>

            {/* Brevo embed placeholder */}
            <form
              onSubmit={(e) => e.preventDefault()}
              style={{
                display: "flex", gap: "0.75rem", maxWidth: 480,
                margin: "0 auto", flexWrap: "wrap", justifyContent: "center",
              }}
            >
              <input
                type="email"
                placeholder="tu@email.com"
                className="form-input"
                style={{
                  flex: 1, minWidth: 220,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                }}
                id="blog-subscribe-email"
              />
              <button type="submit" className="btn btn-primary">
                Suscribirme
              </button>
            </form>
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", marginTop: "0.75rem" }}>
              ✓ Gratis · ✓ Sin spam · ✓ Cancela cuando quieras
            </p>
          </div>
        </div>

        {/* View all link */}
        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <Link href="/blog" className="btn btn-outline" id="view-all-blog">
            Ver todos los artículos
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
