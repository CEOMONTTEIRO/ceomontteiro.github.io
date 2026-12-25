import { useRef, useState } from "react";
import { profile } from "../data/portfolio.js";
import { MAX, MIN, stretchFromDrag, stretchFromKey } from "../lib/stretch.js";
import portrait from "../assets/mateus-recorte.webp";

const corner = "absolute size-3 border-2 border-pista bg-papel";

export default function Hero({ stretch, onStretch }) {
  const nameRef = useRef(null);
  const drag = useRef(null);
  const [touched, setTouched] = useState(false);

  function startDrag(event) {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      x: event.clientX,
      stretch,
      fontSize: parseFloat(getComputedStyle(nameRef.current).fontSize),
    };
    setTouched(true);
  }

  function moveDrag(event) {
    if (!drag.current) return;
    const { x, stretch: start, fontSize } = drag.current;
    onStretch(stretchFromDrag(start, event.clientX - x, fontSize));
  }

  function endDrag() {
    drag.current = null;
  }

  function handleKey(event) {
    const next = stretchFromKey(stretch, event.key);
    if (next === null) return;
    event.preventDefault();
    setTouched(true);
    onStretch(next);
  }

  return (
    <section className="relative overflow-hidden bg-papaya text-pista">
      <div className="mx-auto max-w-[100rem] px-5 pt-5 md:px-7 md:pt-4 lg:min-h-[min(calc(100svh-4rem),54rem)]">
        <div className="relative w-fit border-2 border-pista">
          <h1 ref={nameRef} className="nome" style={{ fontStretch: `${stretch}%` }}>
            {profile.firstName}
            <span className="sr-only"> Monteiro</span>
          </h1>

          <span aria-hidden="true" className={`${corner} -left-[7px] -top-[7px]`} />
          <span aria-hidden="true" className={`${corner} -right-[7px] -top-[7px]`} />
          <span aria-hidden="true" className={`${corner} -bottom-[7px] -left-[7px]`} />

          <div
            role="slider"
            tabIndex={0}
            aria-label="Largura das letras do nome"
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={stretch}
            aria-valuetext={`${stretch}%`}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={handleKey}
            className="absolute -bottom-6 -right-6 z-20 grid size-12 cursor-ew-resize touch-none select-none place-items-center"
          >
            <span className="size-5 border-2 border-pista bg-papel" />
          </div>
        </div>

        <p className="mt-3 text-sm font-semibold tabular-nums md:text-base">
          {touched ? `font-stretch: ${stretch}%` : "Puxe o quadrado para mudar as letras"}
        </p>

        <img
          src={portrait}
          alt="Retrato de Mateus Monteiro, de cabelo cacheado, óculos redondos e camisa preta."
          width="1259"
          height="1097"
          fetchPriority="high"
          className="pointer-events-none relative z-10 mx-auto mt-2 block w-[min(100%,34rem)] select-none lg:absolute lg:bottom-0 lg:right-[4vw] lg:mt-0 lg:w-[min(46vw,72svh,42rem)]"
        />

        <div className="hidden max-w-[min(42vw,34rem)] lg:absolute lg:bottom-12 lg:block">
          <Intro />
        </div>
      </div>

      <div className="bg-pista px-5 pb-4 pt-9 text-papel md:px-7 lg:hidden">
        <Intro dark />
      </div>
    </section>
  );
}

function Intro({ dark = false }) {
  return (
    <>
      <p className="text-[1.6rem] font-semibold leading-tight tracking-tight lg:text-4xl lg:leading-[1.12]">
        Desenvolvedor fullstack júnior em São Paulo. Trabalho com interfaces, APIs e design.
      </p>
      <div className="mt-7 flex flex-wrap gap-4 md:gap-5">
        <a
          href="#contato"
          className={`selecionavel px-5 py-3.5 font-bold md:px-6 ${dark ? "bg-papaya text-pista after:text-papaya" : "bg-pista text-papel after:text-pista"}`}
        >
          Falar comigo
        </a>
        <a href={profile.github} className="selecionavel border-2 border-current px-5 py-3 font-bold md:px-6">
          Ver meu GitHub
        </a>
      </div>
    </>
  );
}
