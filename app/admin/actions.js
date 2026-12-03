"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase";
import { supabaseAuth, esAdmin, requireAdmin } from "@/lib/admin/auth";
import { buscarConflictos, ESTADOS } from "@/lib/admin/reservas";
import { noches, fechaCorta } from "@/lib/admin/fechas";

const texto = (fd, k) => (fd.get(k) || "").toString().trim();
const numero = (fd, k) => {
  const v = texto(fd, k).replace(",", ".");
  return v === "" ? null : Number(v);
};

// Que el sitio público muestre los cambios sin esperar un nuevo deploy
function refrescarSitio() {
  revalidatePath("/", "layout");
}

/* ---------- Sesión ---------- */

export async function login(_prev, fd) {
  const email = texto(fd, "email");
  const password = texto(fd, "password");
  const auth = supabaseAuth();
  const { data, error } = await auth.auth.signInWithPassword({ email, password });
  if (error) return { error: "Email o contraseña incorrectos." };
  if (!esAdmin(data.user.email)) {
    await auth.auth.signOut();
    return { error: "Este usuario no tiene acceso al panel." };
  }
  redirect("/admin");
}

export async function logout() {
  await supabaseAuth().auth.signOut();
  redirect("/admin/login");
}

/* ---------- Reservas ---------- */

export async function guardarReserva(_prev, fd) {
  await requireAdmin();
  const db = supabaseAdmin();
  const id = numero(fd, "id");

  const datos = {
    alojamiento_id: numero(fd, "alojamiento_id"),
    nombre_cliente: texto(fd, "nombre_cliente"),
    telefono_cliente: texto(fd, "telefono_cliente") || null,
    email_cliente: texto(fd, "email_cliente"),
    fecha_entrada: texto(fd, "fecha_entrada"),
    fecha_salida: texto(fd, "fecha_salida"),
    cantidad_personas: numero(fd, "cantidad_personas"),
    total: numero(fd, "total") ?? 0,
    estado: texto(fd, "estado") || "pendiente",
    comprobante_verificado: fd.get("comprobante_verificado") === "on",
    notas: texto(fd, "notas") || null,
  };

  if (!datos.alojamiento_id) return { error: "Elegí el alojamiento." };
  if (!datos.nombre_cliente) return { error: "Falta el nombre del huésped." };
  if (!datos.fecha_entrada || !datos.fecha_salida) return { error: "Faltan las fechas." };
  if (noches(datos.fecha_entrada, datos.fecha_salida) < 1)
    return { error: "La salida tiene que ser al menos un día después de la entrada." };
  if (!datos.cantidad_personas || datos.cantidad_personas < 1) return { error: "Indicá cuántas personas son." };
  if (!(datos.estado in ESTADOS)) return { error: "Estado inválido." };
  if (datos.total < 0) return { error: "El total no puede ser negativo." };

  const { data: todos, error: errAloj } = await db.from("alojamientos").select("id, tipo, padre_id, capacidad, nombre");
  if (errAloj) return { error: "No se pudieron leer los alojamientos." };
  const alojamiento = todos.find((a) => a.id === datos.alojamiento_id);
  if (!alojamiento) return { error: "Alojamiento no encontrado." };
  if (datos.cantidad_personas > alojamiento.capacidad)
    return { error: `${alojamiento.nombre} admite hasta ${alojamiento.capacidad} personas.` };

  if (datos.estado !== "cancelada") {
    const conflictos = await buscarConflictos(db, {
      alojamiento,
      todos,
      entrada: datos.fecha_entrada,
      salida: datos.fecha_salida,
      excluirId: id,
    });
    if (conflictos.length) {
      const c = conflictos[0];
      const donde = todos.find((a) => a.id === c.alojamiento_id)?.nombre || "";
      return {
        error: `Esas fechas se superponen con la reserva de ${c.nombre_cliente} (${donde}, ${fechaCorta(
          c.fecha_entrada
        )} al ${fechaCorta(c.fecha_salida)}).`,
      };
    }
  }

  const res = id
    ? await db.from("reservas").update({ ...datos, updated_at: new Date().toISOString() }).eq("id", id)
    : await db.from("reservas").insert(datos);
  if (res.error) return { error: "No se pudo guardar: " + res.error.message };

  revalidatePath("/admin", "layout");
  redirect(`/admin/reservas?mes=${datos.fecha_entrada.slice(0, 7)}`);
}

export async function cambiarEstadoReserva(fd) {
  await requireAdmin();
  const id = numero(fd, "id");
  const estado = texto(fd, "estado");
  if (!id || !(estado in ESTADOS)) return;
  const db = supabaseAdmin();

  // Al reactivar una reserva cancelada hay que volver a chequear disponibilidad
  if (estado !== "cancelada") {
    const { data: r } = await db.from("reservas").select("*").eq("id", id).single();
    const { data: todos } = await db.from("alojamientos").select("id, tipo, padre_id");
    const alojamiento = todos?.find((a) => a.id === r?.alojamiento_id);
    if (r && alojamiento && r.estado === "cancelada") {
      const conflictos = await buscarConflictos(db, {
        alojamiento,
        todos,
        entrada: r.fecha_entrada,
        salida: r.fecha_salida,
        excluirId: id,
      });
      if (conflictos.length) redirect(`/admin/reservas/${id}?error=superposicion`);
    }
  }

  await db.from("reservas").update({ estado, updated_at: new Date().toISOString() }).eq("id", id);
  revalidatePath("/admin", "layout");
}

export async function eliminarReserva(fd) {
  await requireAdmin();
  const id = numero(fd, "id");
  if (id) await supabaseAdmin().from("reservas").delete().eq("id", id);
  revalidatePath("/admin", "layout");
  redirect("/admin/reservas");
}

