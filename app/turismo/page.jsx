import { supabase } from "@/lib/supabase";
import dynamic from "next/dynamic";
import Image from "next/image";

const MapaTuristico = dynamic(() => import("@/components/MapaTuristico"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] rounded-xl bg-surface-container-low flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-forest mx-auto mb-4" />
        <p className="text-on-surface-variant text-[14px]">Cargando mapa...</p>
      </div>
    </div>
  ),
});

export const metadata = {
  title: "Turismo",
  description:
    "Descubrí El Saltón, miradores y senderos cerca de Vista Montaña en Balcozna, Catamarca.",
  alternates: { canonical: "/turismo" },
  openGraph: {
    title: "Turismo en Balcozna | Vista Montaña",
    description: "El Saltón, miradores y senderos cerca de Vista Montaña en Balcozna, Catamarca.",
    images: ["/og/salton-1.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Turismo en Balcozna | Vista Montaña",
    description: "El Saltón, miradores y senderos cerca de Vista Montaña en Balcozna, Catamarca.",
    images: ["/og/salton-1.jpg"],
  },
};

const TIPO_ICONOS = {
  cascada: "water_drop",
  mirador: "visibility",
  sendero: "hiking",
  cumbre: "landscape",
  rio: "water",
};

export default async function Turismo() {
  const db = supabase();

  const { data: lugares, error } = await db
    .from("lugares_turisticos")
    .select("*")
    .eq("activo", true)
    .order("distancia_km");

  if (error) {
    console.error("Error cargando lugares:", error);
  }

  const getDificultadTexto = (dificultad) => {
    switch (dificultad) {
      case "facil":
        return "Fácil";
      case "moderado":
        return "Moderado";
      case "dificil":
        return "Difícil";
      default:
        return dificultad;
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-24 pb-32 md:pt-32 md:pb-48 px-6 md:px-10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/mirador-las-lajas.avif"
            alt="Sierras de Balcozna, Catamarca"
            fill
            priority
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-warm-beige/80 via-warm-beige/90 to-warm-beige" />
        </div>
        <div className="max-w-[1200px] mx-auto relative z-10 text-center">
          <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-bold text-deep-forest mb-6">
            Descubrí los Tesoros de Balcozna
          </h1>
          <p className="text-[18px] leading-[32px] text-on-surface-variant max-w-2xl mx-auto mb-12">
            Explorá la majestuosidad natural de nuestras sierras. Cascadas, miradores panorámicos y senderos que te
            conectan con la esencia de la montaña.
          </p>
          <div className="inline-block bg-warm-beige rounded-full px-6 py-2 border border-earth-gold/30">
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-deep-forest flex items-center gap-2">
              <span className="material-symbols-outlined text-earth-gold text-[16px]">explore</span>
              Aventuras Naturales
            </span>
          </div>
        </div>
      </section>

      {/* Mapa + Listado */}
      <section className="py-16 md:py-24 px-6 md:px-10 max-w-[1200px] mx-auto">
        {lugares && lugares.length > 0 && (
          <div className="mb-16">
            <h2 className="font-display text-[24px] leading-[32px] text-deep-forest mb-6">Mapa de Atractivos</h2>
            <MapaTuristico lugares={lugares} />
          </div>
        )}

        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="font-display text-[32px] leading-[40px] font-semibold text-deep-forest mb-2">Atractivos Turísticos</h2>
            <p className="text-[16px] leading-[28px] text-on-surface-variant">Los secretos mejor guardados de nuestro valle.</p>
          </div>
        </div>

        {lugares && lugares.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lugares.map((lugar) => (
              <div key={lugar.id} className="bg-pure-white rounded-2xl ambient-shadow overflow-hidden flex flex-col group">
                <div className="relative h-56 bg-surface-container-low">
                  {lugar.imagen ? (
                    <Image
                      src={`/${lugar.imagen}`}
                      alt={lugar.nombre}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-warm-beige">
                      <span className="material-symbols-outlined text-[48px] text-earth-gold">
                        {TIPO_ICONOS[lugar.tipo] || "location_on"}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-earth-gold mb-4">
                    <span className="material-symbols-outlined icon-fill text-[18px]">{TIPO_ICONOS[lugar.tipo] || "location_on"}</span>
                    <span className="text-[12px] font-semibold tracking-[0.1em] uppercase">{lugar.tipo}</span>
                  </div>
                  <h3 className="font-display text-[24px] leading-[32px] text-deep-forest mb-3">{lugar.nombre}</h3>
                  <p className="text-[14px] leading-[24px] text-on-surface-variant mb-6 flex-grow">{lugar.descripcion}</p>

                  <div className="grid grid-cols-2 gap-4 mb-6 pt-6 border-t border-surface-variant">
                    <div>
                      <span className="block text-[10px] font-semibold tracking-[0.1em] uppercase text-on-surface-variant/70 mb-1">
                        Distancia
                      </span>
                      <span className="text-[14px] text-deep-forest font-medium flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-earth-gold">location_on</span>
                        {lugar.distancia_km} km
                      </span>
                    </div>
                    {lugar.duracion_visita && (
                      <div>
                        <span className="block text-[10px] font-semibold tracking-[0.1em] uppercase text-on-surface-variant/70 mb-1">
                          Duración
                        </span>
                        <span className="text-[14px] text-deep-forest font-medium flex items-center gap-1">
                          <span className="material-symbols-outlined text-[16px] text-earth-gold">timer</span>
                          {lugar.duracion_visita}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mb-6">
                    <span className="material-symbols-outlined text-[16px] text-earth-gold">terrain</span>
                    <span className="text-[12px] font-semibold tracking-[0.05em] uppercase text-deep-forest">
                      Dificultad: {getDificultadTexto(lugar.dificultad)}
                    </span>
                  </div>

                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${lugar.latitud},${lugar.longitud}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 bg-deep-forest text-pure-white text-[14px] font-semibold tracking-[0.05em] uppercase py-3 rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Cómo llegar
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-surface-container-low rounded-2xl">
            <span className="material-symbols-outlined text-[64px] text-outline-variant mb-4 block">landscape</span>
            <p className="text-[20px] text-on-surface-variant">No hay lugares turísticos disponibles</p>
          </div>
        )}
      </section>

      {/* Consejos */}
      <section className="py-16 md:py-24 bg-surface-container-low px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-[32px] leading-[40px] font-semibold text-deep-forest mb-4">Prepará tu Aventura</h2>
            <p className="text-[18px] leading-[32px] text-on-surface-variant max-w-2xl mx-auto">
              Consejos esenciales para disfrutar de la montaña de manera segura y confortable.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-pure-white rounded-2xl ambient-shadow p-8 md:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-warm-beige flex items-center justify-center text-earth-gold">
                  <span className="material-symbols-outlined">backpack</span>
                </div>
                <h3 className="font-display text-[24px] leading-[32px] text-deep-forest">Qué llevar</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Calzado cómodo y resistente para caminar en terreno irregular.",
                  "Protector solar, anteojos de sol y gorra o sombrero.",
                  "Agua suficiente (mínimo 2 litros por persona).",
                  "Cámara fotográfica o celular con batería completa.",
                  "Ropa abrigada: el clima en la montaña cambia rápidamente.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-4 text-[15px] leading-[26px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-earth-gold mt-0.5">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-pure-white rounded-2xl ambient-shadow p-8 md:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-warm-beige flex items-center justify-center text-earth-gold">
                  <span className="material-symbols-outlined">info</span>
                </div>
                <h3 className="font-display text-[24px] leading-[32px] text-deep-forest">Recomendaciones</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Empezá tus recorridos temprano para aprovechar al máximo la luz del día.",
                  "Respetá la naturaleza: llevate toda tu basura de regreso.",
                  "Consultá el pronóstico del clima antes de iniciar cualquier sendero.",
                  "Algunos senderos de mayor dificultad requieren guía.",
                  "Avisá siempre tu itinerario antes de salir.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-4 text-[15px] leading-[26px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-deep-forest/50 mt-0.5">arrow_right</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
