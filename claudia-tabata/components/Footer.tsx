"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Heart,
  GraduationCap,
  Share2,
  Camera,
  Tv2,
} from "lucide-react";


const services = [
  "Comunicación Adaptativa y Aumentativa",
  "Dificultades del Aprendizaje",
  "Terapia Cognitivo-Conductual",
  "Terapia Basada en Juego",
  "Adaptaciones Curriculares",
  "Evaluaciones Psicopedagógicas",
];

const quickLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre Mí" },
  { href: "#servicios", label: "Servicios" },
  { href: "#cursos", label: "Cursos Online" },
  { href: "#blog", label: "Blog" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer style={{
      background: "linear-gradient(180deg, #06101A 0%, #030A10 100%)",
      color: "rgba(255,255,255,0.75)",
      borderTop: "1px solid rgba(0,188,212,0.15)",
    }}>
      {/* Main Footer */}
      <div className="container" style={{ padding: "4rem 1.5rem 3rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "3rem",
        }}>

          {/* Brand */}
          <div style={{ gridColumn: "span 1" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
              <div style={{
                width: 44, height: 44, borderRadius: "50%",
                background: "linear-gradient(135deg, #E91E8C, #00BCD4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 16px rgba(233,30,140,0.4)",
              }}>
                <GraduationCap size={22} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem", color: "white" }}>
                  Claudia Tabata
                </div>
                <div style={{ fontSize: "0.7rem", color: "#00BCD4", letterSpacing: "0.05em" }}>
                  Prof. Educación Especial
                </div>
              </div>
            </div>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              Profesora especialista comprometida con el desarrollo integral de cada niño y familia, a través de terapias y estrategias educativas personalizadas.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[
                { Icon: Share2, href: "#", label: "Facebook" },
                { Icon: Camera, href: "#", label: "Instagram" },
                { Icon: Tv2, href: "#", label: "YouTube" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 38, height: 38, borderRadius: "50%",
                    background: "rgba(0,188,212,0.1)",
                    border: "1px solid rgba(0,188,212,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#00BCD4", textDecoration: "none",
                    transition: "var(--transition-fast)",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "#00BCD4";
                    el.style.color = "white";
                    el.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "rgba(0,188,212,0.1)";
                    el.style.color = "#00BCD4";
                    el.style.transform = "none";
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 style={{ color: "white", fontSize: "1rem", fontFamily: "var(--font-sans)", fontWeight: 700, marginBottom: "1.25rem" }}>
              Servicios
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {services.map((s) => (
                <li key={s}>
                  <a href="#servicios" style={{
                    color: "rgba(255,255,255,0.65)", textDecoration: "none",
                    fontSize: "0.87rem", transition: "var(--transition-fast)",
                    display: "flex", alignItems: "center", gap: "0.5rem",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#00BCD4")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
                  >
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#E91E8C", flexShrink: 0 }} />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ color: "white", fontSize: "1rem", fontFamily: "var(--font-sans)", fontWeight: 700, marginBottom: "1.25rem" }}>
              Navegación
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} style={{
                    color: "rgba(255,255,255,0.65)", textDecoration: "none",
                    fontSize: "0.87rem", transition: "var(--transition-fast)",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#4CAF50")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/login" style={{
                  color: "#00BCD4", textDecoration: "none",
                  fontSize: "0.87rem", fontWeight: 600,
                }}>
                  → Acceder a Cursos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ color: "white", fontSize: "1rem", fontFamily: "var(--font-sans)", fontWeight: 700, marginBottom: "1.25rem" }}>
              Contacto
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { Icon: Phone, text: "+58 424 446 9589", href: "https://wa.me/584244469589" },
                { Icon: Mail, text: "contacto@claudiatabata.com", href: "mailto:contacto@claudiatabata.com" },
                { Icon: MapPin, text: "Venezuela", href: "#" },
              ].map(({ Icon, text, href }) => (
                <a key={text} href={href} style={{
                  display: "flex", alignItems: "center", gap: "0.75rem",
                  color: "rgba(255,255,255,0.65)", textDecoration: "none",
                  fontSize: "0.87rem", transition: "var(--transition-fast)",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#4CAF50")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: "rgba(76,175,80,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, color: "#4CAF50",
                  }}>
                    <Icon size={14} />
                  </div>
                  {text}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "1.25rem 1.5rem",
      }}>
        <div className="container" style={{
          display: "flex", flexWrap: "wrap", gap: "1rem",
          alignItems: "center", justifyContent: "space-between",
        }}>
          <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.4)" }}>
            © {new Date().getFullYear()} Claudia Tabata. Todos los derechos reservados.
          </p>
          <p style={{
            fontSize: "0.82rem", color: "rgba(255,255,255,0.4)",
            display: "flex", alignItems: "center", gap: "0.35rem",
          }}>
            Hecho con <Heart size={12} color="#E91E8C" fill="#E91E8C" /> para la educación especial
          </p>
        </div>
      </div>
    </footer>
  );
}
