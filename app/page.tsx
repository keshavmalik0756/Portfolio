import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/Skills";
import Hackathons from "@/components/Hackathons";
import Contact from "@/components/Contact";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-white/30">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Hackathons />
      <Contact />
      <Footer />
    </main>
  );
}
