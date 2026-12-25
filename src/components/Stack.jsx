import { useState } from "react";
import { stack } from "../data/portfolio.js";
import { AreaDrawing, Arrow, Sparkle } from "./Shapes.jsx";

export default function Stack() {
  const [openId, setOpenId] = useState(stack[0].id);

  return (
    <section id="tecnologias" className="bg-creme pb-24 pt-8 text-noite lg:pb-36">
      <div className="mx-auto max-w-[92rem] px-5 md:px-9">
        <div className="flex items-end justify-between gap-6">
          <h2 className="titulo text-[clamp(2rem,9vw,2.8rem)] md:text-6xl xl:text-7xl">
            Do desenho <br />
            <span className="text-papaya">ao deploy</span>
          </h2>
          <Sparkle className="flutua mb-2 size-12 shrink-0 text-papaya md:size-20" />
        </div>

        <ol className="mt-10 space-y-3 md:mt-16 md:space-y-4">
          {stack.map((group, index) => {
            const open = openId === group.id;
            return (
              <li
                key={group.id}
                className={`recorte transition-colors duration-300 ${open ? "bg-noite text-creme" : "bg-white hover:bg-[#ffe2bd]"}`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`painel-${group.id}`}
                    onClick={() => setOpenId(open ? null : group.id)}
                    className="flex w-full cursor-pointer items-center gap-4 px-5 pb-6 pt-8 text-left outline-offset-[-8px] md:px-10 md:pb-8 md:pt-10"
                  >
                    <span className={`w-9 font-semibold md:w-[14%] md:text-xl ${open ? "text-papaya" : "text-noite/60"}`}>
                      {index + 1}
                    </span>
                    <span className="titulo flex-1 text-2xl md:text-4xl">{group.title}</span>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-papaya text-noite md:size-14">
                      <Arrow className={`size-6 transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
                    </span>
                  </button>
                </h3>

                <div
                  id={`painel-${group.id}`}
                  className="gaveta grid"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                  inert={!open}
                >
                  <div className="overflow-hidden">
                    <div className="flex items-end justify-between gap-8 px-5 pb-10 md:px-10 md:pb-12 md:pl-[calc(14%+2.8rem)]">
                      <div>
                        <p className="max-w-[34rem] text-lg text-creme/80 md:text-xl">{group.description}</p>
                        <ul className="mt-6 flex flex-wrap gap-2.5">
                          {group.items.map((item) => (
                            <li key={item} className="rounded-full border border-creme/35 px-4 py-2 font-semibold md:px-5 md:text-lg">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <AreaDrawing id={group.id} className="hidden w-36 shrink-0 text-papaya md:block" />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
