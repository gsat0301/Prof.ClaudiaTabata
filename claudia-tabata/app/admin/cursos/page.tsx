import { getCourses } from "@/lib/actions/admin";
import { BookOpen, Plus } from "lucide-react";

export default async function CursosAdminPage() {
  const courses = await getCourses();

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: "#111827" }}>
            Cursos
          </h1>
          <p style={{ color: "#6B7280", fontSize: "0.9rem" }}>
            {courses.length} {courses.length === 1 ? "curso" : "cursos"} en la plataforma
          </p>
        </div>
      </div>

      {courses.length === 0 ? (
        <div style={{
          background: "white", borderRadius: "1rem", padding: "4rem 2rem",
          textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}>
          <BookOpen size={48} color="#D1D5DB" style={{ margin: "0 auto 1rem" }} />
          <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#374151", marginBottom: "0.5rem" }}>
            No hay cursos creados
          </h3>
          <p style={{ color: "#9CA3AF", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
            Los cursos se crean directamente en la colección de Appwrite.
          </p>
          <a
            href={`https://cloud.appwrite.io/console/project-69cac5db000f34e51f81/databases`}
            target="_blank" rel="noopener"
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              background: "linear-gradient(135deg, #00BCD4, #80DEEA)",
              color: "white", borderRadius: "2rem", padding: "0.65rem 1.5rem",
              fontWeight: 600, textDecoration: "none",
            }}
          >
            <Plus size={16} /> Ir a Appwrite Database
          </a>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
          {courses.map((c: Record<string, unknown>) => (
            <div key={c.$id as string} style={{
              background: "white", borderRadius: "1rem",
              padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              border: "1px solid rgba(0,0,0,0.05)",
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                <span style={{
                  background: "rgba(0,188,212,0.1)", color: "#00838F",
                  borderRadius: "2rem", padding: "0.2rem 0.65rem",
                  fontSize: "0.72rem", fontWeight: 700,
                }}>
                  {c.level as string ?? "Principiante"}
                </span>
                <span style={{
                  width: 10, height: 10, borderRadius: "50%",
                  background: c.is_published ? "#4CAF50" : "#9CA3AF",
                  display: "inline-block",
                }} title={c.is_published ? "Publicado" : "Borrador"} />
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", color: "#111827", marginBottom: "0.5rem" }}>
                {c.title as string}
              </h3>
              <p style={{ color: "#6B7280", fontSize: "0.83rem", lineHeight: 1.6, marginBottom: "1rem" }}>
                {(c.description as string)?.slice(0, 100)}...
              </p>
              <div style={{ display: "flex", gap: "0.75rem", fontSize: "0.78rem", color: "#9CA3AF" }}>
                <span>📚 {c.lessons_count as number ?? 0} lecciones</span>
                <span>⏱ {c.duration as string ?? "—"}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{
        marginTop: "1.5rem",
        background: "rgba(76,175,80,0.06)", border: "1px solid rgba(76,175,80,0.2)",
        borderRadius: "0.875rem", padding: "1.25rem 1.5rem",
        display: "flex", gap: "0.75rem",
      }}>
        <span style={{ fontSize: "1.2rem" }}>💡</span>
        <div>
          <p style={{ fontSize: "0.85rem", color: "#374151", fontWeight: 600, marginBottom: "0.25rem" }}>
            ¿Cómo crear un curso?
          </p>
          <p style={{ fontSize: "0.82rem", color: "#6B7280" }}>
            Corre primero el script de setup para crear las colecciones. Luego en{" "}
            <a href={`https://cloud.appwrite.io/console/project-69cac5db000f34e51f81/databases`}
              target="_blank" rel="noopener" style={{ color: "#4CAF50", fontWeight: 600 }}>
              Appwrite → Database → courses
            </a>{" "}
            puedes crear documentos con el título, slug, descripción y más. Un editor de cursos in-app se añadirá en la siguiente fase.
          </p>
        </div>
      </div>
    </div>
  );
}
