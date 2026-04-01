"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, GraduationCap } from "lucide-react";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre Mí" },
  { href: "#servicios", label: "Servicios" },
  { href: "#cursos", label: "Cursos" },
  { href: "#blog", label: "Blog" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} role="navigation" aria-label="Navegación principal">
      <div className="container">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>

          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
            <div style={{
              width: 42, height: 42,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #E91E8C, #00BCD4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 16px rgba(233,30,140,0.4)",
              flexShrink: 0,
            }}>
              <img style={{ width: 42, height: 42, borderRadius: "50%" }} src="/logo.jpeg" alt="Logo" />
            </div>
            <div>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: "1.1rem",
                color: scrolled ? "white" : "white",
                lineHeight: 1.1,
              }}>
                Claudia Tabata
              </div>
              <div style={{
                fontSize: "0.7rem",
                color: "#00BCD4",
                fontWeight: 500,
                letterSpacing: "0.05em",
              }}>
                Prof. Educación Especial
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}
            className="hidden-mobile">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "0.5rem 1rem",
                  borderRadius: "var(--radius-full)",
                  color: "rgba(255,255,255,0.85)",
                  fontFamily: "var(--font-sans)",
                  fontWeight: 500,
                  fontSize: "0.9rem",
                  transition: "var(--transition-fast)",
                }}
                onMouseEnter={e => {
                  (e.target as HTMLElement).style.color = "#00BCD4";
                  (e.target as HTMLElement).style.background = "rgba(0,188,212,0.1)";
                }}
                onMouseLeave={e => {
                  (e.target as HTMLElement).style.color = "rgba(255,255,255,0.85)";
                  (e.target as HTMLElement).style.background = "none";
                }}
              >
                {link.label}
              </button>
            ))}
            <Link
              href="/login"
              className="btn btn-secondary btn-sm"
              style={{ marginLeft: "0.75rem" }}
            >
              Acceder a Cursos
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="show-mobile"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "var(--radius-sm)",
              padding: "0.5rem",
              cursor: "pointer",
              color: "white",
              display: "flex", alignItems: "center",
            }}
            aria-label="Abrir menú"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div style={{
            marginTop: "1rem",
            background: "rgba(6, 16, 26, 0.98)",
            backdropFilter: "blur(20px)",
            borderRadius: "var(--radius-md)",
            border: "1px solid rgba(0, 188, 212, 0.2)",
            padding: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
          }}>
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  padding: "0.75rem 1rem", borderRadius: "var(--radius-sm)",
                  color: "rgba(255,255,255,0.85)", textAlign: "left",
                  fontFamily: "var(--font-sans)", fontSize: "0.95rem", fontWeight: 500,
                  transition: "var(--transition-fast)",
                }}
              >
                {link.label}
              </button>
            ))}
            <Link href="/login" className="btn btn-secondary" style={{ marginTop: "0.5rem", justifyContent: "center" }}>
              Acceder a Cursos
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .hidden-mobile {
          display: flex !important;
        }
        .show-mobile {
          display: none !important;
        }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
