import Navbar from "@/components/Navbar";
import Hero from "@/components/landing/Hero";
import SobreMi from "@/components/landing/SobreMi";
import Servicios from "@/components/landing/Servicios";
import Cursos from "@/components/landing/Cursos";
import Blog from "@/components/landing/Blog";
import Contacto from "@/components/landing/Contacto";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SobreMi />
        <Servicios />
        <Cursos />
        <Contacto />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
