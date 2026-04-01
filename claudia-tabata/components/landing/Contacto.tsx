"use client";

import { useState } from "react";
import { MessageCircle, Mail, Send, MapPin, Phone, CheckCircle } from "lucide-react";

const WHATSAPP = "584244469589";

export default function Contacto() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "", interes: "", mensaje: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message
    const msg = `Hola Claudia! Me contacto desde tu sitio web 🌐\n\n📋 *Datos:*\n• Nombre: ${form.nombre}\n• Email: ${form.email}\n• Teléfono: ${form.telefono}\n• Interés: ${form.interes}\n\n💬 *Mensaje:*\n${form.mensaje}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="section" style={{
      background: "linear-gradient(180deg, white 0%, #F8FDFF 100%)",
    }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Contacto</span>
          <h2 className="section-title">
            Hablemos sobre cómo puedo{" "}
            <span className="gradient-text">ayudarte</span>
          </h2>
          <p className="section-subtitle">
            Completa el formulario y te contactaré por WhatsApp, o escríbeme directamente. Respondo en menos de 24 horas.
          </p>
        </div>

        <div
          className="contact-grid"
        >
          {/* Left — Info */}
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "2.5rem" }}>
              {[
                {
                  icon: <MessageCircle size={22} color="white" />,
                  bg: "linear-gradient(135deg, #25D366, #128C7E)",
                  title: "WhatsApp",
                  value: "+58 424 446 9589",
                  href: `https://wa.me/${WHATSAPP}`,
                  sub: "Respuesta rápida — preferida",
                },
                {
                  icon: <Mail size={22} color="white" />,
                  bg: "linear-gradient(135deg, #E91E8C, #F48EC8)",
                  title: "Email",
                  value: "contacto@claudiatabata.com",
                  href: "mailto:contacto@claudiatabata.com",
                  sub: "Respuesta en 24h",
                },
                {
                  icon: <MapPin size={22} color="white" />,
                  bg: "linear-gradient(135deg, #4CAF50, #2E7D32)",
                  title: "Ubicación",
                  value: "Venezuela",
                  href: "#",
                  sub: "Atención online disponible",
                },
              ].map(({ icon, bg, title, value, href, sub }) => (
                <a key={title} href={href} target="_blank" rel="noopener noreferrer"
                  style={{
                    display: "flex", alignItems: "center", gap: "1rem",
                    textDecoration: "none",
                    padding: "1.25rem",
                    background: "white",
                    borderRadius: "var(--radius-md)",
                    boxShadow: "var(--shadow-sm)",
                    border: "1px solid rgba(0,188,212,0.1)",
                    transition: "var(--transition)",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.transform = "none";
                    (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)";
                  }}
                >
                  <div style={{
                    width: 48, height: 48, borderRadius: "var(--radius-md)",
                    background: bg, display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  }}>
                    {icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "var(--gray-900)", fontSize: "0.9rem" }}>{title}</div>
                    <div style={{ color: "#00BCD4", fontSize: "0.88rem", marginTop: "0.1rem" }}>{value}</div>
                    <div style={{ color: "#9CA3AF", fontSize: "0.75rem" }}>{sub}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Direct WhatsApp CTA */}
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola Claudia, me gustaría obtener más información sobre tus servicios 😊")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
              id="wa-btn-contacto-directo"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <MessageCircle size={20} />
              Escribir por WhatsApp ahora
            </a>
          </div>

          {/* Right — Form */}
          <div style={{
            background: "white",
            borderRadius: "var(--radius-xl)",
            padding: "2.5rem",
            boxShadow: "var(--shadow-md)",
            border: "1px solid rgba(0,188,212,0.1)",
          }}>
            {submitted ? (
              <div style={{
                textAlign: "center", padding: "3rem 1rem",
                display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem",
              }}>
                <div style={{
                  width: 70, height: 70, borderRadius: "50%",
                  background: "linear-gradient(135deg, #4CAF50, #2E7D32)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <CheckCircle size={36} color="white" />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem" }}>
                  ¡Mensaje enviado!
                </h3>
                <p style={{ color: "var(--gray-600)", fontSize: "0.95rem" }}>
                  Se abrió WhatsApp con tu mensaje. Claudia te responderá pronto.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn btn-outline btn-sm">
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.3rem", marginBottom: "0.5rem",
                }}>
                  Envíame un mensaje
                </h3>
                <p style={{ color: "var(--gray-600)", fontSize: "0.85rem", marginBottom: "1.75rem" }}>
                  Completa el formulario y te respondo vía WhatsApp.
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <label className="form-label" htmlFor="contact-nombre">Nombre completo *</label>
                    <input
                      id="contact-nombre"
                      type="text"
                      className="form-input"
                      placeholder="Tu nombre"
                      value={form.nombre}
                      onChange={e => setForm({ ...form, nombre: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="form-label" htmlFor="contact-email">Correo electrónico *</label>
                    <input
                      id="contact-email"
                      type="email"
                      className="form-input"
                      placeholder="tu@email.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "1rem" }}>
                  <label className="form-label" htmlFor="contact-telefono">Teléfono / WhatsApp</label>
                  <input
                    id="contact-telefono"
                    type="tel"
                    className="form-input"
                    placeholder="+58 000 000 0000"
                    value={form.telefono}
                    onChange={e => setForm({ ...form, telefono: e.target.value })}
                  />
                </div>

                <div style={{ marginBottom: "1rem" }}>
                  <label className="form-label" htmlFor="contact-interes">¿En qué estás interesado/a? *</label>
                  <select
                    id="contact-interes"
                    className="form-input"
                    style={{ cursor: "pointer" }}
                    value={form.interes}
                    onChange={e => setForm({ ...form, interes: e.target.value })}
                    required
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="Comunicación Adaptativa y Aumentativa">Comunicación Adaptativa y Aumentativa</option>
                    <option value="Dificultades del Aprendizaje">Dificultades del Aprendizaje</option>
                    <option value="Terapia Cognitivo-Conductual">Terapia Cognitivo-Conductual</option>
                    <option value="Terapia Basada en Juego">Terapia Basada en Juego</option>
                    <option value="Adaptaciones Curriculares">Adaptaciones Curriculares</option>
                    <option value="Evaluaciones Psicopedagógicas">Evaluaciones Psicopedagógicas</option>
                    <option value="Cursos Online">Cursos Online</option>
                    <option value="Otra consulta">Otra consulta</option>
                  </select>
                </div>

                <div style={{ marginBottom: "1.75rem" }}>
                  <label className="form-label" htmlFor="contact-mensaje">Mensaje *</label>
                  <textarea
                    id="contact-mensaje"
                    className="form-input"
                    placeholder="Cuéntame brevemente tu consulta o situación..."
                    rows={4}
                    style={{ resize: "vertical", fontFamily: "var(--font-sans)" }}
                    value={form.mensaje}
                    onChange={e => setForm({ ...form, mensaje: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg" id="contact-submit" style={{ width: "100%", justifyContent: "center" }}>
                  <Send size={18} />
                  Enviar mensaje por WhatsApp
                </button>

                <p style={{ textAlign: "center", color: "#9CA3AF", fontSize: "0.75rem", marginTop: "1rem" }}>
                  Al enviar, se abrirá WhatsApp con tu mensaje pre-redactado.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-grid {
          grid-template-columns: 1fr 1.5fr;
        }
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
