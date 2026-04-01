"use client";

import { CheckCircle, Award, Heart, BookOpen } from "lucide-react";

const credentials = [
  "Licenciada en Educación Especial",
  "Especialista en Comunicación Aumentativa",
  "Terapia Cognitivo-Conductual certificada",
  "Evaluaciones Psicopedagógicas",
];

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="section" style={{ background: "var(--off-white)" }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "center",
        }}
          className="about-grid"
        >
          {/* Left — Image */}
          <div style={{ position: "relative" }}>
            {/* Main placeholder */}
            <div style={{
              borderRadius: "var(--radius-xl)",
              overflow: "hidden",
              aspectRatio: "4/5",
              background: "linear-gradient(135deg, #E8F5FF, #F0FFF4)",
              border: "3px solid rgba(0,188,212,0.2)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
              position: "relative",
            }}>
              {/* Dashed inner border */}
              <div style={{
                position: "absolute", inset: "12px",
                borderRadius: "calc(var(--radius-xl) - 6px)",
                pointerEvents: "none",
              }} />
              <div style={{
                width: 80, height: 80, borderRadius: "50%",
                background: "linear-gradient(135deg, rgba(0,188,212,0.15), rgba(76,175,80,0.15))",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>

              </div>
              <div style={{ textAlign: "center", color: "#00BCD4", fontSize: "0.9rem", fontWeight: 600 }}>
                <img src="./claudia2.jpeg" alt="" />              </div>
            </div>

            {/* Floating stats card */}
            <div style={{
              position: "absolute",
              bottom: "2rem",
              right: "-2rem",
              background: "white",
              borderRadius: "var(--radius-md)",
              padding: "1.25rem 1.5rem",
              boxShadow: "var(--shadow-lg)",
              border: "1px solid rgba(0,188,212,0.15)",
            }}
              className="about-card"
            >
              <div style={{ display: "flex", gap: "1.5rem" }}>
                {[
                  { icon: <Award size={20} color="#E91E8C" />, value: "10+", label: "Años exp." },
                  { icon: <Heart size={20} color="#4CAF50" />, value: "500+", label: "Familias" },
                ].map(({ icon, value, label }) => (
                  <div key={label} style={{ textAlign: "center" }}>
                    <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.35rem" }}>{icon}</div>
                    <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "#111827", fontFamily: "'Playfair Display', serif" }}>{value}</div>
                    <div style={{ fontSize: "0.75rem", color: "#9CA3AF" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top decoration */}
            <div style={{
              position: "absolute", top: "-1rem", left: "-1rem",
              width: 80, height: 80,
              background: "linear-gradient(135deg, #E91E8C, #F48EC8)",
              borderRadius: "var(--radius-md)",
              opacity: 0.15, zIndex: -1,
            }} />
          </div>

          {/* Right — Content */}
          <div>
            <div className="section-label">Sobre Mí</div>

            <h2 className="section-title" style={{ textAlign: "left", marginBottom: "1.25rem" }}>
              Dedicada al{" "}
              <span className="gradient-text-cyan">desarrollo integral</span>{" "}
              de cada persona
            </h2>

            <p style={{ color: "var(--gray-600)", lineHeight: 1.8, marginBottom: "1rem", fontSize: "1rem" }}>
              Soy Claudia Tabata, Profesora Licenciada en Educación Especial con formación especializada en terapias de comunicación, aprendizaje y desarrollo cognitivo.
            </p>
            <p style={{ color: "var(--gray-600)", lineHeight: 1.8, marginBottom: "2rem", fontSize: "1rem" }}>
              Mi pasión es acompañar a niños, jóvenes y sus familias en un proceso de aprendizaje personalizado, usando estrategias innovadoras que potencien el desarrollo de cada individuo.
            </p>

            {/* Credentials */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2.5rem" }}>
              {credentials.map((c) => (
                <div key={c} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <CheckCircle size={18} color="#4CAF50" />
                  <span style={{ color: "var(--gray-700)", fontSize: "0.95rem" }}>{c}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="#servicios" className="btn btn-secondary">
                <BookOpen size={18} />
                Ver mis servicios
              </a>
              <a
                href={`https://wa.me/584244469589?text=${encodeURIComponent("Hola Claudia, me gustaría conocerte y saber más sobre tu trabajo")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Conversemos
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-grid {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .about-card {
            right: 0 !important;
            bottom: -1rem !important;
          }
        }
      `}</style>
    </section>
  );
}
