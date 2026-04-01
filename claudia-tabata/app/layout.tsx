import type { Metadata } from "next";
import "./globals.css";
import AppwritePing from "@/components/AppwritePing";

export const metadata: Metadata = {
  title: "Claudia Tabata | Prof. Educación Especial",
  description:
    "Profesora licenciada en Educación Especial. Terapia de comunicación adaptativa, dificultades del aprendizaje, terapia cognitivo-conductual, basada en juego y más. Cursos online especializados.",
  keywords:
    "educación especial, terapia comunicación aumentativa, dificultades aprendizaje, terapia cognitivo-conductual, adaptaciones curriculares, evaluaciones psicopedagógicas, Claudia Tabata",
  authors: [{ name: "Claudia Tabata" }],
  openGraph: {
    title: "Claudia Tabata | Prof. Educación Especial",
    description:
      "Profesora especialista en educación especial. Terapia, evaluaciones y cursos online.",
    type: "website",
    locale: "es_VE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {/* Verifica la conexión con Appwrite al cargar la app */}
        <AppwritePing />
        {children}
      </body>
    </html>
  );
}
