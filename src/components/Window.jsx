// Janela de computador desenhada, com sombra dura.
export default function Window({ title, className = "", bodyClassName = "", children }) {
  return (
    <div className={`rounded-[1.4rem] border-[3px] border-noite bg-white shadow-[12px_12px_0_#0b0705] ${className}`}>
      <div className="flex items-center justify-end gap-4 rounded-t-[1.1rem] bg-noite px-5 py-3 font-semibold text-creme">
        <span>{title}</span>
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="size-3 rounded-full bg-creme" />
          <i className="size-3 rounded-full bg-creme" />
          <i className="size-3 rounded-full bg-papaya" />
        </span>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
