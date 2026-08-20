"use client";

import { useState } from "react";
import { gtmEvent } from "@/lib/gtm";

const WHATSAPP_NUMBER = "5493834946767";

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  });
  const [exito, setExito] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const partes = [
      "¡Hola! Te escribo desde el formulario de contacto de Vista Montaña.",
      `Nombre: ${formData.nombre}`,
      `Email: ${formData.email}`,
    ];
    if (formData.telefono) partes.push(`Teléfono: ${formData.telefono}`);
    partes.push(`Mensaje: ${formData.mensaje}`);

    const mensaje = encodeURIComponent(partes.join("\n"));

    gtmEvent("click_whatsapp", { origen: "formulario_contacto" });

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`, "_blank", "noopener,noreferrer");

    setExito(true);
    setFormData({ nombre: "", email: "", telefono: "", mensaje: "" });
    setTimeout(() => setExito(false), 5000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="w-full px-6 md:px-10 py-24 max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-bold text-deep-forest mb-6">
          Estamos para ayudarte
        </h1>
        <p className="text-[18px] leading-[32px] text-on-surface-variant max-w-2xl">
          ¿Tenés alguna pregunta? Nos encantaría ayudarte. Estamos disponibles para responder tus consultas sobre
          reservas, disponibilidad, lugares turísticos y todo lo que necesites saber sobre tu estadía en Balcozna.
        </p>
      </section>

      {/* Contact Split Layout */}
      <section className="w-full px-6 md:px-10 pb-24 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {/* Info */}
          <div className="flex flex-col space-y-12">
            <div>
              <h2 className="font-display text-[32px] leading-[40px] font-semibold text-deep-forest mb-8">Hablemos</h2>
              <div className="space-y-8">
                <div className="flex items-start group">
                  <span className="material-symbols-outlined icon-fill text-earth-gold mr-4 text-[24px] group-hover:text-deep-forest transition-colors">
                    location_on
                  </span>
                  <div>
                    <h3 className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest mb-1">Dirección</h3>
                    <p className="text-[16px] leading-[28px] text-on-surface-variant">
                      Balcozna, Catamarca
                      <br />
                      Argentina
                    </p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <span className="material-symbols-outlined icon-fill text-earth-gold mr-4 text-[24px] group-hover:text-deep-forest transition-colors">
                    call
                  </span>
                  <div>
                    <h3 className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest mb-1">
                      Teléfono / WhatsApp
                    </h3>
                    <a
                      href="https://wa.me/5493834946767"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[16px] leading-[28px] text-on-surface-variant hover:text-earth-gold transition-colors"
                    >
                      +54 9 383 494-6767
                    </a>
                  </div>
                </div>
                <div className="flex items-start group">
                  <span className="material-symbols-outlined icon-fill text-earth-gold mr-4 text-[24px] group-hover:text-deep-forest transition-colors">
                    mail
                  </span>
                  <div>
                    <h3 className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest mb-1">Email</h3>
                    <a
                      href="mailto:hospedajevistamontana@gmail.com"
                      className="text-[16px] leading-[28px] text-on-surface-variant hover:text-earth-gold transition-colors"
                    >
                      hospedajevistamontana@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start group">
                  <span className="material-symbols-outlined icon-fill text-earth-gold mr-4 text-[24px] group-hover:text-deep-forest transition-colors">
                    schedule
                  </span>
                  <div>
                    <h3 className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest mb-1">Horarios</h3>
                    <p className="text-[16px] leading-[28px] text-on-surface-variant">Lunes a Domingo: 8:00 - 20:00 hs</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Redes Sociales */}
            <div>
              <h3 className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest mb-4">Seguinos en Redes</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61556534558118"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-warm-beige flex items-center justify-center text-deep-forest hover:bg-earth-gold hover:text-pure-white transition-all duration-300"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/vistamontanahospedaje/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-warm-beige flex items-center justify-center text-deep-forest hover:bg-earth-gold hover:text-pure-white transition-all duration-300"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/5493834946767"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-warm-beige flex items-center justify-center text-deep-forest hover:bg-earth-gold hover:text-pure-white transition-all duration-300"
                  aria-label="WhatsApp"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Mapa */}
            <div>
              <h3 className="text-[14px] font-semibold tracking-[0.1em] uppercase text-deep-forest mb-4">Nuestra Ubicación</h3>
              <div className="rounded-xl overflow-hidden ambient-shadow h-64">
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
            </div>
          </div>

          {/* Formulario */}
          <div>
            <div className="bg-pure-white rounded-xl ambient-shadow p-8 md:p-12">
              <h2 className="font-display text-[24px] leading-[32px] text-deep-forest mb-8">Envianos un Mensaje</h2>

              {exito && (
                <div className="p-4 rounded-lg mb-6 bg-warm-beige border border-earth-gold/30 text-deep-forest text-[14px] flex items-center gap-2">
                  <span className="material-symbols-outlined text-earth-gold text-[20px]">check_circle</span>
                  Te abrimos WhatsApp con tu mensaje. ¡Ya casi hablamos!
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[12px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant mb-2">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="w-full bg-warm-beige border-0 border-b border-deep-forest/20 focus:border-earth-gold focus:ring-0 px-4 py-3 text-[16px] text-deep-forest transition-colors"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-warm-beige border-0 border-b border-deep-forest/20 focus:border-earth-gold focus:ring-0 px-4 py-3 text-[16px] text-deep-forest transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    className="w-full bg-warm-beige border-0 border-b border-deep-forest/20 focus:border-earth-gold focus:ring-0 px-4 py-3 text-[16px] text-deep-forest transition-colors"
                    placeholder="+54 9 383 494-6767"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full bg-warm-beige border-0 border-b border-deep-forest/20 focus:border-earth-gold focus:ring-0 px-4 py-3 text-[16px] text-deep-forest transition-colors resize-none"
                    placeholder="Contanos en qué podemos ayudarte..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-deep-forest text-pure-white rounded-lg py-4 text-[14px] font-semibold tracking-[0.1em] uppercase hover:opacity-90 transition-opacity mt-4"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  Enviar por WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
