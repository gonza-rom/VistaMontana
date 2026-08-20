"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Galeria() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("todas");

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  const imagenes = {
    habitaciones: [
      { src: "/habitacion-1.avif", alt: "Habitación acogedora", title: "Habitación 1" },
      { src: "/habitacion-2.avif", alt: "Habitación confortable", title: "Habitación 2" },
      { src: "/habitacion-3.avif", alt: "Habitación con vista", title: "Habitación 3" },
    ],
    patios: [
      { src: "/patio-1.avif", alt: "Patio principal", title: "Patio Principal" },
      { src: "/patio-2.avif", alt: "Patio exterior", title: "Patio Exterior" },
      { src: "/patio-3.avif", alt: "Área de descanso", title: "Área de Descanso" },
      { src: "/patio-4.avif", alt: "Espacio al aire libre", title: "Espacio Exterior" },
      { src: "/patio-5.avif", alt: "Jardín", title: "Jardín" },
      { src: "/patio-6.avif", alt: "Jardín", title: "Jardín" },
      { src: "/patio-noche.avif", alt: "Patio de noche", title: "Patio Nocturno" },
    ],
    quincho: [
      { src: "/quincho.avif", alt: "Quincho principal", title: "Quincho" },
      { src: "/quincho-2.avif", alt: "Área de parrilla", title: "Área de Parrilla" },
      { src: "/quincho-3.avif", alt: "Espacio para reuniones", title: "Espacio Social" },
    ],
    salton: [
      { src: "/salton-1.avif", alt: "Cascada El Saltón", title: "El Saltón 1" },
      { src: "/salton-2.avif", alt: "El Saltón vista panorámica", title: "El Saltón 2" },
      { src: "/salton-3.avif", alt: "Cascada desde arriba", title: "El Saltón 3" },
      { src: "/salton-4.avif", alt: "Sendero al Saltón", title: "El Saltón 4" },
      { src: "/salton-5.avif", alt: "Vista lateral cascada", title: "El Saltón 5" },
      { src: "/salton-6.avif", alt: "Poza del Saltón", title: "El Saltón 6" },
      { src: "/salton-7.avif", alt: "Naturaleza en El Saltón", title: "El Saltón 7" },
      { src: "/salton-8.avif", alt: "Camino a la cascada", title: "El Saltón 8" },
      { src: "/salton-9.avif", alt: "Vista completa", title: "El Saltón 9" },
    ],
    miradores: [
      { src: "/mirador-las-lajas.avif", alt: "Mirador Las Lajas", title: "Mirador Las Lajas" },
      { src: "/mirador-las-lajas2.avif", alt: "Vista desde el mirador", title: "Mirador Las Lajas 2" },
      { src: "/mirador-las-lajas3.avif", alt: "Panorámica del mirador", title: "Mirador Las Lajas 3" },
    ],
    vistas: [
      { src: "/montana-1.avif", alt: "Vista de las montañas", title: "Montañas 1" },
      { src: "/montanas-2.avif", alt: "Sierras de Catamarca", title: "Montañas 2" },
      { src: "/vista-exterior.avif", alt: "Vista exterior del hospedaje", title: "Vista Exterior" },
    ],
    visitas: [
      { src: "/visitas-1.avif", alt: "Huéspedes disfrutando del hospedaje", title: "Visitas de Huéspedes" },
      { src: "/visitas-2.avif", alt: "Momentos de nuestros visitantes", title: "Recuerdos de Visitas" },
      { src: "/visitas-3.avif", alt: "Momentos de nuestros visitantes", title: "Recuerdos de Visitas" },
      { src: "/visitas-4.avif", alt: "Momentos de nuestros visitantes", title: "Recuerdos de Visitas" },
      { src: "/visitas-5.avif", alt: "Momentos de nuestros visitantes", title: "Recuerdos de Visitas" },
    ],
  };

  const getImagenes = () => {
    if (selectedCategory === "todas") return Object.values(imagenes).flat();
    return imagenes[selectedCategory] || [];
  };

  const imagenesActuales = getImagenes();

  const categorias = [
    { id: "todas", nombre: "Todas", icon: "photo_library", count: Object.values(imagenes).flat().length },
    { id: "habitaciones", nombre: "Habitaciones", icon: "bed", count: imagenes.habitaciones.length },
    { id: "patios", nombre: "Patios", icon: "park", count: imagenes.patios.length },
    { id: "quincho", nombre: "Quincho", icon: "outdoor_grill", count: imagenes.quincho.length },
    { id: "salton", nombre: "El Saltón", icon: "water_drop", count: imagenes.salton.length },
    { id: "miradores", nombre: "Miradores", icon: "visibility", count: imagenes.miradores.length },
    { id: "vistas", nombre: "Vistas", icon: "landscape", count: imagenes.vistas.length },
    { id: "visitas", nombre: "Visitas", icon: "groups", count: imagenes.visitas.length },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative w-full h-[60vh] md:h-[70vh] -mt-20 pt-20 flex items-center justify-center overflow-hidden">
        <Image
          src="/montana-1.avif"
          alt="Sierras de Catamarca"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-deep-forest/50" />
        <div className="relative z-10 text-center px-6 md:px-10">
          <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-bold text-pure-white mb-6 drop-shadow-md">
            Galería de Experiencias
          </h1>
          <p className="text-[18px] leading-[32px] text-warm-beige max-w-2xl mx-auto drop-shadow-sm">
            Descubrí la belleza de nuestro hospedaje y los lugares increíbles que podés visitar.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 px-6 md:px-10 max-w-[1200px] mx-auto">
        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categorias.map((categoria) => (
            <button
              key={categoria.id}
              onClick={() => setSelectedCategory(categoria.id)}
              aria-pressed={selectedCategory === categoria.id}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors border ${
                selectedCategory === categoria.id
                  ? "bg-surface-container-high border-earth-gold text-deep-forest"
                  : "bg-warm-beige border-outline-variant text-on-surface-variant hover:border-earth-gold"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">{categoria.icon}</span>
              <span>{categoria.nombre}</span>
              <span className="text-[10px] opacity-70">{categoria.count}</span>
            </button>
          ))}
        </div>

        {/* Masonry */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {imagenesActuales.map((imagen, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedImage(imagen)}
              aria-label={`Ver foto ampliada: ${imagen.title}`}
              className="relative group overflow-hidden rounded-2xl break-inside-avoid ambient-shadow bg-pure-white block w-full text-left appearance-none border-0 p-0"
            >
              <Image
                src={imagen.src}
                alt={imagen.alt}
                width={600}
                height={600}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <h3 className="font-display text-[20px] text-pure-white">{imagen.title}</h3>
              </div>
            </button>
          ))}
        </div>

        {imagenesActuales.length === 0 && (
          <div className="text-center py-24">
            <span className="material-symbols-outlined text-[64px] text-outline-variant mb-4 block">image_not_supported</span>
            <p className="text-[20px] text-on-surface-variant font-medium">No hay imágenes en esta categoría</p>
          </div>
        )}
      </section>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-deep-forest/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-pure-white hover:text-earth-gold transition-colors z-10 bg-pure-white/10 rounded-full p-2 hover:bg-pure-white/20"
            aria-label="Cerrar"
          >
            <span className="material-symbols-outlined text-[28px]">close</span>
          </button>

          <div className="max-w-5xl max-h-[90vh] relative" onClick={(e) => e.stopPropagation()}>
            <div className="relative max-w-full max-h-[80vh]">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                width={1600}
                height={1000}
                className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-lg"
              />
            </div>
            <div className="mt-4 bg-deep-forest/60 backdrop-blur-md p-4 rounded-lg">
              <h3 className="font-display text-[20px] text-pure-white mb-1">{selectedImage.title}</h3>
              <p className="text-[14px] text-pure-white/80">{selectedImage.alt}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
