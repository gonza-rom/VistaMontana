// Reglas de disponibilidad: la casa completa bloquea todas sus habitaciones
// y cada habitación bloquea la casa completa.

export const ESTADOS = {
  pendiente: { label: "Pendiente", clase: "bg-earth-gold/20 text-tierra border-earth-gold/40", barra: "bg-earth-gold" },
  confirmada: { label: "Confirmada", clase: "bg-deep-forest/10 text-deep-forest border-deep-forest/30", barra: "bg-deep-forest" },
  cancelada: { label: "Cancelada", clase: "bg-error-container text-error border-error/30", barra: "bg-error/50" },
};

export function idsQueSeBloquean(alojamiento, todos) {
  if (alojamiento.tipo === "casa") {
    return [alojamiento.id, ...todos.filter((a) => a.padre_id === alojamiento.id).map((a) => a.id)];
  }
  return [alojamiento.id, alojamiento.padre_id].filter(Boolean);
}

// Devuelve las reservas activas que se superponen con las fechas pedidas
export async function buscarConflictos(db, { alojamiento, todos, entrada, salida, excluirId }) {
  let q = db
    .from("reservas")
    .select("id, nombre_cliente, fecha_entrada, fecha_salida, alojamiento_id")
    .in("alojamiento_id", idsQueSeBloquean(alojamiento, todos))
    .neq("estado", "cancelada")
    .lt("fecha_entrada", salida)
    .gt("fecha_salida", entrada);
  if (excluirId) q = q.neq("id", excluirId);
  const { data, error } = await q;
  if (error) throw error;
  return data || [];
}
