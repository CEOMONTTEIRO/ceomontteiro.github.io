import { profile } from "../data/portfolio.js";
import desktop from "../assets/site-desktop.webp";
import phone from "../assets/site-celular.webp";
import Button from "./Button.jsx";
import { Sparkle } from "./Shapes.jsx";

const madeWith = ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS"];

export default function Project() {
  return (
    <section id="projeto" className="relative -mt-9 rounded-t-[2.25rem] bg-noite text-creme">
      <div className="mx-auto max-w-[92rem] px-5 py-20 md:px-9 lg:py-32">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <h2 className="titulo text-[clamp(2rem,9vw,2.8rem)] md:text-6xl lg:col-span-7 xl:text-7xl">
            O projeto <span className="text-papaya">em destaque</span>
          </h2>
          <p className="max-w-[30rem] text-lg text-creme/75 lg:col-span-4 lg:col-start-9 md:text-xl">
            Este site é o meu projeto aberto. O código está no GitHub para quem quiser ler.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:mt-16 lg:grid-cols-12">
          <article className="vitrine surge relative isolate overflow-hidden rounded-[2rem] text-noite lg:col-span-9">
            <div className="relative h-[19rem] sm:h-[26rem] md:h-[33rem]">
              <img
                src={desktop}
                alt="Tela inicial deste portfólio no computador."
                width="1440"
                height="900"
                loading="lazy"
                className="absolute left-[7%] top-[12%] w-[92%] rounded-xl border-[5px] border-noite shadow-[0_30px_60px_rgb(70_25_0/.45)] md:left-[6%] md:w-[80%]"
              />
              <img
                src={phone}
                alt="Tela inicial deste portfólio no celular."
                width="390"
                height="844"
                loading="lazy"
                className="absolute right-[6%] top-[30%] w-[31%] rounded-[1.5rem] border-[5px] border-noite shadow-[0_30px_60px_rgb(70_25_0/.55)] md:top-[17%] md:w-[24%] md:rounded-[2.2rem] md:border-[7px]"
              />
            </div>
            <div className="relative flex flex-col gap-6 bg-papaya p-6 md:flex-row md:items-end md:justify-between md:p-9">
              <div>
                <h3 className="titulo text-3xl md:text-4xl">Este portfólio</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {madeWith.map((item) => (
                    <li key={item} className="rounded-full bg-noite px-3.5 py-1.5 text-sm font-semibold text-creme md:text-base">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Button href={profile.repository} tone="dark" className="self-start md:self-auto">
                Ver o código
              </Button>
            </div>
          </article>

          <div className="surge flex min-h-56 flex-col justify-between rounded-[2rem] border-2 border-dashed border-papaya/60 p-7 lg:col-span-3">
            <Sparkle className="gira size-14 text-papaya" />
            <p className="mt-10 font-mao text-4xl leading-[0.95] text-ambar md:text-5xl">
              o próximo projeto entra aqui
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
