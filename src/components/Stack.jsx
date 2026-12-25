import { useState } from "react";
import { stack } from "../data/portfolio.js";

export default function Stack() {
  const [openId, setOpenId] = useState(stack[0].id);

  return (
    <section id="tecnologias" className="bg-box text-pista">
      <div className="mx-auto max-w-[100rem] px-5 py-16 md:px-7 md:py-28">
        <h2 className="titulo text-[clamp(2rem,10vw,2.8rem)] md:text-6xl lg:text-7xl">Tecnologias</h2>

        <div className="mt-8 md:mt-14">
          {stack.map((group) => {
            const open = openId === group.id;
            return (
              <div key={group.id} className="border-t-2 border-pista last:border-b-2">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`painel-${group.id}`}
                    onClick={() => setOpenId(open ? null : group.id)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left md:py-5"
                  >
                    <span
                      className="linha-titulo text-3xl font-extrabold leading-none tracking-tight md:text-5xl"
                      style={{ fontStretch: open ? "125%" : "75%" }}
                    >
                      {group.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`size-5 shrink-0 border-2 border-pista ${open ? "bg-papaya" : "bg-papel"}`}
                    />
                  </button>
                </h3>

                <div
                  id={`painel-${group.id}`}
                  className="gaveta grid"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                  inert={!open}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-5 pb-8 pt-1 md:grid-cols-12 md:gap-8">
                      <p className="max-w-[32rem] text-grafite md:col-span-5 md:text-lg">
                        {group.description}
                      </p>
                      <ul className="flex flex-wrap gap-2.5 md:col-span-7 md:content-start">
                        {group.items.map((item) => (
                          <li key={item} className="bg-pista px-4 py-2 text-lg font-semibold text-papel">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
