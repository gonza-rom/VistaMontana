import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

// Protege /admin: refresca la sesión de Supabase y manda al login si no hay usuario autorizado
export async function middleware(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (lista) => {
          lista.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          lista.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    }
  );

  const { data } = await supabase.auth.getUser();
  const emails = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const autorizado = !!data.user?.email && emails.includes(data.user.email.toLowerCase());
  const enLogin = request.nextUrl.pathname === "/admin/login";

  if (!autorizado && !enLogin) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  if (autorizado && enLogin) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }
  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
