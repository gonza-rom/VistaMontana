import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Script from "next/script";
import { Inter, Playfair_Display } from "next/font/google";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vista Montaña - Hospedaje en Balcozna",
    template: "%s | Vista Montaña",
  },
  description: "Alojamientos y turismo en Balcozna, Catamarca. Tu refugio en las sierras con vistas increíbles.",
  keywords: "hospedaje, balcozna, catamarca, alojamiento, turismo, sierras, el saltón, montaña",
  authors: [{ name: "Vista Montaña" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Vista Montaña - Hospedaje en Balcozna",
    description: "Tu refugio en las sierras de Catamarca. Alojamiento cómodo cerca de El Saltón.",
    url: SITE_URL,
    siteName: "Vista Montaña",
    images: [
      {
        url: "/og/home.jpg",
        type: "image/jpeg",
        width: 600,
        height: 600,
        alt: "Hospedaje Vista Montaña",
      },
    ],
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Vista Montaña - Hospedaje en Balcozna",
    description: "Tu refugio en las sierras de Catamarca",
    images: ["/og/home.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png" },
    ],
  },
};

const LODGING_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Vista Montaña",
  image: `${SITE_URL}/vista-exterior.avif`,
  url: SITE_URL,
  telephone: "+5493834946767",
  email: "hospedajevistamontana@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Balcozna",
    addressRegion: "Catamarca",
    addressCountry: "AR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -27.864023893909792,
    longitude: -65.72607652939269,
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=61556534558118",
    "https://www.instagram.com/vistamontanahospedaje/",
  ],
};

export default function RootLayout({ children }) {
  const GTM_ID = 'GTM-NRXTQFF3';
  const GA_MEASUREMENT_ID = 'G-SJD2YZVVEG';

  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Favicons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />

        {/* Material Symbols (iconografía sin emojis) */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />

        {/* Datos estructurados para Google (LodgingBusiness) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LODGING_SCHEMA) }}
        />

        {/* 
          Google Tag Manager - Carga DESPUÉS de que el contenido sea interactivo
          lazyOnload = Se carga cuando el navegador está idle (ahorra ~250KB inicial)
        */}
        <Script
          id="google-tag-manager"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />

        {/* Google Analytics 4 - También con carga diferida */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script
          id="google-analytics"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-warm-beige text-on-surface font-body antialiased">
        {/* Google Tag Manager (noscript) - BODY */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <Navbar />
        <main className="flex-1 pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}