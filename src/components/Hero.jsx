import { useRef } from "react";
import { facts, profile } from "../data/portfolio.js";
import { useLocalTime } from "../lib/useLocalTime.js";
import portrait from "../assets/mateus-retrato.webp";
import Button from "./Button.jsx";
import { Arrow, Sparkle } from "./Shapes.jsx";

export default function Hero() {
  const panel = useRef(null);

  // Guarda a posição do mouse em variáveis de CSS; o CSS move cada camada um pouco diferente.
  function follow(event) {
    if (event.pointerType === "touch") return;
    const box = panel.current.getBoundingClientRect();
    panel.current.style.setProperty("--px", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    panel.current.style.setProperty("--py", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  }

  return (
    <section id="inicio" className="bg-noite p-2 text-creme">
      <div
        ref={panel}
        onPointerMove={follow}
        className="palco relative isolate mx-auto h-[calc(100svh-1rem)] max-h-[62rem] min-h-[44rem] max-w-[110rem] overflow-hidden rounded-[2.25rem]"
      >
        <div aria-hidden="true" className="pontilhado absolute inset-0 -z-10" />

        <p className="titulo absolute left-6 top-[6.4rem] text-lg md:left-[4vw] md:top-[7.2rem] md:text-2xl">
          <span className="text-papaya">Olá,</span> eu sou
          <span className="cursor-texto" aria-hidden="true" />
        </p>

        <h1 className="nome-gigante absolute inset-x-0 top-[8.6rem] text-center md:top-[9.4rem]">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden="true" className="camada-nome inline-block">
            {[...profile.firstName].map((letter, index) => (
              <span key={index} className="letra" style={{ "--i": index }}>
                {letter}
              </span>
            ))}
          </span>
        </h1>

        <Seal />

        <img
          src={portrait}
          alt="Retrato de Mateus Monteiro, de cabelo cacheado, óculos redondos e camisa preta."
          width="1200"
          height="1097"
          fetchPriority="high"
          className="retrato pointer-events-none absolute left-1/2 max-w-none select-none"
        />

        <span aria-hidden="true" className="flutua absolute left-[24%] top-[52%] hidden -rotate-12 rounded-full bg-papaya px-5 py-2.5 text-lg font-bold text-noite lg:block">
          React
        </span>
        <span aria-hidden="true" className="flutua absolute right-[25%] top-[44%] hidden rotate-[9deg] rounded-full bg-creme px-5 py-2.5 text-lg font-bold text-noite [animation-delay:-2s] lg:block">
          Node.js
        </span>
        <Sparkle className="flutua absolute right-[8%] top-[52%] size-7 text-papaya [animation-delay:-3s] lg:hidden xl:left-[31%] xl:right-auto xl:top-[72%] xl:block xl:size-9" />

        <div aria-hidden="true" className="base-escura absolute inset-x-0 bottom-0 h-[62%] lg:h-[38%]" />

        <div className="absolute inset-x-6 bottom-7 md:inset-x-10 lg:inset-x-auto lg:bottom-[7%] lg:left-[4vw] lg:w-[23rem]">
          <p className="titulo text-[1.65rem] md:text-[2.1rem]">Código, design e visão de produto.</p>
          <p className="resumo mt-3 text-creme/75 md:text-lg">
            {profile.role} em São Paulo, criando interfaces, APIs e experiências digitais.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
            <Button href="#projeto">Ver projeto</Button>
            <Button href={profile.github} tone="glass">
              GitHub
            </Button>
          </div>
        </div>

        <Card className="absolute bottom-[7%] right-[4vw] hidden w-[21rem] lg:block" />
      </div>

      <Card className="mx-4 mb-10 mt-6 lg:hidden" />
    </section>
  );
}

function Card({ className }) {
  const time = useLocalTime();
  return (
    <aside className={`vidro rounded-[1.6rem] p-6 ${className}`}>
      <p className="text-creme/75">São Paulo{time && `, agora são ${time}`}</p>
      <p className="mt-1 text-lg font-semibold">{profile.role}</p>
      <dl className="my-5 grid grid-cols-3 border-y border-white/15">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse justify-end border-l border-white/15 py-4 pl-4 first:border-0 first:pl-0">
            <dt className="text-sm leading-tight text-creme/75">{fact.label}</dt>
            <dd className="titulo text-3xl text-ambar">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <a href="#contato" className="group flex items-center justify-between font-semibold">
        Vamos conversar
        <span className="grid size-10 place-items-center rounded-full bg-papaya text-noite">
          <Arrow className="size-5 transition-transform group-hover:rotate-45" />
        </span>
      </a>
    </aside>
  );
}

function Seal() {
  return (
    <a
      href="#contato"
      aria-label="Fale comigo"
      className="selo absolute right-[4vw] top-[7rem] hidden size-36 place-items-center lg:grid"
    >
      <svg viewBox="0 0 140 140" aria-hidden="true" className="gira absolute inset-0">
        <path d={sealPath} fill="#fff5e8" />
        <path id="volta" d="M70 24a46 46 0 1 1-.01 0" fill="none" />
        <text className="fill-noite font-titulo text-[13.5px] font-bold" textLength="284">
          <textPath href="#volta">Fale comigo ✦ Fale comigo ✦ </textPath>
        </text>
      </svg>
      <span className="relative grid size-14 place-items-center rounded-full bg-papaya text-noite">
        <Arrow className="size-7" />
      </span>
    </a>
  );
}

// Borda serrilhada do selo: 24 pontas em volta de um círculo.
const sealPath =
  "M" +
  Array.from({ length: 48 }, (_, i) => {
    const angle = (i / 48) * Math.PI * 2;
    const radius = i % 2 ? 63 : 70;
    return `${(70 + Math.cos(angle) * radius).toFixed(1)} ${(70 + Math.sin(angle) * radius).toFixed(1)}`;
  }).join("L") +
  "Z";
