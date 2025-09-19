import About from "@/components/About";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Home from "@/components/Home";
import Projects from "@/components/Projects";

export default function HomePage() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Home />
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
