// Fotos de public/ que se pueden elegir para los lugares turísticos (lista armada en next.config.mjs)
export function imagenesPublicas() {
  return (process.env.IMAGENES_PUBLICAS || "").split(",").filter(Boolean);
}
