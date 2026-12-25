import { useEffect, useState } from "react";
import { profile } from "../data/portfolio.js";

const formatTime = () =>
  new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(formatTime());
    const timer = setInterval(() => setTime(formatTime()), 15000);
    return () => clearInterval(timer);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  const label = {
    idle: "Copiar e-mail",
    copied: "E-mail copiado",
    failed: "Selecione e copie o endereço",
  }[status];

  return (
    <section id="contato" className="bg-papaya text-pista">
      <div className="mx-auto max-w-[100rem] px-5 pb-8 pt-16 md:px-7 md:pt-28">
        <h2 className="titulo text-[clamp(2.7rem,11.5vw,10.5rem)]">Vamos conversar</h2>

        <a
          href={`mailto:${profile.email}`}
          className="selecionavel mt-10 inline-block text-[clamp(1.25rem,5.6vw,3rem)] font-semibold leading-tight tracking-tight underline decoration-2 underline-offset-[0.2em]"
        >
          {profile.email}
        </a>

        <div className="mt-10 flex flex-wrap gap-5">
          <button
            type="button"
            onClick={copyEmail}
            aria-live="polite"
            className="selecionavel cursor-pointer bg-pista px-6 py-3.5 font-bold text-papel after:text-pista"
          >
            {label}
          </button>
          <a href={profile.github} className="selecionavel border-2 border-pista px-6 py-3 font-bold">
            Ver meu GitHub
          </a>
        </div>

        <footer className="mt-20 flex flex-wrap justify-between gap-x-8 gap-y-1 border-t-2 border-pista pt-4 font-medium md:mt-28">
          <span>{profile.name}, 2026</span>
          <span className="tabular-nums">{time ? `Agora são ${time} em São Paulo` : "São Paulo, Brasil"}</span>
        </footer>
      </div>
    </section>
  );
}
