import { supabase } from "@/lib/supabase";
import { SITE_URL } from "@/lib/site";

export default async function sitemap() {
  const staticRoutes = ["", "/alquileres", "/galeria", "/turismo", "/contacto"].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
  }));

  let dynamicRoutes = [];
  try {
    const db = supabase();
    const { data: alojamientos } = await db.from("alojamientos").select("id").eq("activo", true);
    dynamicRoutes = (alojamientos || []).map((a) => ({
      url: `${SITE_URL}/alquileres/${a.id}`,
      lastModified: new Date(),
    }));
  } catch {
    // si Supabase falla, devolvemos igual las rutas estáticas
  }

  return [...staticRoutes, ...dynamicRoutes];
}
