"use client";

import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

const WHATSAPP = "584244469589";
const WA_MSG = encodeURIComponent("Hola Claudia, te escribo desde tu sitio web. ¿Podrías ayudarme? 😊");

export default function FloatingWhatsApp() {
  const [tooltip, setTooltip] = useState(true);

  return (
    <div style={{
      position: "fixed",
      bottom: "2rem",
      right: "2rem",
      zIndex: 9999,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: "0.75rem",
    }}>
      {/* Tooltip */}
      {tooltip && (
        <div style={{
          background: "white",
          borderRadius: "var(--radius-md)",
          padding: "0.75rem 1rem",
          boxShadow: "var(--shadow-lg)",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          border: "1px solid rgba(37, 211, 102, 0.2)",
          maxWidth: 200,
          animation: "fade-in-up 0.3s ease",
        }}>
          <span style={{ fontSize: "0.82rem", color: "var(--gray-700)", flex: 1 }}>
            ¡Escríbeme, estoy aquí para ayudarte! 💚
          </span>
          <button
            onClick={() => setTooltip(false)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: "#9CA3AF", padding: "2px", borderRadius: "50%",
              display: "flex",
            }}
            aria-label="Cerrar"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* FAB Button */}
      <a
        href={`https://wa.me/${WHATSAPP}?text=${WA_MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        className="animate-pulse-glow"
        id="floating-wa-btn"
        style={{
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #25D366, #128C7E)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 32px rgba(37, 211, 102, 0.5)",
          textDecoration: "none",
          transition: "var(--transition)",
        }}
        aria-label="Contactar por WhatsApp"
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.transform = "scale(1.1)";
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.transform = "scale(1)";
        }}
      >
        <MessageCircle size={28} color="white" fill="white" />
      </a>
    </div>
  );
}
