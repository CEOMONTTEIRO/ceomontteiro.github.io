import { useRef, useState } from "react";
import { stickers } from "../data/portfolio.js";
import { limitDrag } from "../lib/drag.js";

const tones = {
  dark: "bg-noite text-creme border-creme",
  light: "bg-white text-noite border-noite",
  orange: "bg-papaya text-noite border-noite",
};

export default function Stickers() {
  const area = useRef(null);
  const drag = useRef(null);
  const [moves, setMoves] = useState({});
  const [front, setFront] = useState(null);

  function start(event, text) {
    const element = event.currentTarget;
    element.setPointerCapture(event.pointerId);
    setFront(text);
    drag.current = {
      text,
      from: moves[text] ?? { x: 0, y: 0 },
      x: event.clientX,
      y: event.clientY,
      item: { left: element.offsetLeft, top: element.offsetTop, width: element.offsetWidth, height: element.offsetHeight },
    };
  }

  function move(event) {
    const current = drag.current;
    if (!current) return;
    const next = limitDrag(
      { x: current.from.x + event.clientX - current.x, y: current.from.y + event.clientY - current.y },
      current.item,
      { width: area.current.offsetWidth, height: area.current.offsetHeight },
    );
    setMoves((all) => ({ ...all, [current.text]: next }));
  }

  const stop = () => (drag.current = null);

  return (
    <div ref={area} aria-hidden="true" className="pointer-events-none absolute inset-0">
      {stickers.map(({ text, x, y, tilt, tone }) => {
        const offset = moves[text] ?? { x: 0, y: 0 };
        return (
          <span
            key={text}
            onPointerDown={(event) => start(event, text)}
            onPointerMove={move}
            onPointerUp={stop}
            onPointerCancel={stop}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              zIndex: front === text ? 2 : 1,
              transform: `translate(${offset.x}px, ${offset.y}px) rotate(${tilt}deg)`,
            }}
            className={`pointer-events-auto absolute cursor-grab touch-none select-none whitespace-nowrap rounded-full border-[3px] px-4 py-2 text-base font-bold active:cursor-grabbing md:px-6 md:py-2.5 md:text-xl ${tones[tone]}`}
          >
            {text}
          </span>
        );
      })}
    </div>
  );
}