/* ---------- Alojamientos ---------- */

export async function guardarAlojamiento(_prev, fd) {
  await requireAdmin();
  const id = numero(fd, "id");
  const datos = {
    nombre: texto(fd, "nombre"),
    descripcion: texto(fd, "descripcion") || null,
    capacidad: numero(fd, "capacidad"),
    precio_por_noche: numero(fd, "precio_por_noche"),
    activo: fd.get("activo") === "on",
    updated_at: new Date().toISOString(),
  };
  if (!id) return { error: "Alojamiento inválido." };
  if (!datos.nombre) return { error: "El nombre no puede quedar vacío." };
  if (!datos.capacidad || datos.capacidad < 1) return { error: "La capacidad tiene que ser al menos 1." };
  if (datos.precio_por_noche == null || datos.precio_por_noche < 0) return { error: "Revisá el precio." };

  const { error } = await supabaseAdmin().from("alojamientos").update(datos).eq("id", id);
  if (error) return { error: "No se pudo guardar: " + error.message };
  revalidatePath("/admin", "layout");
  refrescarSitio();
  return { ok: "Cambios guardados." };
}

/* ---------- Lugares turísticos ---------- */

export async function guardarLugar(_prev, fd) {
  await requireAdmin();
  const id = numero(fd, "id");
  const datos = {
    nombre: texto(fd, "nombre"),
    descripcion: texto(fd, "descripcion") || null,
    tipo: texto(fd, "tipo") || "otro",
    dificultad: texto(fd, "dificultad") || "moderado",
    latitud: texto(fd, "latitud"),
    longitud: texto(fd, "longitud"),
    distancia_km: numero(fd, "distancia_km"),
    duracion_visita: texto(fd, "duracion_visita") || null,
    imagen: texto(fd, "imagen") || null,
    activo: fd.get("activo") === "on",
    updated_at: new Date().toISOString(),
  };
  if (!datos.nombre) return { error: "Falta el nombre." };
  const lat = Number(datos.latitud.replace(",", "."));
  const lng = Number(datos.longitud.replace(",", "."));
  if (!datos.latitud || !datos.longitud || isNaN(lat) || isNaN(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180)
    return { error: "Revisá la latitud y longitud (ej: -27.86 y -65.72)." };
  datos.latitud = String(lat);
  datos.longitud = String(lng);

  const db = supabaseAdmin();
  const { error } = id
    ? await db.from("lugares_turisticos").update(datos).eq("id", id)
    : await db.from("lugares_turisticos").insert(datos);
  if (error) return { error: "No se pudo guardar: " + error.message };
  revalidatePath("/admin", "layout");
  refrescarSitio();
  redirect("/admin/turismo");
}

export async function eliminarLugar(fd) {
  await requireAdmin();
  const id = numero(fd, "id");
  if (id) await supabaseAdmin().from("lugares_turisticos").delete().eq("id", id);
  revalidatePath("/admin", "layout");
  refrescarSitio();
  redirect("/admin/turismo");
}

/* ---------- Temporadas ---------- */

export async function guardarTemporada(_prev, fd) {
  await requireAdmin();
  const id = numero(fd, "id");
  const datos = {
    nombre: texto(fd, "nombre"),
    fecha_desde: texto(fd, "fecha_desde"),
    fecha_hasta: texto(fd, "fecha_hasta"),
  };
  if (!datos.nombre) return { error: "Ponele un nombre (ej: Verano, Festival)." };
  if (!datos.fecha_desde || !datos.fecha_hasta) return { error: "Faltan las fechas." };
  if (datos.fecha_hasta < datos.fecha_desde) return { error: "La fecha final no puede ser anterior a la inicial." };

  const precios = [];
  for (const [k, v] of fd.entries()) {
    if (!k.startsWith("precio_")) continue;
    const valor = v.toString().trim();
    if (valor === "") continue;
    const precio = Number(valor.replace(",", "."));
    if (isNaN(precio) || precio < 0) return { error: "Revisá los precios." };
    precios.push({ alojamiento_id: Number(k.slice(7)), precio_por_noche: precio });
  }
  if (!precios.length) return { error: "Cargá el precio de al menos un alojamiento." };

  const db = supabaseAdmin();
  let temporadaId = id;
  if (id) {
    const { error } = await db.from("temporadas").update(datos).eq("id", id);
    if (error) return { error: "No se pudo guardar: " + error.message };
  } else {
    const { data, error } = await db.from("temporadas").insert(datos).select("id").single();
    if (error) {
      if (error.code === "42P01" || /temporadas/.test(error.message) && /exist|schema cache/i.test(error.message))
        return { error: "Falta crear las tablas de temporadas en Supabase (ver supabase/migrations/20261202_temporadas.sql)." };
      return { error: "No se pudo guardar: " + error.message };
    }
    temporadaId = data.id;
  }

  const del = await db.from("temporada_precios").delete().eq("temporada_id", temporadaId);
  if (del.error) return { error: "No se pudieron guardar los precios: " + del.error.message };
  const ins = await db
    .from("temporada_precios")
    .insert(precios.map((p) => ({ ...p, temporada_id: temporadaId })));
  if (ins.error) return { error: "No se pudieron guardar los precios: " + ins.error.message };

  revalidatePath("/admin", "layout");
  refrescarSitio();
  redirect("/admin/temporadas");
}

export async function eliminarTemporada(fd) {
  await requireAdmin();
  const id = numero(fd, "id");
  if (id) await supabaseAdmin().from("temporadas").delete().eq("id", id);
  revalidatePath("/admin", "layout");
  refrescarSitio();
  redirect("/admin/temporadas");
}
