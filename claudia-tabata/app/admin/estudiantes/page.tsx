import { getStudents } from "@/lib/actions/admin";
import { Users, CheckCircle, XCircle, BookOpen, Mail } from "lucide-react";

export default async function EstudiantesPage() {
  const students = await getStudents();

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: "#111827" }}>
          Estudiantes
        </h1>
        <p style={{ color: "#6B7280", fontSize: "0.9rem" }}>
          {students.length} {students.length === 1 ? "usuario registrado" : "usuarios registrados"}
        </p>
      </div>

      {students.length === 0 ? (
        <div style={{
          background: "white", borderRadius: "1rem", padding: "4rem 2rem",
          textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}>
          <Users size={48} color="#D1D5DB" style={{ margin: "0 auto 1rem" }} />
          <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#374151", marginBottom: "0.5rem" }}>
            No hay estudiantes aún
          </h3>
          <p style={{ color: "#9CA3AF", fontSize: "0.9rem" }}>
            Los estudiantes aparecerán aquí cuando crees sus cuentas en Appwrite → Auth.
          </p>
        </div>
      ) : (
        <div style={{
          background: "white", borderRadius: "1rem",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          overflow: "hidden", border: "1px solid rgba(0,0,0,0.05)",
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #F3F4F6" }}>
                {["Nombre", "Email", "Estado", "Cursos", "Etiquetas", "Registro"].map(h => (
                  <th key={h} style={{
                    padding: "0.875rem 1.25rem", textAlign: "left",
                    fontSize: "0.75rem", fontWeight: 700, color: "#6B7280",
                    letterSpacing: "0.05em", textTransform: "uppercase",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={s.id} style={{ borderBottom: i < students.length - 1 ? "1px solid #F9FAFB" : "none" }}>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: "50%",
                        background: "linear-gradient(135deg, rgba(0,188,212,0.2), rgba(76,175,80,0.2))",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontWeight: 700, color: "#00BCD4", fontSize: "0.9rem", flexShrink: 0,
                      }}>
                        {(s.name || s.email)[0]?.toUpperCase() ?? "?"}
                      </div>
                      <span style={{ fontWeight: 600, color: "#111827", fontSize: "0.9rem" }}>
                        {s.name || "Sin nombre"}
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <a href={`mailto:${s.email}`} style={{
                      display: "flex", alignItems: "center", gap: "0.35rem",
                      color: "#00BCD4", fontSize: "0.85rem", textDecoration: "none",
                    }}>
                      <Mail size={13} /> {s.email}
                    </a>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: "0.35rem",
                      background: s.status ? "rgba(76,175,80,0.1)" : "rgba(220,38,38,0.1)",
                      color: s.status ? "#2E7D32" : "#DC2626",
                      borderRadius: "2rem", padding: "0.2rem 0.65rem",
                      fontSize: "0.75rem", fontWeight: 600,
                    }}>
                      {s.status ? <CheckCircle size={12} /> : <XCircle size={12} />}
                      {s.status ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: "0.35rem",
                      background: "rgba(0,188,212,0.1)", color: "#00838F",
                      borderRadius: "2rem", padding: "0.2rem 0.65rem",
                      fontSize: "0.75rem", fontWeight: 700,
                    }}>
                      <BookOpen size={11} /> {s.courses}
                    </span>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    {s.labels?.length > 0 ? (
                      <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
                        {s.labels.map((l: string) => (
                          <span key={l} style={{
                            background: l === "admin" ? "rgba(233,30,140,0.1)" : "#F3F4F6",
                            color: l === "admin" ? "#E91E8C" : "#374151",
                            borderRadius: "2rem", padding: "0.15rem 0.55rem",
                            fontSize: "0.7rem", fontWeight: 600,
                          }}>
                            {l}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span style={{ color: "#D1D5DB", fontSize: "0.8rem" }}>—</span>
                    )}
                  </td>
                  <td style={{ padding: "1rem 1.25rem", color: "#6B7280", fontSize: "0.82rem" }}>
                    {new Date(s.createdAt).toLocaleDateString("es-VE", {
                      day: "2-digit", month: "short", year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Guide */}
      <div style={{
        marginTop: "1.5rem",
        background: "rgba(0,188,212,0.06)", border: "1px solid rgba(0,188,212,0.2)",
        borderRadius: "0.875rem", padding: "1.25rem 1.5rem",
        display: "flex", gap: "0.75rem",
      }}>
        <span style={{ fontSize: "1.2rem" }}>💡</span>
        <div>
          <p style={{ fontSize: "0.85rem", color: "#374151", fontWeight: 600, marginBottom: "0.25rem" }}>
            ¿Cómo crear un nuevo estudiante?
          </p>
          <p style={{ fontSize: "0.82rem", color: "#6B7280" }}>
            Ve a{" "}
            <a href={`https://cloud.appwrite.io/console/project-69cac5db000f34e51f81/auth/users`}
              target="_blank" rel="noopener" style={{ color: "#00BCD4", fontWeight: 600 }}>
              Appwrite Console → Auth → Users → Create User
            </a>
            . Ingresa nombre, email y contraseña temporal. Luego asigna los cursos desde la sección de Inscripciones.
          </p>
        </div>
      </div>
    </div>
  );
}
