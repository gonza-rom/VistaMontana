import fs from "fs";

// Lista de fotos de public/ para elegir en el panel (se calcula al compilar)
const imagenesPublicas = fs
  .readdirSync(new URL("./public", import.meta.url))
  .filter((f) => /\.(avif|webp|jpe?g|png)$/i.test(f) && !/^(logo|icon)/i.test(f))
  .sort();

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { IMAGENES_PUBLICAS: imagenesPublicas.join(",") },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wevedxzldtanroyshimn.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
    formats: ['image/webp', 'image/avif'], // AVIF es más eficiente que WebP
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // Habilitar compresión
  compress: true,
};

export default nextConfig;