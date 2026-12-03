// Fechas como texto "YYYY-MM-DD" (igual que las columnas date de Supabase), calculadas en UTC
// para que no haya corrimientos por zona horaria.

export const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

export function hoyAR() {
  // Fecha actual en Argentina (UTC-3)
  return new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);
}

export function aDate(iso) {
  return new Date(iso + "T00:00:00Z");
}

export function sumarDias(iso, n) {
  const d = aDate(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function noches(entrada, salida) {
  return Math.round((aDate(salida) - aDate(entrada)) / 86400000);
}

// "2026-12" -> { inicio: "2026-12-01", fin: "2027-01-01", dias: 31 }
export function rangoMes(mes) {
  const [y, m] = mes.split("-").map(Number);
  const inicio = `${y}-${String(m).padStart(2, "0")}-01`;
  const sig = new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 10);
  return { inicio, fin: sig, dias: noches(inicio, sig), anio: y, mes: m };
}

export function mesValido(mes) {
  return typeof mes === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(mes) ? mes : hoyAR().slice(0, 7);
}

export function moverMes(mes, delta) {
  const [y, m] = mes.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + delta, 1)).toISOString().slice(0, 7);
}

export function nombreMes(mes) {
  const [y, m] = mes.split("-").map(Number);
  return `${MESES[m - 1]} ${y}`;
}

export function fechaCorta(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y.slice(2)}`;
}

export function pesos(n) {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(
    Number(n) || 0
  );
}
