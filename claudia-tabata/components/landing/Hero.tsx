"use client";

import { MessageCircle, Sparkles, BookOpen, ArrowRight, Star } from "lucide-react";
import Link from "next/link";

const WHATSAPP = "584244469589";
const WA_MSG = encodeURIComponent("Hola Claudia, me interesa conocer más sobre tus servicios y cursos 😊");

export default function Hero() {
  return (
    <section
      id="inicio"
      style={{
        background: "var(--grad-hero)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "5rem",
      }}
    >
      {/* Background decorations */}
      <div className="orb orb-magenta" style={{ width: 500, height: 500, top: -100, right: -100, opacity: 0.5 }} />
      <div className="orb orb-cyan" style={{ width: 400, height: 400, bottom: -50, left: -100, opacity: 0.4 }} />
      <div className="orb orb-green" style={{ width: 300, height: 300, top: "50%", left: "40%", opacity: 0.2 }} />

      {/* Grid overlay */}
      <div className="bg-grid" style={{ position: "absolute", inset: 0, opacity: 0.4 }} />

      <div className="container" style={{ position: "relative", zIndex: 1, padding: "5rem 1.5rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }}
          className="hero-grid"
        >
          {/* Left — Text */}
          <div style={{ animation: "fade-in-up 0.8s ease forwards" }}>
            {/* Badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              background: "rgba(233, 30, 140, 0.15)",
              border: "1px solid rgba(233, 30, 140, 0.3)",
              borderRadius: "var(--radius-full)",
              padding: "0.35rem 1rem",
              marginBottom: "1.5rem",
            }}>
              <Sparkles size={14} color="#E91E8C" />
              <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#E91E8C", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Prof. Educación Especial
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 700,
              color: "white",
              lineHeight: 1.15,
              marginBottom: "1.5rem",
            }}>
              Transformando{" "}
              <span style={{
                background: "linear-gradient(135deg, #E91E8C, #00BCD4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                vidas
              </span>{" "}
              a través de la educación especial
            </h1>

            <p style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.75,
              marginBottom: "2.5rem",
              maxWidth: 500,
            }}>
              Profesora licenciada con más de años de experiencia en terapias especializadas, evaluaciones psicopedagógicas y cursos online para familias y profesionales.
            </p>

            {/* Stats */}
            <div style={{
              display: "flex", gap: "2rem", marginBottom: "2.5rem", flexWrap: "wrap",
            }}>
              {[
                { value: "500+", label: "Familias ayudadas" },
                { value: "6", label: "Servicios especializados" },
                { value: "100%", label: "Compromiso" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div style={{
                    fontSize: "1.8rem", fontWeight: 800, color: "white",
                    fontFamily: "'Playfair Display', serif",
                  }}>{value}</div>
                  <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", marginTop: "0.1rem" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${WA_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle size={20} />
                Escríbeme por WhatsApp
              </a>
              <a href="#cursos" className="btn btn-ghost btn-lg">
                <BookOpen size={20} />
                Ver Cursos
              </a>
            </div>
          </div>

          {/* Right — Visual */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", animation: "fade-in-up 1s ease 0.2s both" }}>

            {/* Main image placeholder */}
            <div style={{
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(10px)",
              borderRadius: "var(--radius-xl)",
              aspectRatio: "7/5",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
              padding: "2rem",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Decorative corner dots */}
              <div style={{ position: "absolute", top: 16, left: 16, width: 8, height: 8, borderRadius: "50%", background: "#E91E8C" }} />
              <div style={{ position: "absolute", top: 16, right: 16, width: 8, height: 8, borderRadius: "50%", background: "#00BCD4" }} />
              <div style={{ position: "absolute", bottom: 16, left: 16, width: 8, height: 8, borderRadius: "50%", background: "#4CAF50" }} />
              <div style={{ position: "absolute", bottom: 16, right: 16, width: 8, height: 8, borderRadius: "50%", background: "#E91E8C" }} />


              <div style={{
                textAlign: "center",
                color: "rgba(0,188,212,0.8)",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}>
                <img style={{ width: "100%", height: "100%", borderRadius: "10%", objectFit: "cover" }} src="./claudia.jpeg" alt="" />              </div>

            </div>

            {/* Floating review card */}
            <div style={{
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "var(--radius-md)",
              padding: "1.25rem",
              display: "flex",
              alignItems: "flex-start",
              gap: "1rem",
              animation: "float 5s ease-in-out infinite",
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: "50%",
                background: "linear-gradient(135deg, #E91E8C, #F48EC8)",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, color: "white", fontWeight: 700, fontSize: "1rem",
              }}>M</div>
              <div>
                <div style={{ display: "flex", gap: "2px", marginBottom: "0.4rem" }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} color="#F59E0B" fill="#F59E0B" />)}
                </div>
                <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.84rem", lineHeight: 1.5 }}>
                  &ldquo;Claudia transformó la comunicación de mi hijo. ¡Increíble profesional!&rdquo;
                </p>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem", marginTop: "0.4rem" }}>
                  — María G., mamá de paciente
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "2rem", left: "50%",
        transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
      }}>
        <div style={{
          width: 24, height: 40, border: "2px solid rgba(255,255,255,0.2)",
          borderRadius: 12, display: "flex", justifyContent: "center", paddingTop: "6px",
        }}>
          <div style={{
            width: 4, height: 8, background: "#00BCD4",
            borderRadius: 2, animation: "bounce 1.5s infinite",
          }} />
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.5; }
        }
        .hero-grid {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
