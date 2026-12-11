import Hero from "@/components/portfolio/Hero";
import Marquee from "@/components/portfolio/Marquee";
import About from "@/components/portfolio/About";
import Services from "@/components/portfolio/Services";
import Projects from "@/components/portfolio/Projects";
import ContactSection from "@/components/portfolio/ContactSection";

export default function Portfolio() {
  return (
    <main
      className="bg-[#0C0C0C] font-sans"
      style={{ overflowX: "clip" }}
    >
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Projects />
      <ContactSection />
    </main>
  );
}
