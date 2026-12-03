import { supabase } from "@/lib/supabase";
import { cargarTemporadas, precioDeNoche, hoyArgentina } from "@/lib/precios";

// Los precios cambian con las temporadas: se regenera cada hora
export const revalidate = 3600;
import Image from "next/image";
import Link from "next/link";

const HABITACION_FALLBACKS = ["/habitacion-1.avif", "/habitacion-2.avif", "/habitacion-3.avif"];

export const metadata = {
  title: "Alojamientos",
  description:
    "Elegí entre habitaciones individuales o la casa completa en Vista Montaña, Balcozna, Catamarca. WiFi Starlink, quincho y áreas comunes incluidas.",
  alternates: { canonical: "/alquileres" },
  openGraph: {
    title: "Alojamientos | Vista Montaña",
    description: "Habitaciones individuales o casa completa en Balcozna, Catamarca.",
    images: ["/og/casa-completa.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alojamientos | Vista Montaña",
    description: "Habitaciones individuales o casa completa en Balcozna, Catamarca.",
    images: ["/og/casa-completa.jpg"],
  },
};

export default async function Alquileres() {
  const db = supabase();

  const { data: alquileres, error } = await db
    .from("alojamientos")
    .select("*")
    .eq("activo", true)
    .order("tipo", { ascending: false }); // Casa completa primero

  if (error) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16">
        <div className="bg-error-container border border-error/30 text-error px-6 py-4 rounded-lg" role="alert">
          <strong className="font-semibold">Error cargando datos: </strong>
          <span>{error.message}</span>
        </div>
      </div>
    );
  }

  const temporadas = await cargarTemporadas(db, { desde: hoyArgentina() });
  const precioHoy = (a) => precioDeNoche(a, hoyArgentina(), temporadas).toLocaleString("es-AR");

  const casaCompleta = alquileres?.find((a) => a.tipo === "casa");
  const habitaciones = alquileres?.filter((a) => a.tipo === "habitacion") || [];

  const getImagen = (alojamiento, fallback) => {
    if (alojamiento?.fotos) {
      try {
        const fotosArray = typeof alojamiento.fotos === "string" ? JSON.parse(alojamiento.fotos) : alojamiento.fotos;
        if (Array.isArray(fotosArray) && fotosArray.length > 0) {
          return `/${fotosArray[0].split("/").pop()}`;
        }
      } catch {
        // ignora fotos mal formateadas y usa el fallback
      }
    }
    return fallback;
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] w-full -mt-20 pt-20 flex items-center justify-center overflow-hidden">
        <Image
          src="/montanas-2.avif"
          alt="Sierras de Catamarca desde Vista Montaña"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-forest/40 to-deep-forest/80" />
        <div className="relative z-10 text-center px-6 md:px-10 max-w-[1200px] mx-auto">
          <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-bold text-pure-white mb-6 drop-shadow-md">
            Nuestros Alojamientos
          </h1>
          <p className="text-[18px] leading-[32px] text-pure-white/90 max-w-2xl mx-auto drop-shadow-sm">
            Elegí entre nuestras habitaciones individuales o alquilá la casa completa para tu grupo. Todas las
            opciones incluyen acceso a las áreas comunes y vistas espectaculares.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-10 max-w-[1200px] mx-auto">
        {/* Casa Completa */}
        {casaCompleta && (
          <div className="mb-8 bg-surface-container rounded-2xl overflow-hidden flex flex-col md:flex-row ambient-shadow">
            <div className="md:w-1/2 h-[400px] md:h-auto relative">
              <Image
                src={getImagen(casaCompleta, "/casa-completa.avif")}
                alt={casaCompleta.nombre}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4 text-earth-gold">
                <span className="material-symbols-outlined">home</span>
                <span className="text-[12px] font-semibold tracking-[0.1em] uppercase">Casa Completa</span>
              </div>
              <h2 className="font-display text-[32px] leading-[40px] font-semibold text-deep-forest mb-4">
                {casaCompleta.nombre}
              </h2>
              <p className="text-[16px] leading-[28px] text-on-surface-variant mb-6">{casaCompleta.descripcion}</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-on-surface-variant">
                  <span className="material-symbols-outlined mr-3 text-deep-forest">group</span>
                  <span>Capacidad: hasta {casaCompleta.capacidad} personas</span>
                </li>
                <li className="flex items-center text-on-surface-variant">
                  <span className="material-symbols-outlined mr-3 text-deep-forest">kitchen</span>
                  <span>Cocina equipada completa</span>
                </li>
                <li className="flex items-center text-on-surface-variant">
                  <span className="material-symbols-outlined mr-3 text-deep-forest">outdoor_grill</span>
                  <span>Quincho con parrilla</span>
                </li>
                <li className="flex items-center text-on-surface-variant">
                  <span className="material-symbols-outlined mr-3 text-deep-forest">wifi</span>
                  <span>WiFi Starlink de alta velocidad</span>
                </li>
              </ul>
              <div className="flex flex-col sm:flex-row items-center justify-between mt-auto gap-4">
                <div>
                  <span className="block text-[12px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant">
                    Precio por noche
                  </span>
                  <span className="font-display text-[32px] leading-[40px] text-deep-forest">
                    ${precioHoy(casaCompleta)}
                  </span>
                </div>
                <Link
                  href={`/alquileres/${casaCompleta.id}`}
                  className="w-full sm:w-auto text-center px-8 py-4 bg-deep-forest text-pure-white rounded-lg text-[14px] font-semibold tracking-[0.1em] uppercase hover:opacity-90 transition-opacity"
                >
                  Reservar Casa
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Habitaciones */}
        {habitaciones.length > 0 && (
          <div className="mt-24">
            <div className="text-center mb-16">
              <h2 className="font-display text-[32px] leading-[40px] font-semibold text-deep-forest mb-4">
                Habitaciones Individuales
              </h2>
              <p className="text-[16px] leading-[28px] text-on-surface-variant max-w-2xl mx-auto">
                Todas las habitaciones incluyen acceso a cocina, living, quincho, baños y WiFi Starlink de alta
                velocidad.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {habitaciones.map((habitacion, i) => (
                <div key={habitacion.id} className="bg-pure-white rounded-2xl overflow-hidden ambient-shadow flex flex-col group">
                  <div className="h-64 relative overflow-hidden">
                    <Image
                      src={getImagen(habitacion, HABITACION_FALLBACKS[i % HABITACION_FALLBACKS.length])}
                      alt={habitacion.nombre}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="font-display text-[24px] leading-[32px] text-deep-forest mb-1">{habitacion.nombre}</h3>
                    <p className="text-[14px] leading-[24px] text-on-surface-variant mb-4 line-clamp-2">
                      {habitacion.descripcion || "Habitación cómoda con acceso a todas las áreas comunes"}
                    </p>
                    <div className="flex items-center gap-2 mb-6 text-on-surface-variant">
                      <span className="material-symbols-outlined text-earth-gold">group</span>
                      <span className="text-[12px] font-semibold tracking-[0.05em]">Hasta {habitacion.capacidad} personas</span>
                    </div>
                    <div className="mt-auto pt-6 border-t border-surface-variant flex items-center justify-between">
                      <div>
                        <span className="block font-display text-[24px] leading-[32px] text-deep-forest">
                          ${precioHoy(habitacion)}
                        </span>
                        <span className="text-[12px] text-on-surface-variant">por persona / noche</span>
                      </div>
                      <Link
                        href={`/alquileres/${habitacion.id}`}
                        className="px-6 py-2 border border-earth-gold/30 text-earth-gold rounded-lg text-[14px] font-semibold tracking-[0.05em] uppercase hover:bg-earth-gold hover:text-pure-white transition-all duration-300"
                      >
                        Ver Detalles
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(!alquileres || alquileres.length === 0) && (
          <div className="text-center py-24">
            <span className="material-symbols-outlined text-[64px] text-outline-variant mb-4 block">landscape</span>
            <p className="text-[20px] text-on-surface-variant font-medium">
              No hay alojamientos disponibles por el momento
            </p>
          </div>
        )}
      </section>

      {/* Servicios incluidos */}
      <section className="bg-surface-container py-24 px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-[32px] leading-[40px] font-semibold text-deep-forest mb-4">Servicios Incluidos</h2>
            <p className="text-[16px] leading-[28px] text-on-surface-variant">Comodidades pensadas para una estadía perfecta en la montaña.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "wifi", title: "WiFi Starlink", desc: "Conexión satelital de alta velocidad en todo el predio." },
              { icon: "kitchen", title: "Cocina Equipada", desc: "Totalmente a disposición con vajilla y electrodomésticos." },
              { icon: "outdoor_grill", title: "Quincho y Parrilla", desc: "Espacio ideal para asados y reuniones al aire libre." },
              { icon: "local_parking", title: "Estacionamiento", desc: "Espacio seguro y gratuito dentro de la propiedad." },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-warm-beige flex items-center justify-center mb-4 text-deep-forest border border-earth-gold/20">
                  <span className="material-symbols-outlined text-[32px]">{item.icon}</span>
                </div>
                <h4 className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest mb-2">{item.title}</h4>
                <p className="text-[14px] leading-[24px] text-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
