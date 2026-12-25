// Limites de largura da fonte Archivo, em %.
export const MIN = 62;
export const MAX = 125;
export const INITIAL = 112;

// Quanto a palavra "Mateus" cresce, em "em", da menor à maior largura.
const GROWTH_EM = 2.17;

export const clamp = (value) => Math.min(MAX, Math.max(MIN, Math.round(value)));

/** Converte o quanto a pessoa arrastou (em px) em uma nova largura de letra. */
export function stretchFromDrag(start, deltaX, fontSize) {
  if (!fontSize) return clamp(start);
  return clamp(start + (deltaX / (GROWTH_EM * fontSize)) * (MAX - MIN));
}

/** Largura depois de apertar uma tecla, ou null se a tecla não faz nada. */
export function stretchFromKey(current, key) {
  switch (key) {
    case "ArrowRight":
    case "ArrowUp":
      return clamp(current + 3);
    case "ArrowLeft":
    case "ArrowDown":
      return clamp(current - 3);
    case "Home":
      return MIN;
    case "End":
      return MAX;
    default:
      return null;
  }
}
