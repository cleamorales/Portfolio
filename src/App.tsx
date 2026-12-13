import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function App() {
  return (
    <main className="overflow-x-clip bg-[#f5f0e8] text-[#292621]">
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Contact />
    </main>
  );
}