import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import BookingBar from "@/components/BookingBar";
import { cargarTemporadas, precioDeNoche, hoyArgentina } from "@/lib/precios";

// Los precios cambian con las temporadas: se regenera cada hora
export const revalidate = 3600;

async function getPreciosDesde() {
  try {
    const db = supabase();
    const { data, error } = await db
      .from("alojamientos")
      .select("id, tipo, capacidad, precio_por_noche")
      .eq("activo", true);

    if (error || !data) return { habitacion: null, casa: null };
    const temporadas = await cargarTemporadas(db, { desde: hoyArgentina() });
    const precioHoy = (a) => precioDeNoche(a, hoyArgentina(), temporadas);

    const precios = (tipo) =>
      data
        .filter((a) => a.tipo === tipo && a.precio_por_noche)
        .map(precioHoy);

    const habitacionPrecios = precios("habitacion");
    const casa = data.find((a) => a.tipo === "casa");

    return {
      habitacion: habitacionPrecios.length ? Math.min(...habitacionPrecios) : null,
      casa: casa
        ? { precio: casa.precio_por_noche ? precioHoy(casa) : null, capacidad: casa.capacidad }
        : null,
    };
  } catch {
    return { habitacion: null, casa: null };
  }
}

const formatPrecio = (n) => `$${Math.round(n).toLocaleString("es-AR")}`;

