import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import CompetitiveProgramming from "@/components/CompetitiveProgramming";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] pt-3 text-[var(--text-primary)] sm:pt-4">
      <Navbar />
      <main>
        <Hero />
        <Education />
        <CompetitiveProgramming />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
