export const metadata = {
  title: "Galería",
  description: "Fotos del hospedaje Vista Montaña y los alrededores de Balcozna, Catamarca.",
  alternates: { canonical: "/galeria" },
  openGraph: {
    title: "Galería | Vista Montaña",
    description: "Fotos del hospedaje Vista Montaña y los alrededores de Balcozna, Catamarca.",
    images: ["/og/patio-1.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galería | Vista Montaña",
    description: "Fotos del hospedaje Vista Montaña y los alrededores de Balcozna, Catamarca.",
    images: ["/og/patio-1.jpg"],
  },
};

export default function GaleriaLayout({ children }) {
  return children;
}
