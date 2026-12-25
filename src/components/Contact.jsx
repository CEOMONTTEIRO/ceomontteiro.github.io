import { useState } from "react";
import { profile } from "../data/portfolio.js";
import { useLocalTime } from "../lib/useLocalTime.js";
import silhouette from "../assets/mateus-silhueta.webp";
import Button from "./Button.jsx";

export default function Contact() {
  const time = useLocalTime();
  const [status, setStatus] = useState("Copiar e-mail");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("E-mail copiado");
    } catch {
      setStatus("Não deu para copiar");
    }
    setTimeout(() => setStatus("Copiar e-mail"), 2500);
  }

  return (
    <section id="contato" className="bg-noite p-2 pt-0 text-creme">
      <div className="fogo relative isolate mx-auto max-w-[110rem] overflow-hidden rounded-[2.25rem] px-5 pt-16 text-center md:pt-24">
        <div className="mx-auto grid max-w-[64rem] items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
          <p className="order-2 md:order-1 md:text-right">
            <span className="block text-creme/75">Hora em São Paulo</span>
            <span className="titulo text-2xl tabular-nums">{time ?? "--:--"}</span>
          </p>
          <div className="order-1 mx-auto w-52 -rotate-3 overflow-hidden rounded-[1.75rem] border-2 border-ambar/60 bg-papaya md:order-2 md:w-64">
            <img
              src={silhouette}
              alt="Silhueta de Mateus sobre fundo laranja."
              width="864"
              height="1536"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-[50%_38%] mix-blend-multiply"
            />
          </div>
          <p className="order-3 md:text-left">
            <span className="block text-creme/75">Escreva para</span>
            <a href={`mailto:${profile.email}`} className="text-lg font-semibold underline decoration-papaya decoration-2 underline-offset-4">
              {profile.email}
            </a>
          </p>
        </div>

        <h2 className="titulo mx-auto mt-12 max-w-[62rem] text-[clamp(2.1rem,9.5vw,3rem)] md:text-7xl">
          Tem uma ideia? <span className="block text-papaya">Vamos conversar.</span>
        </h2>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href={`mailto:${profile.email}`}>Mandar e-mail</Button>
          <button
            type="button"
            onClick={copyEmail}
            aria-live="polite"
            className="h-[3.25rem] cursor-pointer rounded-full border border-white/25 bg-white/10 px-6 font-semibold backdrop-blur-md transition-transform active:scale-95"
          >
            {status}
          </button>
        </div>

        <footer className="relative z-10 mx-auto mt-20 flex max-w-[92rem] flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/20 px-1 pt-5 text-creme/80 md:mt-28 md:px-4">
          <span>{profile.name}, 2026</span>
          <a href={profile.github} className="underline-offset-4 hover:underline">
            GitHub
          </a>
        </footer>
        <p aria-hidden="true" className="nome-rodape select-none">
          {profile.firstName}
        </p>
      </div>
    </section>
  );
}
