import { useEffect, useState } from "react";
import { profile, sections } from "../data/portfolio.js";
import Button from "./Button.jsx";
import { Logo } from "./Shapes.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-5 pt-5 md:px-9 md:pt-7">
      <div className="mx-auto flex max-w-[92rem] items-center justify-between">
        <a
          href="#inicio"
          aria-label={`${profile.name}, início`}
          className="grid size-[3.25rem] place-items-center rounded-full border border-white/15 bg-noite text-papaya"
        >
          <Logo className="w-7" />
        </a>

        <nav
          aria-label="Seções"
          className="absolute left-1/2 hidden -translate-x-1/2 gap-1 rounded-full border border-white/15 bg-noite/85 p-1.5 text-creme backdrop-blur-xl md:flex"
        >
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full px-5 py-2.5 font-medium transition-colors hover:bg-papaya hover:text-noite"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <Button href={`mailto:${profile.email}`} className="max-lg:hidden">
          Fale comigo
        </Button>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="h-[3.25rem] rounded-full border border-white/15 bg-noite px-6 font-semibold text-creme md:hidden"
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>

      <nav
        id="menu"
        aria-label="Menu"
        hidden={!open}
        className="mt-3 rounded-[1.75rem] border border-white/15 bg-noite p-3 text-creme md:hidden"
      >
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={() => setOpen(false)}
            className="titulo block rounded-2xl px-4 py-4 text-2xl active:bg-papaya active:text-noite"
          >
            {section.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
