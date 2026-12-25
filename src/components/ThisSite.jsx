import { profile, siteNotes } from "../data/portfolio.js";
import { MAX, MIN } from "../lib/stretch.js";

export default function ThisSite({ stretch, onStretch }) {
  return (
    <section id="este-site" className="bg-pista text-papel">
      <div className="mx-auto max-w-[100rem] px-5 py-16 md:px-7 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="titulo text-[clamp(2rem,10vw,2.8rem)] md:text-5xl xl:text-6xl">Este site é um projeto aberto</h2>
            <p className="mt-6 max-w-[34rem] text-lg text-white/80 md:text-xl">
              Feito em React, JavaScript e Tailwind CSS, com o código público no GitHub. Novos
              projetos entram aqui conforme ficam prontos.
            </p>
            <a
              href={profile.repository}
              className="selecionavel mt-8 inline-block bg-papaya px-6 py-3.5 font-bold text-pista after:text-papaya"
            >
              Ver o código
            </a>
          </div>

          <div className="min-w-0 border-2 border-papel lg:col-span-7">
            <div className="flex items-center justify-between border-b-2 border-papel px-4 py-2.5 font-semibold">
              <span>Hero.jsx</span>
              <span aria-hidden="true" className="flex gap-2">
                <i className="size-3 border-2 border-papel" />
                <i className="size-3 border-2 border-papel" />
                <i className="size-3 bg-papaya" />
              </span>
            </div>
            <div className="p-5 md:p-8">
              <pre className="overflow-x-auto font-mono text-[0.8rem] leading-relaxed text-white/85 md:text-base">
                {"<h1 style={{\n  fontStretch: "}
                <b className="text-papaya">{`"${stretch}%"`}</b>
                {"\n}}>\n  Mateus\n</h1>"}
              </pre>
              <p
                aria-hidden="true"
                className="mt-6 overflow-hidden whitespace-nowrap text-[clamp(3rem,13vw,7.5rem)] font-black leading-none tracking-[-0.045em] text-papaya"
                style={{ fontStretch: `${stretch}%` }}
              >
                Mateus
              </p>
              <label className="mt-6 block font-semibold">
                Largura da letra
                <input
                  type="range"
                  min={MIN}
                  max={MAX}
                  value={stretch}
                  onChange={(event) => onStretch(Number(event.target.value))}
                  className="mt-3 block h-8 w-full accent-papaya"
                />
              </label>
            </div>
          </div>
        </div>

        <dl className="mt-14 grid gap-8 md:mt-20 md:grid-cols-3">
          {siteNotes.map((note) => (
            <div key={note.title} className="border-t-2 border-papel pt-4">
              <dt className="text-xl font-bold">{note.title}</dt>
              <dd className="mt-2 max-w-[26rem] text-white/75">{note.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
