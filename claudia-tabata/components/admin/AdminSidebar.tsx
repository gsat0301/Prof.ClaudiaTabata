"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FileText, Users, BookOpen,
  LogOut, GraduationCap, ChevronRight,
} from "lucide-react";

const navItems = [
  { href: "/admin",            icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/blog",       icon: FileText,        label: "Blog" },
  { href: "/admin/estudiantes",icon: Users,           label: "Estudiantes" },
  { href: "/admin/cursos",     icon: BookOpen,        label: "Cursos" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside style={{
      width: 240,
      minHeight: "100vh",
      background: "linear-gradient(180deg, #06101A 0%, #030A10 100%)",
      borderRight: "1px solid rgba(0,188,212,0.12)",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{
        padding: "1.5rem 1.25rem",
        borderBottom: "1px solid rgba(0,188,212,0.1)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{
            width: 38, height: 38, borderRadius: "50%",
            background: "linear-gradient(135deg, #E91E8C, #00BCD4)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 12px rgba(233,30,140,0.3)",
            flexShrink: 0,
          }}>
            <GraduationCap size={19} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", color: "white", fontWeight: 700, fontSize: "0.95rem", lineHeight: 1.1 }}>
              Claudia Tabata
            </div>
            <div style={{ color: "#00BCD4", fontSize: "0.65rem", letterSpacing: "0.08em" }}>
              PANEL ADMIN
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: "1rem 0.75rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              style={{
                display: "flex", alignItems: "center",
                gap: "0.75rem", padding: "0.65rem 0.875rem",
                borderRadius: "0.625rem",
                textDecoration: "none",
                background: active ? "rgba(0,188,212,0.12)" : "transparent",
                color: active ? "#00BCD4" : "rgba(255,255,255,0.6)",
                fontWeight: active ? 600 : 400,
                fontSize: "0.88rem",
                borderLeft: active ? "2px solid #00BCD4" : "2px solid transparent",
                transition: "all 0.15s ease",
              }}
            >
              <Icon size={17} />
              {label}
              {active && <ChevronRight size={14} style={{ marginLeft: "auto", opacity: 0.6 }} />}
            </Link>
          );
        })}
      </nav>

      {/* Footer links */}
      <div style={{ padding: "1rem 0.75rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <Link href="/" style={{
          display: "flex", alignItems: "center", gap: "0.75rem",
          padding: "0.65rem 0.875rem", borderRadius: "0.625rem",
          textDecoration: "none", color: "rgba(255,255,255,0.4)",
          fontSize: "0.82rem", transition: "color 0.15s",
        }}>
          ← Ver sitio público
        </Link>
        <Link href="/logout" style={{
          display: "flex", alignItems: "center", gap: "0.75rem",
          padding: "0.65rem 0.875rem", borderRadius: "0.625rem",
          textDecoration: "none", color: "rgba(255,100,100,0.7)",
          fontSize: "0.82rem",
        }}>
          <LogOut size={15} /> Cerrar Sesión
        </Link>
      </div>
    </aside>
  );
}
