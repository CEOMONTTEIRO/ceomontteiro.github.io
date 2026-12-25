import photo from "../assets/mateus-recorte.webp";
import { Burst, Cursor, HandArrow, Plane, Sparkle } from "./Shapes.jsx";
import Stickers from "./Stickers.jsx";
import Window from "./Window.jsx";

const flight = "M-40 620C180 700 330 610 420 430S640 60 860 90s250 260 90 300-190-170 20-250 330 20 520-60";

export default function About() {
  return (
    <section id="sobre" className="quadriculado relative overflow-hidden bg-creme text-noite">
      <svg aria-hidden="true" viewBox="0 0 1440 760" preserveAspectRatio="none" className="absolute inset-x-0 top-24 hidden h-[47rem] w-full lg:block">
        <path d={flight} fill="none" stroke="#0b0705" strokeWidth="2.5" strokeDasharray="11 11" vectorEffect="non-scaling-stroke" />
      </svg>
      <Plane className="flutua absolute right-[5%] top-24 w-14 -rotate-12 lg:right-[3%] lg:w-20" />

      <div className="relative mx-auto grid max-w-[92rem] gap-14 px-5 pb-20 pt-28 md:px-9 lg:grid-cols-12 lg:gap-10 lg:pb-32 lg:pt-44">
        <div className="relative mx-auto w-full max-w-[34rem] lg:order-2 lg:col-span-5">
          <Burst className="absolute -left-1 top-[8%] w-[17%] text-papaya" />
          <Sparkle className="flutua absolute right-[4%] top-[4%] hidden size-14 text-noite md:block" />
          <img
            src={photo}
            alt="Mateus de suéter branco e óculos redondos, recortado sobre uma forma laranja."
            width="935"
            height="1009"
            loading="lazy"
            draggable="false"
            className="w-full select-none"
          />
          <Stickers />
          <p aria-hidden="true" className="absolute left-0 top-[33%] w-24 -rotate-6 font-mao text-2xl font-semibold leading-[0.9] md:w-28 md:text-3xl">
            pode arrastar!
            <HandArrow className="ml-2 mt-1 w-9 -rotate-45 md:w-12" />
          </p>
        </div>

        <div className="lg:order-1 lg:col-span-7 lg:self-center">
          <h2 className="contorno titulo relative z-10 text-[clamp(2.3rem,10.5vw,3.2rem)] md:text-6xl xl:text-[5.2rem]">
            Quem é <br />o Mateus?
          </h2>
          <Window title="sobre-mim" className="surge relative -mt-4 mr-3 max-w-[40rem] md:-mt-7 md:ml-10" bodyClassName="p-5 md:p-10">
            <div className="selecao relative border-2 border-noite p-5 pt-7 text-lg md:p-8 md:text-xl">
              <p>
                Sou desenvolvedor <strong>fullstack júnior</strong>, empreendedor e curioso por
                natureza.
              </p>
              <p className="mt-4">
                Conecto tecnologia, design e visão de produto para criar interfaces, APIs e
                experiências digitais.
              </p>
              <p className="mt-4">
                Sigo estudando: reviso o que já uso e acrescento tecnologias novas conforme aprendo.
              </p>
              <Cursor className="absolute -bottom-8 -right-5 w-10" />
            </div>
          </Window>
        </div>
      </div>
    </section>
  );
}
