import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import { cache } from "react";
import Image from "next/image";
import Link from "next/link";
import ImageGallery from "@/components/ImageGallery";
import { SITE_URL } from "@/lib/site";
import { cargarTemporadas, precioDeNoche, temporadaDeNoche, hoyArgentina } from "@/lib/precios";

// Los datos de Supabase quedan en caché: se renuevan cada hora (y al guardar desde el panel)
export const revalidate = 3600;

const AMENITIES_CASA = [
  {
    icon: "bed",
    title: "3 Habitaciones",
    items: ["5 camas individuales", "2 camas dobles"],
  },
  {
    icon: "restaurant",
    title: "Cocina Equipada",
    items: ["Horno, vasos, platos y cubiertos", "Utensilios completos de cocina"],
  },
  {
    icon: "chair",
    title: "Sala de Estar",
    items: ["Mesa, sillas y TV con DirecTV"],
  },
  {
    icon: "outdoor_grill",
    title: "Quincho Contiguo",
    items: ["Parrilla con mesada", "Grifo y bacha para mayor comodidad"],
  },
  {
    icon: "shower",
    title: "2 Baños Completos",
    items: ["Agua caliente con tanque"],
  },
  {
    icon: "wifi",
    title: "Extras",
    items: ["WiFi Starlink — Internet de alta velocidad", "Galpón de chapa para disfrutar de la lluvia"],
  },
];

const AMENITIES_HABITACION = [
  {
    icon: "check_circle",
    title: "Acceso a Áreas Comunes",
    items: [
      "WiFi Starlink — Internet de alta velocidad",
      "Cocina equipada completa",
      "Sala de estar con TV DirecTV",
      "Quincho con parrilla",
      "Baños con agua caliente",
    ],
  },
];

const getAlojamiento = cache(async (id) => {
  const db = supabase();
  const { data, error } = await db
    .from("alojamientos")
    .select("*")
    .eq("id", id)
    .eq("activo", true)
    .single();

  if (error || !data) return null;
  return data;
});

const OG_IMAGES = new Set(["patio-6", "habitacion-1", "habitacion-2", "habitacion-3"]);

