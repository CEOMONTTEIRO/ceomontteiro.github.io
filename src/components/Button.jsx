import { Arrow } from "./Shapes.jsx";

const tones = {
  orange: ["bg-papaya text-noite", "bg-noite text-papaya"],
  dark: ["bg-noite text-creme", "bg-papaya text-noite"],
  light: ["bg-creme text-noite", "bg-noite text-creme"],
  glass: ["border border-white/25 bg-white/10 text-creme backdrop-blur-md", "bg-creme text-noite"],
};

export default function Button({ href, tone = "orange", className = "", children }) {
  const [pill, circle] = tones[tone];
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 max-[380px]:gap-2 max-[380px]:pl-4 font-semibold transition-transform active:scale-95 ${pill} ${className}`}
    >
      {children}
      <span className={`grid size-10 place-items-center rounded-full ${circle}`}>
        <Arrow className="size-5 transition-transform duration-300 group-hover:rotate-45" />
      </span>
    </a>
  );
}
