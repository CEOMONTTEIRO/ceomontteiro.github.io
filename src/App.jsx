import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import About from "./components/About.jsx";
import Stack from "./components/Stack.jsx";
import Project from "./components/Project.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <>
      <a
        href="#sobre"
        className="fixed left-4 top-0 z-[60] -translate-y-[200%] rounded-full bg-papaya px-5 py-3 font-semibold text-noite focus:translate-y-4"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Marquee />
        <About />
        <Stack />
        <Project />
        <Contact />
      </main>
    </>
  );
}
