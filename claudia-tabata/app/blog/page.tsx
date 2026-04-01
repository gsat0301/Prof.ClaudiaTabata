import { getPublishedPosts } from "@/lib/actions/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Link from "next/link";
import { Calendar, Clock, Tag, ArrowRight, Rss } from "lucide-react";

const categoryColors: Record<string, { bg: string; color: string }> = {
  "Comunicación":        { bg: "rgba(233,30,140,0.1)",  color: "#E91E8C" },
  "Aprendizaje":         { bg: "rgba(0,188,212,0.1)",   color: "#00BCD4" },
  "Terapia":             { bg: "rgba(76,175,80,0.1)",   color: "#4CAF50" },
  "Familia":             { bg: "rgba(255,152,0,0.1)",   color: "#FF9800" },
  "Educación Especial":  { bg: "rgba(156,39,176,0.1)",  color: "#9C27B0" },
  "Recursos":            { bg: "rgba(0,150,136,0.1)",   color: "#009688" },
};

const getCategoryStyle = (cat: string) =>
  categoryColors[cat] ?? { bg: "#F3F4F6", color: "#6B7280" };

export const metadata = {
  title: "Blog — Claudia Tabata | Prof. Educación Especial",
  description: "Artículos, consejos y recursos sobre educación especial, terapia comunicativa, dificultades del aprendizaje y más.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "5rem" }}>

        {/* Hero */}
        <section style={{
          background: "linear-gradient(160deg, #06101A 0%, #0A1F2F 50%, #0A2818 100%)",
          padding: "4rem 1.5rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", width: 400, height: 400,
            background: "rgba(233,30,140,0.12)", borderRadius: "50%",
            filter: "blur(60px)", top: -100, right: -80,
          }} />
          <div style={{
            position: "absolute", width: 300, height: 300,
            background: "rgba(0,188,212,0.12)", borderRadius: "50%",
            filter: "blur(60px)", bottom: -60, left: -60,
          }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              background: "rgba(0,188,212,0.12)", border: "1px solid rgba(0,188,212,0.3)",
              borderRadius: "2rem", padding: "0.35rem 1rem", marginBottom: "1.25rem",
            }}>
              <Rss size={14} color="#00BCD4" />
              <span style={{ color: "#00BCD4", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Blog Gratuito
              </span>
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "white", marginBottom: "1rem",
            }}>
              Recursos sobre{" "}
              <span style={{ background: "linear-gradient(135deg,#E91E8C,#00BCD4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                educación especial
              </span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.05rem", maxWidth: 520, margin: "0 auto" }}>
              Artículos gratuitos escritos por Claudia Tabata para familias, docentes y profesionales.
            </p>
          </div>
        </section>

        {/* Posts grid */}
        <section style={{ padding: "4rem 1.5rem", background: "#F8FDFF", minHeight: "50vh" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            {posts.length === 0 ? (
              <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📝</div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#374151", marginBottom: "0.5rem" }}>
                  El blog está en camino
                </h2>
                <p style={{ color: "#9CA3AF" }}>
                  Pronto encontrarás artículos de valor aquí. ¡Suscríbete para ser el primero en saber!
                </p>
              </div>
            ) : (
              <>
                {/* Featured post */}
                {posts[0] && (
                  <Link href={`/blog/${posts[0].slug}`} style={{ textDecoration: "none", display: "block", marginBottom: "2rem" }}>
                    <article style={{
                      background: "white", borderRadius: "1.25rem",
                      overflow: "hidden", display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                      transition: "transform 0.3s, box-shadow 0.3s",
                      border: "1px solid rgba(0,188,212,0.1)",
                    }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                        (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,0,0,0.14)";
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLElement).style.transform = "none";
                        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
                      }}
                    >
                      {/* Image */}
                      <div style={{
                        background: posts[0].cover_image_url
                          ? `url(${posts[0].cover_image_url}) center/cover`
                          : "linear-gradient(135deg, rgba(233,30,140,0.1), rgba(0,188,212,0.1))",
                        minHeight: 300,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {!posts[0].cover_image_url && (
                          <span style={{ fontSize: "4rem", opacity: 0.4 }}>📖</span>
                        )}
                      </div>
                      {/* Content */}
                      <div style={{ padding: "2.5rem" }}>
                        <div style={{
                          display: "inline-flex", alignItems: "center", gap: "0.35rem",
                          ...getCategoryStyle(posts[0].category),
                          borderRadius: "2rem", padding: "0.2rem 0.65rem",
                          fontSize: "0.72rem", fontWeight: 700, marginBottom: "1rem",
                        }}>
                          <Tag size={11} /> {posts[0].category}
                        </div>
                        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", color: "#111827", lineHeight: 1.3, marginBottom: "0.75rem" }}>
                          {posts[0].title}
                        </h2>
                        <p style={{ color: "#6B7280", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                          {posts[0].excerpt}
                        </p>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", color: "#9CA3AF", fontSize: "0.8rem", marginBottom: "1.5rem" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                            <Calendar size={13} />
                            {posts[0].published_at
                              ? new Date(posts[0].published_at).toLocaleDateString("es-VE", { day: "2-digit", month: "long", year: "numeric" })
                              : new Date(posts[0].$createdAt).toLocaleDateString("es-VE", { day: "2-digit", month: "long", year: "numeric" })}
                          </span>
                          <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                            <Clock size={13} /> {posts[0].read_time_mins} min
                          </span>
                        </div>
                        <span style={{
                          display: "inline-flex", alignItems: "center", gap: "0.4rem",
                          color: "#E91E8C", fontWeight: 700, fontSize: "0.9rem",
                        }}>
                          Leer artículo <ArrowRight size={16} />
                        </span>
                      </div>
                    </article>
                  </Link>
                )}

                {/* Rest of posts */}
                {posts.length > 1 && (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
                    {posts.slice(1).map((post) => {
                      const catStyle = getCategoryStyle(post.category);
                      return (
                        <Link key={post.$id} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
                          <article style={{
                            background: "white", borderRadius: "1rem",
                            overflow: "hidden", height: "100%",
                            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                            border: "1px solid rgba(0,0,0,0.05)",
                            transition: "transform 0.3s, box-shadow 0.3s",
                            display: "flex", flexDirection: "column",
                          }}
                            onMouseEnter={e => {
                              (e.currentTarget as HTMLElement).style.transform = "translateY(-5px)";
                              (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 30px rgba(0,0,0,0.12)";
                            }}
                            onMouseLeave={e => {
                              (e.currentTarget as HTMLElement).style.transform = "none";
                              (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)";
                            }}
                          >
                            <div style={{
                              width: "100%", aspectRatio: "16/9",
                              background: post.cover_image_url
                                ? `url(${post.cover_image_url}) center/cover`
                                : "linear-gradient(135deg, rgba(0,188,212,0.08), rgba(76,175,80,0.08))",
                              display: "flex", alignItems: "center", justifyContent: "center",
                            }}>
                              {!post.cover_image_url && <span style={{ fontSize: "2.5rem", opacity: 0.35 }}>📝</span>}
                            </div>
                            <div style={{ padding: "1.25rem", flex: 1, display: "flex", flexDirection: "column" }}>
                              <span style={{
                                ...catStyle, display: "inline-flex", alignItems: "center", gap: "0.3rem",
                                borderRadius: "2rem", padding: "0.18rem 0.6rem",
                                fontSize: "0.7rem", fontWeight: 700, alignSelf: "flex-start", marginBottom: "0.65rem",
                              }}>
                                <Tag size={10} /> {post.category}
                              </span>
                              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", color: "#111827", lineHeight: 1.4, marginBottom: "0.5rem", flex: 1 }}>
                                {post.title}
                              </h3>
                              <p style={{ color: "#6B7280", fontSize: "0.83rem", lineHeight: 1.6, marginBottom: "1rem" }}>
                                {post.excerpt?.slice(0, 120)}{post.excerpt?.length > 120 ? "..." : ""}
                              </p>
                              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
                                <span style={{ color: "#9CA3AF", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                                  <Clock size={11} /> {post.read_time_mins} min
                                </span>
                                <span style={{ color: "#00BCD4", fontWeight: 600, fontSize: "0.82rem", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                                  Leer <ArrowRight size={13} />
                                </span>
                              </div>
                            </div>
                          </article>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