function getFotos(alquiler) {
  let fotos = [];
  if (alquiler.tipo === "casa") {
    fotos = ["patio-6.avif", "patio-5.webp", "quincho.webp", "habitacion-1.avif", "habitacion-2.avif", "habitacion-3.avif"];
  } else if (alquiler.fotos) {
    try {
      const fotosArray = typeof alquiler.fotos === "string" ? JSON.parse(alquiler.fotos) : alquiler.fotos;
      if (Array.isArray(fotosArray)) {
        fotos = fotosArray.map((foto) => foto.split("/").pop());
      }
    } catch {
      fotos = ["habitacion-1.avif"];
    }
  }
  if (fotos.length === 0) fotos = ["habitacion-1.avif"];
  return fotos;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const alquiler = await getAlojamiento(id);
  if (!alquiler) return { title: "Alojamiento" };

  const esCasa = alquiler.tipo === "casa";
  const description =
    alquiler.descripcion ||
    `${esCasa ? "Casa completa" : "Habitación"} en Vista Montaña, Balcozna, Catamarca. Hasta ${alquiler.capacidad} personas.`;

  // WhatsApp/Facebook no muestran AVIF: usamos las versiones JPG de public/og/
  const base = getFotos(alquiler)[0].replace(/\.\w+$/, "");
  const image = OG_IMAGES.has(base) ? `/og/${base}.jpg` : "/og/habitacion-1.jpg";

  return {
    title: alquiler.nombre,
    description,
    alternates: { canonical: `/alquileres/${id}` },
    openGraph: {
      title: `${alquiler.nombre} | Vista Montaña`,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${alquiler.nombre} | Vista Montaña`,
      description,
      images: [image],
    },
  };
}

export default async function AlquilerDetalle({ params }) {
  const { id } = await params;
  const alquiler = await getAlojamiento(id);

  if (!alquiler) {
    notFound();
  }

  const fotos = getFotos(alquiler);
  const esCasa = alquiler.tipo === "casa";
  const amenities = esCasa ? AMENITIES_CASA : AMENITIES_HABITACION;
  const pageUrl = `${SITE_URL}/alquileres/${id}`;

  const hoy = hoyArgentina();
  const temporadas = (await cargarTemporadas(supabase(), { desde: hoy })).filter((t) => t.precios[alquiler.id] != null);
  const precioHoy = precioDeNoche(alquiler, hoy, temporadas);
  const temporadaHoy = temporadaDeNoche(alquiler.id, hoy, temporadas);
  const fechaCorta = (iso) => iso.split("-").reverse().slice(0, 2).join("/");

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: alquiler.nombre,
    description:
      alquiler.descripcion ||
      `${esCasa ? "Casa completa" : "Habitación"} en Vista Montaña, Balcozna, Catamarca. Hasta ${alquiler.capacidad} personas.`,
    image: `${SITE_URL}/${fotos[0]}`,
    url: pageUrl,
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "ARS",
      price: precioHoy,
      availability: "https://schema.org/InStock",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Alojamientos", item: `${SITE_URL}/alquileres` },
      { "@type": "ListItem", position: 3, name: alquiler.nombre, item: pageUrl },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="relative min-h-[60vh] md:min-h-[80vh] w-full -mt-20 flex items-end overflow-hidden pb-16 md:pb-24 pt-32">
        <Image
          src={`/${fotos[0]}`}
          alt={alquiler.nombre}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/90 via-deep-forest/50 to-transparent" />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-10">
          <Link href="/alquileres" className="inline-flex items-center gap-2 text-pure-white/80 hover:text-pure-white mb-8 transition-colors">
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span className="text-[14px] font-semibold tracking-[0.1em] uppercase">Volver a alojamientos</span>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-warm-beige/20 backdrop-blur-sm border border-warm-beige/30 text-pure-white px-4 py-2 rounded-full text-[12px] font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">{esCasa ? "home" : "bed"}</span>
                  {esCasa ? "Casa Completa" : "Habitación"}
                </span>
                <span className="bg-warm-beige/20 backdrop-blur-sm border border-warm-beige/30 text-pure-white px-4 py-2 rounded-full text-[12px] font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">group</span>
                  Hasta {alquiler.capacidad} personas
                </span>
              </div>
              <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-bold text-pure-white drop-shadow-md">
                {alquiler.nombre}
              </h1>
            </div>
            <div className="md:col-span-4 flex flex-col items-start md:items-end mt-4 md:mt-0">
              <div className="bg-pure-white/10 backdrop-blur-md border border-pure-white/20 rounded-xl p-6 w-full md:w-auto text-left md:text-right">
                <div className="text-[12px] font-semibold tracking-[0.1em] uppercase text-earth-gold mb-1">{temporadaHoy ? `Precio ${temporadaHoy.nombre}` : "Precio actual"}</div>
                <div className="font-display text-[32px] leading-[40px] text-pure-white mb-1">
                  ${precioHoy.toLocaleString("es-AR")}
                </div>
                <div className="text-[13px] text-warm-beige/70">{esCasa ? "por noche" : "por persona / noche"}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contenido */}
      <section className="py-24 w-full max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Columna izquierda */}
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <h2 className="font-display text-[24px] leading-[32px] text-deep-forest mb-6">Descripción</h2>
              <p className="text-[16px] leading-[28px] text-on-surface-variant mb-8">
                {alquiler.descripcion || "Alojamiento cómodo con todas las comodidades necesarias para una estadía placentera."}
              </p>

              {temporadas.length > 0 && (
                <div className="bg-pure-white rounded-2xl p-8 ambient-shadow border border-surface-variant mb-8">
                  <h3 className="font-display text-[20px] leading-[28px] text-deep-forest mb-4">Precios por temporada</h3>
                  <ul className="flex flex-col divide-y divide-surface-variant">
                    {temporadas.map((t) => (
                      <li key={t.id} className="flex items-center justify-between gap-4 py-3">
                        <div>
                          <p className="text-[15px] font-semibold text-deep-forest">{t.nombre}</p>
                          <p className="text-[13px] text-on-surface-variant">
                            {t.fecha_desde === t.fecha_hasta ? `Noche del ${fechaCorta(t.fecha_desde)}` : `Noches del ${fechaCorta(t.fecha_desde)} al ${fechaCorta(t.fecha_hasta)}`}
                          </p>
                        </div>
                        <p className="font-display text-[18px] text-deep-forest whitespace-nowrap">${t.precios[alquiler.id].toLocaleString("es-AR")}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[12px] text-on-surface-variant mt-3">{esCasa ? "Por noche." : "Por persona / noche."} Fuera de estas fechas: ${Number(alquiler.precio_por_noche).toLocaleString("es-AR")}.</p>
                </div>
              )}

              <div className="bg-pure-white rounded-2xl p-8 ambient-shadow border border-surface-variant">
                <h3 className="font-display text-[20px] leading-[28px] text-deep-forest mb-4">Contacto y Reservas</h3>
                <p className="text-[14px] leading-[24px] text-on-surface-variant mb-6">
                  Para consultar disponibilidad y realizar tu reserva, contactanos por WhatsApp o email.
                </p>
                <div className="flex flex-col gap-4">
                  <a
                    href="https://wa.me/5493834946767"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-deep-forest text-pure-white rounded-lg px-6 py-4 text-[14px] font-semibold tracking-[0.05em] uppercase transition-transform hover:scale-[1.02]"
                  >
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                    Contactar por WhatsApp
                  </a>
                  <Link
                    href="/contacto"
                    className="flex items-center justify-center gap-3 bg-transparent border border-outline-variant text-earth-gold rounded-lg px-6 py-4 text-[14px] font-semibold tracking-[0.05em] uppercase transition-colors hover:border-earth-gold"
                  >
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                    Enviar Email
                  </Link>
                </div>
                <div className="mt-8 pt-6 border-t border-surface-variant">
                  <div className="text-[12px] font-semibold tracking-[0.1em] uppercase text-on-surface-variant mb-2">Teléfono</div>
                  <div className="text-[16px] text-deep-forest font-semibold">+54 9 383 494-6767</div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha */}
          <div className="md:col-span-8 md:pl-8">
            <h2 className="font-display text-[24px] leading-[32px] text-deep-forest mb-12">Características y Comodidades</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-8">
              {amenities.map((item) => (
                <div key={item.title} className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-full bg-warm-beige border border-earth-gold/30 flex items-center justify-center text-deep-forest">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <h3 className="font-display text-[20px] leading-[28px] text-deep-forest">{item.title}</h3>
                  <ul className="flex flex-col gap-2 text-[15px] leading-[26px] text-on-surface-variant">
                    {item.items.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <span className="text-earth-gold mt-1">•</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galería de espacios */}
      <section className="py-24 bg-surface-container-low w-full">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 gap-4">
            <div>
              <h2 className="font-display text-[24px] leading-[32px] text-deep-forest mb-2">Galería de Espacios</h2>
              <p className="text-[16px] leading-[28px] text-on-surface-variant max-w-2xl">
                Conocé cada rincón antes de tu llegada.
              </p>
            </div>
            <Link
              href="/galeria"
              className="text-[14px] font-semibold tracking-[0.1em] uppercase text-earth-gold inline-flex items-center gap-2 hover:text-deep-forest transition-colors border-b border-earth-gold/30 pb-1 w-fit"
            >
              Ver galería completa
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <ImageGallery fotos={fotos} nombre={alquiler.nombre} />
        </div>
      </section>
    </div>
  );
}
