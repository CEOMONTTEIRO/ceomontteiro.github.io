import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Stack from "./components/Stack.jsx";
import ThisSite from "./components/ThisSite.jsx";
import Contact from "./components/Contact.jsx";
import { INITIAL } from "./lib/stretch.js";

export default function App() {
  // A largura das letras fica aqui porque o topo e a seção "Este site" usam o mesmo valor.
  const [stretch, setStretch] = useState(INITIAL);

  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-0 z-50 -translate-y-full bg-pista px-4 py-3 text-papel focus:translate-y-4"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero stretch={stretch} onStretch={setStretch} />
        <About />
        <Stack />
        <ThisSite stretch={stretch} onStretch={setStretch} />
        <Contact />
      </main>
    </>
  );
}
