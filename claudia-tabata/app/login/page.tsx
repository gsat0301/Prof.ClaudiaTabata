"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, GraduationCap, AlertCircle, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Llamar a la API route server-side que crea la sesión con Appwrite,
      // establece la cookie y devuelve el rol del usuario.
      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });

      const data = await res.json() as {
        ok?: boolean;
        redirect?: string;
        labels?: string[];
        error?: string;
        code?: number;
      };

      if (!res.ok) {
        const code = data.code ?? res.status;
        if (code === 401) {
          setError("Credenciales incorrectas. Verifica tu email y contraseña.");
        } else if (res.status === 429) {
          setError("Demasiados intentos. Espera un momento e intenta de nuevo.");
        } else {
          setError(data.error ?? "Error al iniciar sesión. Intenta nuevamente.");
        }
        setLoading(false);
        return;
      }

      console.debug("[Login] Labels:", data.labels, "→ redirect:", data.redirect);

      // Redirigir según el rol devuelto por el servidor
      router.push(data.redirect ?? "/dashboard");
    } catch (err) {
      setLoading(false);
      console.error("[Login Error]", err);
      setError("No se pudo conectar con el servidor. Verifica tu conexión a internet.");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--grad-hero)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem 1.5rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background orbs */}
      <div className="orb orb-magenta" style={{ width: 400, height: 400, top: -100, right: -100 }} />
      <div className="orb orb-cyan" style={{ width: 300, height: 300, bottom: -80, left: -80 }} />
      <div className="bg-grid" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />

      <div style={{ width: "100%", maxWidth: 440, position: "relative", zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <Link href="/" style={{ textDecoration: "none", display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%",
              background: "linear-gradient(135deg, #E91E8C, #00BCD4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 8px 32px rgba(233,30,140,0.4)",
            }}>
              <GraduationCap size={30} color="white" />
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.4rem", color: "white" }}>
                Claudia Tabata
              </div>
              <div style={{ color: "#00BCD4", fontSize: "0.8rem" }}>Plataforma de Cursos</div>
            </div>
          </Link>
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(255,255,255,0.95)",
          borderRadius: "var(--radius-xl)",
          padding: "2.5rem",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          border: "1px solid rgba(255,255,255,0.3)",
        }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.75rem",
            color: "var(--gray-900)",
            marginBottom: "0.35rem",
            textAlign: "center",
          }}>
            Iniciar Sesión
          </h1>
          <p style={{
            textAlign: "center",
            color: "var(--gray-600)",
            fontSize: "0.88rem",
            marginBottom: "2rem",
          }}>
            Accede a tu área de cursos
          </p>

          {error && (
            <div style={{
              display: "flex", alignItems: "flex-start", gap: "0.75rem",
              background: "rgba(233,30,140,0.08)",
              border: "1px solid rgba(233,30,140,0.25)",
              borderRadius: "var(--radius-md)",
              padding: "0.875rem 1rem",
              marginBottom: "1.5rem",
              color: "#c0185f",
              fontSize: "0.85rem",
            }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ marginBottom: "1.25rem" }}>
              <label className="form-label" htmlFor="login-email">Correo electrónico</label>
              <div style={{ position: "relative" }}>
                <Mail size={18} style={{
                  position: "absolute", left: "1rem", top: "50%",
                  transform: "translateY(-50%)", color: "#9CA3AF",
                }} />
                <input
                  id="login-email"
                  type="email"
                  className="form-input"
                  placeholder="tu@email.com"
                  style={{ paddingLeft: "2.75rem" }}
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                  autoComplete="email"
                  disabled={loading}
                />
              </div>
            </div>

            <div style={{ marginBottom: "1.75rem" }}>
              <label className="form-label" htmlFor="login-password">Contraseña</label>
              <div style={{ position: "relative" }}>
                <Lock size={18} style={{
                  position: "absolute", left: "1rem", top: "50%",
                  transform: "translateY(-50%)", color: "#9CA3AF",
                }} />
                <input
                  id="login-password"
                  type={showPass ? "text" : "password"}
                  className="form-input"
                  placeholder="••••••••"
                  style={{ paddingLeft: "2.75rem", paddingRight: "3rem" }}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                  autoComplete="current-password"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: "absolute", right: "1rem", top: "50%",
                    transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer",
                    color: "#9CA3AF", padding: 0, display: "flex",
                  }}
                  aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-secondary btn-lg"
              id="login-submit"
              disabled={loading}
              style={{ width: "100%", justifyContent: "center", gap: "0.5rem", opacity: loading ? 0.8 : 1 }}
            >
              {loading ? (
                <>
                  <Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} />
                  Verificando...
                </>
              ) : "Iniciar Sesión"}
            </button>
          </form>

          <div style={{
            marginTop: "1.75rem",
            paddingTop: "1.75rem",
            borderTop: "1px solid #F3F4F6",
            textAlign: "center",
          }}>
            <p style={{ color: "var(--gray-600)", fontSize: "0.85rem", marginBottom: "1rem" }}>
              ¿No tienes cuenta? El acceso es por invitación.
            </p>
            <a
              href={`https://wa.me/584244469589?text=${encodeURIComponent("Hola Claudia, me interesa acceder a tus cursos online 😊")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ width: "100%", justifyContent: "center" }}
              id="login-wa-contact"
            >
              Contactar para obtener acceso
            </a>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <Link href="/" style={{
            color: "rgba(255,255,255,0.6)", fontSize: "0.85rem",
            textDecoration: "none",
          }}>
            ← Volver al sitio principal
          </Link>
        </div>
      </div>

      <style jsx global>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
