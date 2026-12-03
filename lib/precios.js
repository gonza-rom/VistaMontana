// Precios por temporada (se usa en el sitio y en el panel; sin dependencias de servidor)
//
// temporadas: [{ id, nombre, fecha_desde, fecha_hasta, precios: { [alojamiento_id]: precio } }]
// Una noche usa el precio de la temporada que la incluye. Si se superponen dos
// (ej. "Festival" dentro de "Enero"), gana la más corta. Sin temporada, se usa el precio base.
// Las habitaciones se cobran por persona; la casa completa por noche.

function sumarDia(iso) {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

function duracion(t) {
  return new Date(t.fecha_hasta) - new Date(t.fecha_desde);
}

export function temporadaDeNoche(alojamientoId, fecha, temporadas = []) {
  let elegida = null;
  for (const t of temporadas) {
    if (t.fecha_desde > fecha || t.fecha_hasta < fecha) continue;
    if (t.precios?.[alojamientoId] == null) continue;
    if (!elegida || duracion(t) < duracion(elegida) || (duracion(t) === duracion(elegida) && t.id > elegida.id))
      elegida = t;
  }
  return elegida;
}

export function precioDeNoche(alojamiento, fecha, temporadas = []) {
  const t = temporadaDeNoche(alojamiento.id, fecha, temporadas);
  return t ? Number(t.precios[alojamiento.id]) : Number(alojamiento.precio_por_noche);
}

export const cobraPorPersona = (alojamiento) => alojamiento?.tipo === "habitacion";

// Desglose de una estadía: tramos de noches seguidas con el mismo precio
export function calcularEstadia(alojamiento, entrada, salida, personas, temporadas = []) {
  const tramos = [];
  if (!alojamiento || !entrada || !salida || salida <= entrada) return { tramos, total: 0, noches: 0 };
  const mult = cobraPorPersona(alojamiento) ? Math.max(1, Number(personas) || 1) : 1;
  let noches = 0;
  for (let d = entrada; d < salida && noches < 366; d = sumarDia(d)) {
    const t = temporadaDeNoche(alojamiento.id, d, temporadas);
    const precio = t ? Number(t.precios[alojamiento.id]) : Number(alojamiento.precio_por_noche);
    const nombre = t ? t.nombre : "Precio base";
    const ultimo = tramos[tramos.length - 1];
    if (ultimo && ultimo.precio === precio && ultimo.nombre === nombre) ultimo.noches++;
    else tramos.push({ nombre, precio, noches: 1 });
    noches++;
  }
  const total = tramos.reduce((s, t) => s + t.precio * t.noches * mult, 0);
  return { tramos, total, noches, personas: mult };
}

// Lee las temporadas con sus precios. Si las tablas todavía no existen devuelve [].
export async function cargarTemporadas(db, { desde } = {}) {
  let q = db
    .from("temporadas")
    .select("id, nombre, fecha_desde, fecha_hasta, temporada_precios(alojamiento_id, precio_por_noche)")
    .order("fecha_desde");
  if (desde) q = q.gte("fecha_hasta", desde);
  const { data, error } = await q;
  if (error || !data) return [];
  return data.map(({ temporada_precios, ...t }) => ({
    ...t,
    precios: Object.fromEntries((temporada_precios || []).map((p) => [p.alojamiento_id, Number(p.precio_por_noche)])),
  }));
}

export function hoyArgentina() {
  return new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);
}
