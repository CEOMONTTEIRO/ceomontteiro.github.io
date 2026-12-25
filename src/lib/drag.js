const between = (value, min, max) => Math.min(Math.max(value, min), max);

/** Mantém o adesivo dentro da área. `item` é a posição original dele, sem arraste. */
export function limitDrag(move, item, area) {
  return {
    x: between(move.x, -item.left, area.width - item.left - item.width),
    y: between(move.y, -item.top, area.height - item.top - item.height),
  };
}
