import { technologies } from "../data/portfolio.js";
import { Sparkle } from "./Shapes.jsx";

export default function Marquee() {
  return (
    <div aria-hidden="true" className="relative z-10 -mb-16 -mt-9 overflow-hidden py-9 md:-mb-24 md:-mt-14 md:py-14">
      <div className="absolute -inset-x-6 top-1/2 h-12 -translate-y-1/2 rotate-[3deg] border-y-2 border-noite bg-ambar md:h-16" />
      <div className="relative -mx-6 -rotate-[1.8deg] border-y-2 border-noite bg-papaya py-3 text-noite md:py-4">
        <Names />
      </div>
    </div>
  );
}

// A lista aparece duas vezes para o movimento emendar sem salto.
function Names() {
  return (
    <div className="faixa flex w-max">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex">
          {technologies.map((name) => (
            <span key={name} className="titulo flex items-center text-xl md:text-3xl">
              {name}
              <Sparkle className="mx-5 size-5 md:mx-8 md:size-7" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