export default async function Home() {
  const precios = await getPreciosDesde();

  return (
    <div>
      {/* Hero */}
      <header className="relative w-full h-[85vh] min-h-[600px] -mt-20 flex items-center justify-center overflow-hidden">
        <Image
          src="/cumbre-balcosna.avif"
          alt="Vista panorámica de las sierras de Balcozna, Catamarca"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-deep-forest/50 mix-blend-multiply" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 text-center flex flex-col items-center pt-20">
          <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-bold text-pure-white mb-6 tracking-tight drop-shadow-md">
            VISTA MONTAÑA
          </h1>
          <p className="font-display text-[24px] leading-[32px] text-warm-beige mb-4 max-w-2xl drop-shadow-md">
            Tu refugio en las sierras de Catamarca
          </p>
          <p className="text-[18px] leading-[32px] text-pure-white/90 mb-10 max-w-3xl drop-shadow-md">
            Descansá, desconectá y disfrutá de Balcozna rodeado de naturaleza.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link
              href="/alquileres"
              className="bg-pure-white text-deep-forest px-8 py-4 rounded-lg text-[14px] font-semibold tracking-[0.1em] uppercase hover:bg-warm-beige transition-colors text-center"
            >
              Ver alojamientos
            </Link>
            <a
              href="#reservar"
              className="border border-pure-white text-pure-white px-8 py-4 rounded-lg text-[14px] font-semibold tracking-[0.1em] uppercase hover:bg-pure-white/10 transition-colors text-center"
            >
              Consultar disponibilidad
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-pure-white/80 text-[14px] tracking-wide drop-shadow-sm">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">location_on</span> Balcozna
            </span>
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">landscape</span> Sierras de Catamarca
            </span>
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">wifi</span> WiFi Starlink
            </span>
          </div>
        </div>
      </header>

      {/* Mini booking bar */}
      <BookingBar />

      {/* Alojamientos */}
      <section className="py-24 px-6 md:px-10 max-w-[1200px] mx-auto" id="alojamientos">
        <div className="text-center mb-16">
          <h2 className="font-display text-[32px] leading-[40px] md:text-[40px] md:leading-[48px] font-semibold text-deep-forest mb-4">
            Elegí tu experiencia
          </h2>
          <p className="text-[18px] leading-[32px] text-on-surface-variant max-w-2xl mx-auto">
            Diferentes opciones pensadas para tu comodidad, siempre con el entorno natural como protagonista.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link
            href="/alquileres"
            className="bg-pure-white rounded-2xl ambient-shadow overflow-hidden flex flex-col group hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="h-64 overflow-hidden relative">
              <Image
                src="/habitacion-1.avif"
                alt="Habitaciones en Vista Montaña"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-display text-[24px] leading-[32px] font-medium text-deep-forest">Habitaciones</h3>
                <span className="material-symbols-outlined text-earth-gold">bed</span>
              </div>
              <p className="text-[16px] leading-[28px] text-on-surface-variant mb-6 flex-grow">
                Ideales para parejas o grupos chicos que buscan confort y descanso con vistas inmejorables.
              </p>
              <div className="pt-6 border-t border-outline-variant/30 mt-auto flex justify-between items-center">
                <span className="text-[12px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant">
                  {precios.habitacion ? "Desde" : "Consultar"}
                </span>
                {precios.habitacion ? (
                  <span className="font-display text-[24px] leading-[32px] text-deep-forest">
                    {formatPrecio(precios.habitacion)}{" "}
                    <span className="text-[14px] font-normal text-on-surface-variant">/ noche</span>
                  </span>
                ) : (
                  <span className="text-[14px] font-semibold text-deep-forest">Ver disponibilidad</span>
                )}
              </div>
            </div>
          </Link>

          <Link
            href="/alquileres"
            className="bg-pure-white rounded-2xl ambient-shadow overflow-hidden flex flex-col group hover:-translate-y-1 transition-transform duration-300 relative border border-earth-gold/20"
          >
            <div className="absolute top-4 right-4 bg-earth-gold text-pure-white px-3 py-1 rounded-full text-[10px] tracking-[0.15em] uppercase z-10">
              Casa completa
            </div>
            <div className="h-64 overflow-hidden relative">
              <Image
                src="/casa-completa.avif"
                alt="Casa completa Vista Montaña"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-display text-[24px] leading-[32px] font-medium text-deep-forest">Casa completa</h3>
                <span className="material-symbols-outlined text-earth-gold">home</span>
              </div>
              <p className="text-[16px] leading-[28px] text-on-surface-variant mb-6 flex-grow">
                Espacio exclusivo para familias o grupos grandes, con quincho y cocina totalmente equipada.
              </p>
              <div className="pt-6 border-t border-outline-variant/30 mt-auto flex justify-between items-center">
                <span className="text-[12px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant">
                  {precios.casa?.capacidad ? "Capacidad" : "Consultar"}
                </span>
                {precios.casa?.capacidad ? (
                  <span className="text-[18px] leading-[32px] font-semibold text-deep-forest">
                    Hasta {precios.casa.capacidad} personas
                  </span>
                ) : (
                  <span className="text-[14px] font-semibold text-deep-forest">Ver disponibilidad</span>
                )}
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Servicios */}
      <section className="py-24 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <h2 className="font-display text-[32px] leading-[40px] font-semibold text-deep-forest mb-12 text-center">
            Tu estadía incluye
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-8">
            {[
              { icon: "wifi", title: "WiFi Starlink", desc: "Conexión satelital de alta velocidad en la montaña." },
              { icon: "directions_car", title: "Estacionamiento", desc: "Espacio seguro y gratuito para tu vehículo." },
              { icon: "outdoor_grill", title: "Parrilla y Quincho", desc: "Áreas comunes preparadas para disfrutar asados." },
              { icon: "hot_tub", title: "Agua Caliente", desc: "Baños equipados con ducha caliente las 24 hs." },
              { icon: "deck", title: "Espacios Exteriores", desc: "Amplios jardines y lugares para relajarse al aire libre." },
              { icon: "bed", title: "Confort Total", desc: "Habitaciones equipadas con ropa blanca de calidad." },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-warm-beige flex items-center justify-center mb-4 border border-earth-gold/30">
                  <span className="material-symbols-outlined text-[32px] text-deep-forest font-light">{item.icon}</span>
                </div>
                <h4 className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest mb-2">{item.title}</h4>
                <p className="text-[14px] leading-[24px] text-on-surface-variant max-w-[200px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Turismo: El Saltón */}
      <section className="py-24 px-6 md:px-10 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative rounded-2xl overflow-hidden h-[500px] ambient-shadow">
            <Image
              src="/salton-2.avif"
              alt="Cascada El Saltón en Balcozna"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 md:order-2">
            <span className="inline-block px-3 py-1 bg-surface-container-low text-on-surface-variant rounded-full text-[10px] tracking-[0.15em] uppercase mb-4">
              Imperdible
            </span>
            <h2 className="font-display text-[36px] leading-[44px] md:text-[48px] md:leading-[56px] font-bold text-deep-forest mb-6">
              Descubrí El Saltón
            </h2>
            <p className="text-[18px] leading-[32px] text-on-surface-variant mb-8">
              Una cascada escondida en las sierras de Balcozna, de aguas cristalinas rodeada de vegetación
              autóctona. El lugar perfecto para reconectar con la naturaleza de Catamarca, a minutos del hospedaje.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              {["Trekking", "Naturaleza", "Fotografía", "Paisajes"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full border border-outline-variant/50 text-[12px] font-semibold tracking-[0.05em] uppercase text-deep-forest bg-pure-white"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="border-t border-outline-variant/30 pt-8">
              <h3 className="font-display text-[24px] leading-[32px] text-deep-forest mb-4">¿Qué más podés visitar?</h3>
              <ul className="space-y-4">
                {["El pintoresco pueblo de Balcozna.", "El Mirador Las Lajas, con vistas panorámicas de la sierra.", "El Río Las Lajas y sus senderos naturales."].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-earth-gold">check_circle</span>
                      <span className="text-[16px] leading-[28px]">{item}</span>
                    </li>
                  )
                )}
              </ul>
              <Link
                href="/turismo"
                className="inline-flex items-center gap-2 mt-8 text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest hover:text-earth-gold transition-colors"
              >
                Ver todos los atractivos
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Experiencia */}
      <section className="py-24 bg-deep-forest text-pure-white relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 relative z-10">
          <h2 className="font-display text-[32px] leading-[40px] font-semibold text-center mb-16">Viví Balcozna</h2>
          <div className="flex flex-col md:flex-row justify-between items-center relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-outline-variant/20 -translate-y-1/2 z-0" />
            {[
              { icon: "wb_twilight", label: "Despertar", active: true },
              { icon: "coffee", label: "Desayuno" },
              { icon: "hiking", label: "Explorar" },
              { icon: "water_drop", label: "El Saltón", gold: true },
              { icon: "nightlight", label: "Atardecer" },
            ].map((step) => (
              <div key={step.label} className="flex flex-col items-center relative z-10 mb-8 md:mb-0 w-full md:w-auto">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                    step.gold
                      ? "bg-earth-gold text-pure-white ambient-shadow"
                      : step.active
                      ? "bg-pure-white text-deep-forest ambient-shadow"
                      : "bg-deep-forest text-pure-white border border-outline-variant/30"
                  }`}
                >
                  <span className="material-symbols-outlined">{step.icon}</span>
                </div>
                <span className={`text-[14px] font-semibold tracking-[0.1em] uppercase text-center ${step.gold ? "font-bold" : "text-pure-white/70"}`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galería */}
      <section className="py-24 px-6 md:px-10 max-w-[1200px] mx-auto" id="galeria">
        <div className="text-center mb-12">
          <h2 className="font-display text-[32px] leading-[40px] font-semibold text-deep-forest mb-4">Nuestros Espacios</h2>
          <Link
            href="/galeria"
            className="inline-flex items-center gap-2 text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest hover:text-earth-gold transition-colors"
          >
            Ver galería completa
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[800px]">
          <Link href="/galeria" className="md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden relative group ambient-shadow h-[400px] md:h-auto">
            <Image
              src="/patio-6.avif"
              alt="Patio principal del hospedaje"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
              <p className="text-pure-white font-display text-[24px]">Patio Principal</p>
            </div>
          </Link>
          <Link href="/galeria" className="rounded-2xl overflow-hidden relative group h-[250px] md:h-auto">
            <Image
              src="/quincho-3.avif"
              alt="Quincho con parrilla"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </Link>
          <Link href="/galeria" className="rounded-2xl overflow-hidden relative group h-[250px] md:h-auto">
            <Image
              src="/habitacion-2.avif"
              alt="Habitación confortable"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </Link>
          <Link href="/galeria" className="md:col-span-2 rounded-2xl overflow-hidden relative group h-[250px] md:h-auto">
            <Image
              src="/vista-exterior.avif"
              alt="Área de descanso al aire libre"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Link>
        </div>
      </section>

      {/* Ubicación y FAQ */}
      <section className="py-24 bg-surface-container-low border-t border-outline-variant/20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Ubicación */}
            <div>
              <h2 className="font-display text-[32px] leading-[40px] font-semibold text-deep-forest mb-6">Ubicación</h2>
              <p className="text-[16px] leading-[28px] text-on-surface-variant mb-8">
                Estamos en Balcozna, Catamarca. Compartinos tus fechas y te confirmamos disponibilidad y la mejor
                forma de llegar hasta el hospedaje.
              </p>
              <div className="rounded-xl overflow-hidden ambient-shadow h-64 mb-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9912.586978179852!2d-65.73406123891783!3d-27.86531221913398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9423f9e4c16cb9d3%3A0x701876b42168291d!2sHospedaje%20Vista%20Monta%C3%B1a!5e0!3m2!1ses-419!2sar!4v1763955128449!5m2!1ses-419!2sar"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Ubicación Hospedaje Vista Montaña"
                />
              </div>
              <a
                href="https://maps.google.com/?q=Balcozna,Catamarca"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-deep-forest text-[14px] font-semibold tracking-[0.1em] uppercase hover:text-earth-gold transition-colors"
              >
                <span className="material-symbols-outlined">directions_car</span>
                Cómo llegar
              </a>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="font-display text-[32px] leading-[40px] font-semibold text-deep-forest mb-6">Preguntas Frecuentes</h2>
              <div className="space-y-4">
                <details className="group bg-pure-white rounded-lg p-6 ambient-shadow" open>
                  <summary className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest flex justify-between items-center list-none cursor-pointer">
                    ¿Cómo es la conexión de internet?
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <p className="text-[14px] leading-[24px] text-on-surface-variant mt-4 pt-4 border-t border-outline-variant/20">
                    Contamos con internet satelital Starlink de alta velocidad, ideal para teletrabajo o streaming sin
                    interrupciones.
                  </p>
                </details>
                <details className="group bg-pure-white rounded-lg p-6 ambient-shadow">
                  <summary className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest flex justify-between items-center list-none cursor-pointer">
                    ¿Cómo reservo mi estadía?
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <p className="text-[14px] leading-[24px] text-on-surface-variant mt-4 pt-4 border-t border-outline-variant/20">
                    Escribinos por WhatsApp o completá el formulario de contacto con las fechas que te interesan y te
                    confirmamos disponibilidad y precio.
                  </p>
                </details>
                <details className="group bg-pure-white rounded-lg p-6 ambient-shadow">
                  <summary className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest flex justify-between items-center list-none cursor-pointer">
                    ¿Puedo alquilar solo una habitación?
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <p className="text-[14px] leading-[24px] text-on-surface-variant mt-4 pt-4 border-t border-outline-variant/20">
                    Sí, ofrecemos habitaciones individuales o la casa completa para grupos más grandes. Todas
                    incluyen acceso a las áreas comunes.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
