"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { account } from "@/lib/appwrite-client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Link from "next/link";
import { BookOpen, LogOut, User, Lock, GraduationCap } from "lucide-react";
import type { Models } from "appwrite";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    account.get()
      .then(setUser)
      .catch(() => router.replace("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh", background: "var(--grad-hero)",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ width: 40, height: 40, border: "3px solid rgba(0,188,212,0.3)", borderTopColor: "#00BCD4", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
        <style jsx global>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!user) return null;

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "5rem", minHeight: "100vh", background: "#F0F9FF" }}>
        {/* Header */}
        <section style={{
          background: "linear-gradient(135deg, #06101A, #0A2818)",
          padding: "3rem 1.5rem",
          marginBottom: "2rem",
        }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{
                width: 56, height: 56, borderRadius: "50%",
                background: "linear-gradient(135deg, #E91E8C, #00BCD4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.4rem", fontWeight: 800, color: "white",
              }}>
                {(user.name || user.email)[0].toUpperCase()}
              </div>
              <div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginBottom: "0.2rem" }}>Bienvenida/o de vuelta</div>
                <h1 style={{ fontFamily: "'Playfair Display', serif", color: "white", fontSize: "1.4rem" }}>
                  {user.name || user.email}
                </h1>
              </div>
            </div>
            <Link href="/logout" style={{
              display: "flex", alignItems: "center", gap: "0.5rem",
              color: "rgba(255,255,255,0.5)", textDecoration: "none",
              fontSize: "0.85rem",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: "0.5rem 1rem", borderRadius: "2rem",
            }}>
              <LogOut size={15} /> Cerrar sesión
            </Link>
          </div>
        </section>

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem 4rem" }}>

          {/* Info card */}
          <div style={{
            background: "white", borderRadius: "1.25rem",
            padding: "2rem", marginBottom: "2rem",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            border: "1px solid rgba(0,188,212,0.1)",
            display: "flex", alignItems: "flex-start", gap: "1.25rem",
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: "0.875rem",
              background: "rgba(0,188,212,0.1)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <User size={22} color="#00BCD4" />
            </div>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#111827", marginBottom: "0.35rem" }}>
                Tu Cuenta
              </h2>
              <div style={{ color: "#6B7280", fontSize: "0.88rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                <span>📧 {user.email}</span>
                {user.phone && <span>📱 {user.phone}</span>}
              </div>
            </div>
          </div>

          {/* Courses placeholder */}
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "#111827", marginBottom: "1.25rem" }}>
            Mis Cursos
          </h2>

          <div style={{
            background: "white", borderRadius: "1.25rem",
            padding: "3rem 2rem", textAlign: "center",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          }}>
            <div style={{
              width: 70, height: 70, borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(233,30,140,0.1), rgba(0,188,212,0.1))",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 1.25rem",
            }}>
              <GraduationCap size={32} color="#00BCD4" />
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#374151", marginBottom: "0.5rem" }}>
              Tus cursos aparecerán aquí
            </h3>
            <p style={{ color: "#9CA3AF", fontSize: "0.9rem", maxWidth: 380, margin: "0 auto 1.5rem" }}>
              Una vez que Claudia te inscriba en un curso, lo verás en esta sección con acceso completo al contenido.
            </p>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              background: "rgba(0,188,212,0.08)", border: "1px solid rgba(0,188,212,0.2)",
              borderRadius: "0.75rem", padding: "0.75rem 1.25rem",
              color: "#374151", fontSize: "0.88rem",
            }}>
              <Lock size={15} color="#00BCD4" />
              Acceso por invitación de Claudia Tabata
            </div>
          </div>

          {/* Resources */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.25rem", marginTop: "2rem" }}>
            {[
              { icon: BookOpen, title: "Blog Gratuito", desc: "Artículos y recursos de educación especial", href: "/blog", color: "#E91E8C" },
              { icon: GraduationCap, title: "Servicios", desc: "Conoce todos mis servicios terapéuticos", href: "/#servicios", color: "#4CAF50" },
            ].map(({ icon: Icon, title, desc, href, color }) => (
              <Link key={href} href={href} style={{ textDecoration: "none" }}>
                <div style={{
                  background: "white", borderRadius: "1rem",
                  padding: "1.5rem", display: "flex", gap: "1rem", alignItems: "flex-start",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  border: "1px solid rgba(0,0,0,0.04)",
                  transition: "transform 0.2s",
                }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-3px)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                >
                  <div style={{
                    width: 42, height: 42, borderRadius: "0.75rem",
                    background: `${color}18`,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <Icon size={20} color={color} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#111827", marginBottom: "0.25rem" }}>{title}</div>
                    <div style={{ color: "#6B7280", fontSize: "0.82rem" }}>{desc}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
