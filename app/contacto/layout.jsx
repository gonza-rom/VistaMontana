export const metadata = {
  title: "Contacto",
  description:
    "Contactanos por WhatsApp, email o el formulario para consultar disponibilidad en Vista Montaña, Balcozna, Catamarca.",
  alternates: { canonical: "/contacto" },
  openGraph: {
    title: "Contacto | Vista Montaña",
    description: "Consultá disponibilidad en Vista Montaña, Balcozna, Catamarca.",
    images: ["/og/vista-exterior.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contacto | Vista Montaña",
    description: "Consultá disponibilidad en Vista Montaña, Balcozna, Catamarca.",
    images: ["/og/vista-exterior.jpg"],
  },
};

export default function ContactoLayout({ children }) {
  return children;
}
