import Link from "next/link";
import Image from "next/image";
import SitioLayout from "./(sitio)/layout";

export const metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <SitioLayout>
    <section className="relative min-h-[75vh] w-full -mt-20 pt-20 flex items-center justify-center overflow-hidden">
      <Image
        src="/cumbre-balcosna.avif"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />
      <div className="absolute inset-0 bg-deep-forest/70" />
      <div className="relative z-10 max-w-[600px] mx-auto px-6 md:px-10 text-center flex flex-col items-center">
        <span className="material-symbols-outlined text-earth-gold text-[56px] mb-6">explore_off</span>
        <h1 className="font-display text-[36px] leading-[44px] md:text-[48px] md:leading-[56px] font-bold text-pure-white mb-4 drop-shadow-md">
          Página no encontrada
        </h1>
        <p className="text-[18px] leading-[32px] text-pure-white/90 mb-10 drop-shadow-sm">
          Parece que este sendero no lleva a ningún lado. La página que buscás no existe o cambió de lugar.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/"
            className="bg-pure-white text-deep-forest px-8 py-4 rounded-lg text-[14px] font-semibold tracking-[0.1em] uppercase hover:bg-warm-beige transition-colors text-center"
          >
            Volver al inicio
          </Link>
          <Link
            href="/alquileres"
            className="border border-pure-white text-pure-white px-8 py-4 rounded-lg text-[14px] font-semibold tracking-[0.1em] uppercase hover:bg-pure-white/10 transition-colors text-center"
          >
            Ver alojamientos
          </Link>
        </div>
      </div>
    </section>
    </SitioLayout>
  );
}
