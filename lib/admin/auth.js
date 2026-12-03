import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createServerClient } from "@supabase/ssr";

// Emails autorizados a entrar al panel, separados por coma (variable ADMIN_EMAILS).
// Si no está configurada no entra nadie.
export function esAdmin(email) {
  const lista = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return !!email && lista.includes(email.toLowerCase());
}

// Cliente de Supabase Auth que lee/escribe la sesión en cookies
export function supabaseAuth() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (lista) => {
          try {
            lista.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // En Server Components no se pueden escribir cookies; el middleware refresca la sesión
          }
        },
      },
    }
  );
}

export async function getAdmin() {
  const { data } = await supabaseAuth().auth.getUser();
  return data.user && esAdmin(data.user.email) ? data.user : null;
}

// Usar al principio de cada página y server action del panel
export async function requireAdmin() {
  const user = await getAdmin();
  if (!user) redirect("/admin/login");
  return user;
}
