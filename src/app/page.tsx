import About from "@/components/About";
import ScrollToTopButton from "@/components/button/ScrollToTopButton";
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
      </main>

      <ScrollToTopButton />
    </div>
  );
}
