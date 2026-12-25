import { useEffect, useState } from "react";
import { profile, sections } from "../data/portfolio.js";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-papaya text-pista">
      <div className="mx-auto flex h-16 max-w-[100rem] items-center justify-between px-5 md:px-7">
        <a href="#conteudo" className="py-2 text-lg font-extrabold tracking-tight">
          {profile.name}
        </a>

        <nav aria-label="Seções" className="hidden gap-9 md:flex">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="selecionavel font-semibold">
              {section.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="-mr-2 px-2 py-3 font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>

      <nav
        id="menu"
        aria-label="Menu"
        hidden={!open}
        className="absolute inset-x-0 top-full bg-pista px-5 pb-6 pt-2 text-papel md:hidden"
      >
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={() => setOpen(false)}
            className="titulo block border-b border-white/20 py-4 text-3xl last:border-0"
          >
            {section.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
