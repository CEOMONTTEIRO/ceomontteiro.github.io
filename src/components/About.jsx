import silhouette from "../assets/mateus-silhueta.webp";

export default function About() {
  return (
    <section id="sobre" className="bg-pista text-papel">
      <div className="mx-auto grid max-w-[100rem] gap-10 px-5 py-16 md:grid-cols-12 md:gap-8 md:px-7 md:py-28">
        <div className="bg-papaya md:col-span-5 lg:col-span-4">
          <img
            src={silhouette}
            alt="Silhueta de Mateus contra uma parede clara."
            width="864"
            height="1536"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover object-[50%_40%] mix-blend-multiply"
          />
        </div>

        <div className="md:col-span-7 md:self-end lg:col-start-6">
          <h2 className="titulo text-[clamp(2rem,10vw,2.8rem)] md:text-5xl lg:text-6xl xl:text-7xl">
            Empreendedor e curioso por natureza
          </h2>
          <div className="mt-8 max-w-[38rem] space-y-5 text-lg text-white/80 md:text-xl">
            <p>
              Conecto tecnologia, design e visão de produto para criar interfaces, APIs e
              experiências digitais.
            </p>
            <p>
              Sigo estudando: reviso as tecnologias que já uso e acrescento novas conforme aprendo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
