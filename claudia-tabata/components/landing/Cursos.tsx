"use client";

import { Lock, PlayCircle, FileText, Download, ArrowRight, Star, Users } from "lucide-react";
import Link from "next/link";

const courses = [
  {
    id: "comunicacion-aumentativa",
    title: "Comunicación Aumentativa y Alternativa: Guía Completa",
    description:
      "Aprende a implementar sistemas CAA desde cero. Tableros de comunicación, PECS, apps de comunicación y más. Ideal para familias y profesionales.",
    lessons: 12,
    duration: "6 horas",
    level: "Principiante",
    rating: 4.9,
    students: 87,
    color: "#E91E8C",
    glow: "rgba(233, 30, 140, 0.1)",
    topics: ["Tableros PECS", "Apps de CAA", "Estrategias familiares"],
  },
  {
    id: "dificultades-aprendizaje-curso",
    title: "Intervención en Dificultades del Aprendizaje",
    description:
      "Estrategias prácticas para identificar y atender dislexia, discalculia y TDAH. Con materiales descargables y guías para padres y docentes.",
    lessons: 10,
    duration: "5 horas",
    level: "Intermedio",
    rating: 4.8,
    students: 54,
    color: "#00BCD4",
    glow: "rgba(0, 188, 212, 0.1)",
    topics: ["Dislexia", "TDAH", "Estrategias docentes"],
  },
  {
    id: "adaptaciones-curriculares-curso",
    title: "Adaptaciones Curriculares Efectivas",
    description:
      "Cómo diseñar y aplicar adaptaciones curriculares en el aula. Incluye plantillas, ejemplos reales y acceso a materiales descargables.",
    lessons: 8,
    duration: "4 horas",
    level: "Avanzado",
    rating: 4.9,
    students: 43,
    color: "#4CAF50",
    glow: "rgba(76, 175, 80, 0.1)",
    topics: ["Diseño curricular", "Evaluación diferenciada", "Inclusión"],
  },
];

function CourseCard({ course }: { course: typeof courses[0] }) {
  return (
    <article className="card" style={{
      border: `1px solid ${course.glow.replace('0.1', '0.25')}`,
      display: "flex", flexDirection: "column",
    }}>
      {/* Image placeholder */}
      <div style={{
        width: "100%",
        aspectRatio: "16/9",
        background: `linear-gradient(135deg, ${course.glow}, ${course.glow.replace('0.1', '0.05')})`,
        border: `2px dashed ${course.glow.replace('0.1', '0.4')}`,
        borderRadius: "var(--radius-md) var(--radius-md) 0 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Lock badge */}
        <div style={{
          position: "absolute", top: "1rem", right: "1rem",
          background: "rgba(0,0,0,0.35)", backdropFilter: "blur(10px)",
          borderRadius: "var(--radius-full)", padding: "0.35rem 0.75rem",
          display: "flex", alignItems: "center", gap: "0.35rem",
          color: "white", fontSize: "0.72rem", fontWeight: 600,
        }}>
          <Lock size={12} />
          Solo usuarios
        </div>

        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: course.glow.replace('0.1', '0.25'),
          display: "flex", alignItems: "center", justifyContent: "center",
          color: course.color,
        }}>
          <PlayCircle size={32} />
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", flex: 1 }}>
        {/* Meta */}
        <div style={{ display: "flex", gap: "0.75rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
          <span style={{
            background: course.glow, color: course.color,
            border: `1px solid ${course.glow.replace('0.1', '0.3')}`,
            borderRadius: "var(--radius-full)",
            padding: "0.2rem 0.6rem", fontSize: "0.7rem", fontWeight: 700,
          }}>
            {course.level}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.78rem", color: "#6B7280" }}>
            <PlayCircle size={13} /> {course.lessons} lecciones
          </span>
          <span style={{ fontSize: "0.78rem", color: "#6B7280" }}>⏱ {course.duration}</span>
        </div>

        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.1rem",
          color: "var(--gray-900)",
          marginBottom: "0.65rem",
          lineHeight: 1.3,
        }}>
          {course.title}
        </h3>

        <p style={{ color: "var(--gray-600)", fontSize: "0.85rem", lineHeight: 1.65, marginBottom: "1rem", flex: 1 }}>
          {course.description}
        </p>

        {/* Topics */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
          {course.topics.map((t) => (
            <span key={t} style={{
              background: "#F3F4F6", color: "#374151",
              borderRadius: "var(--radius-sm)", padding: "0.2rem 0.6rem",
              fontSize: "0.72rem", fontWeight: 500,
            }}>{t}</span>
          ))}
        </div>

        {/* Rating & Students */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          paddingTop: "1rem",
          borderTop: "1px solid #F3F4F6",
          marginBottom: "1rem",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <Star size={14} color="#F59E0B" fill="#F59E0B" />
            <span style={{ fontWeight: 700, fontSize: "0.88rem" }}>{course.rating}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "#6B7280", fontSize: "0.82rem" }}>
            <Users size={13} /> {course.students} estudiantes
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "#6B7280", fontSize: "0.82rem" }}>
            <Download size={13} /> Materiales
          </div>
        </div>

        <Link href="/login" className="btn btn-secondary" style={{ justifyContent: "center" }} id={`course-btn-${course.id}`}>
          Acceder al Curso
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}

export default function Cursos() {
  return (
    <section id="cursos" className="section" style={{ background: "white" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Cursos Online</span>
          <h2 className="section-title">
            Aprende con{" "}
            <span className="gradient-text-magenta">material exclusivo</span>
          </h2>
          <p className="section-subtitle">
            Cursos especializados en educación especial y terapias. Con videos, texto y materiales descargables. Acceso solo para usuarios autorizados.
          </p>
        </div>

        {/* Info bar */}
        <div style={{
          background: "linear-gradient(135deg, rgba(233,30,140,0.06), rgba(0,188,212,0.06))",
          border: "1px solid rgba(0,188,212,0.2)",
          borderRadius: "var(--radius-md)",
          padding: "1rem 1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "2.5rem",
          flexWrap: "wrap",
          flexDirection: "column",
        }}>
          <Lock size={18} color="#00BCD4" />
          <p style={{ color: "var(--gray-700)", fontSize: "0.9rem", margin: 0, flex: 1 }}>
            <strong>¿Cómo accedo?</strong> Contáctame por WhatsApp o el formulario de abajo, coordinamos el pago y te envío tus credenciales de acceso.
          </p>
          <a
            href={`https://wa.me/584244469589?text=${encodeURIComponent("Hola Claudia, me interesa acceder a uno de tus cursos online 😊")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            Consultar acceso
          </a>
        </div>

        {/* Cards grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.75rem",
        }}>
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
