"use client";

import { MessageCircle, ArrowRight } from "lucide-react";

const WHATSAPP = "584244469589";

const services = [
  {
    id: "comunicacion-adaptativa",
    img: "./comunicacion.png",
    title: "Comunicación Adaptativa y Aumentativa",
    shortTitle: "CAA",
    description:
      "Apoyo especializado en sistemas de comunicación alternativa y aumentativa (CAA) para personas con dificultades en el habla o el lenguaje. Diseño de tableros de comunicación, uso de tecnología de apoyo y estrategias personalizadas.",
    color: "#E91E8C",
    glow: "rgba(233, 30, 140, 0.12)",
    border: "rgba(233, 30, 140, 0.2)",
    waMsg: "Hola Claudia, me interesa información sobre Terapia de Comunicación Adaptativa y Aumentativa (CAA) 😊",
  },
  {
    id: "dificultades-aprendizaje",
    img: "./dificultades.jpg",
    title: "Atención de Dificultades del Aprendizaje",
    shortTitle: "Aprendizaje",
    description:
      "Intervención especializada para dislexia, discalculia, TDAH y otras dificultades del aprendizaje. Evaluación personalizada, estrategias pedagógicas y seguimiento continuo para potenciar el rendimiento escolar.",
    color: "#00BCD4",
    glow: "rgba(0, 188, 212, 0.12)",
    border: "rgba(0, 188, 212, 0.2)",
    waMsg: "Hola Claudia, me interesa información sobre Atención de Dificultades del Aprendizaje 😊",
  },
  {
    id: "terapia-cognitivo-conductual",
    img: "./terapia.png",
    title: "Terapia Cognitivo-Conductual",
    shortTitle: "TCC",
    description:
      "Terapia basada en la relación entre pensamientos, emociones y conductas. Especialmente efectiva para ansiedad, dificultades emocionales y regulación del comportamiento en niños y adolescentes con necesidades especiales.",
    color: "#9C27B0",
    glow: "rgba(156, 39, 176, 0.12)",
    border: "rgba(156, 39, 176, 0.2)",
    waMsg: "Hola Claudia, me interesa información sobre Terapia Cognitivo-Conductual 😊",
  },
  {
    id: "terapia-juego",
    img: "./juego.jpg",
    title: "Terapia Basada en Juego",
    shortTitle: "Juego",
    description:
      "El juego como herramienta terapéutica poderosa. A través de actividades lúdicas estructuradas, se trabajan habilidades sociales, comunicación, regulación emocional y desarrollo cognitivo de forma natural y estimulante.",
    color: "#4CAF50",
    glow: "rgba(76, 175, 80, 0.12)",
    border: "rgba(76, 175, 80, 0.2)",
    waMsg: "Hola Claudia, me interesa información sobre Terapia Basada en Juego 😊",
  },
  {
    id: "adaptaciones-curriculares",
    img: "./adaptacion.jpg",
    title: "Adaptaciones Curriculares",
    shortTitle: "Currículo",
    description:
      "Diseño de modificaciones al currículo escolar para asegurar que todas las personas accedan al aprendizaje de acuerdo a sus capacidades. Trabajo coordinado con familias y docentes para una inclusión educativa efectiva.",
    color: "#FF9800",
    glow: "rgba(255, 152, 0, 0.12)",
    border: "rgba(255, 152, 0, 0.2)",
    waMsg: "Hola Claudia, me interesa información sobre Adaptaciones Curriculares 😊",
  },
  {
    id: "evaluaciones-psicopedagogicas",
    img: "./eval.jpg",
    title: "Evaluaciones Psicopedagógicas",
    shortTitle: "Evaluación",
    description:
      "Evaluaciones integrales para identificar fortalezas, necesidades y perfil de aprendizaje. Incluye evaluación cognitiva, académica, lingüística y socioemocional con informe detallado y plan de intervención.",
    color: "#00BCD4",
    glow: "rgba(0, 188, 212, 0.12)",
    border: "rgba(0, 188, 212, 0.2)",
    waMsg: "Hola Claudia, me interesa información sobre Evaluaciones Psicopedagógicas 😊",
  },
];

function ServiceCard({ service }: { service: typeof services[0] }) {
  const waLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(service.waMsg)}`;

  return (
    <article
      className="card"
      style={{ border: `1px solid ${service.border}`, height: "100%", display: "flex", flexDirection: "column" }}
    >
      {/* Image placeholder */}
      <div style={{
        width: "100%",
        aspectRatio: "16/9",
        background: `linear-gradient(135deg, ${service.glow.replace('0.12', '0.08')}, ${service.glow})`,
        borderRadius: "var(--radius-md)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem",
        position: "relative",
        overflow: "hidden",
        marginBottom: "1rem",
      }}>

        <img src={service.img} alt={service.title} />
      </div>


      {/* Content */}
      <div style={{ padding: "0 1.5rem 1.5rem", display: "flex", flexDirection: "column", flex: 1 }}>
        {/* Tag */}
        <span style={{
          display: "inline-block",
          background: service.glow,
          color: service.color,
          border: `1px solid ${service.border}`,
          borderRadius: "var(--radius-full)",
          padding: "0.2rem 0.75rem",
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          marginBottom: "0.75rem",
          alignSelf: "flex-start",
        }}>
          {service.shortTitle}
        </span>

        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.15rem",
          color: "var(--gray-900)",
          marginBottom: "0.75rem",
          lineHeight: 1.3,
        }}>
          {service.title}
        </h3>

        <p style={{
          color: "var(--gray-600)",
          fontSize: "0.88rem",
          lineHeight: 1.7,
          marginBottom: "1.5rem",
          flex: 1,
        }}>
          {service.description}
        </p>

        {/* WhatsApp CTA */}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
          style={{ justifyContent: "center" }}
          id={`wa-btn-${service.id}`}
        >
          <MessageCircle size={17} />
          Consultar por WhatsApp
        </a>
      </div>
    </article >
  );
}

export default function Servicios() {
  return (
    <section
      id="servicios"
      className="section"
      style={{
        background: "linear-gradient(180deg, #F8FDFF 0%, #F0FFF4 100%)",
      }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-label">Servicios Especializados</span>
          <h2 className="section-title">
            Atención integral para el{" "}
            <span className="gradient-text">desarrollo</span>
          </h2>
          <p className="section-subtitle">
            Ofrezco terapias y evaluaciones especializadas, diseñadas para acompañar a cada persona en su proceso único de aprendizaje y desarrollo.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.75rem",
        }}>
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{
          textAlign: "center",
          marginTop: "3.5rem",
          padding: "2.5rem",
          background: "linear-gradient(135deg, rgba(0,188,212,0.06), rgba(76,175,80,0.06))",
          borderRadius: "var(--radius-xl)",
          border: "1px solid rgba(0,188,212,0.15)",
        }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", marginBottom: "0.75rem" }}>
            ¿No sabes cuál servicio necesitas?
          </h3>
          <p style={{ color: "var(--gray-600)", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
            Escríbeme y con gusto te oriento hacia la mejor opción para ti o tu familia.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola Claudia, necesito orientación sobre qué servicio es el más adecuado para mi caso 😊")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-lg"
            id="wa-btn-orientacion"
          >
            <MessageCircle size={20} />
            Pedir orientación gratuita
          </a>
        </div>
      </div>
    </section>
  );
}
