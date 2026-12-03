"use client";

import Image from "next/image";
import { useFormState } from "react-dom";
import { login } from "../actions";
import { BotonGuardar, Mensaje } from "../_components/form-bits";
import { Campo, inputCls } from "../_components/ui";

export default function Login() {
  const [estado, accion] = useFormState(login, null);
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-deep-forest">
      <form action={accion} className="w-full max-w-sm bg-pure-white rounded-2xl shadow-xl p-8 space-y-5">
        <div className="flex flex-col items-center gap-3 mb-2">
          <Image src="/logo-vistamontana.png" alt="Vista Montaña" width={72} height={72} className="rounded-full" />
          <h1 className="font-display text-[24px] text-deep-forest">Panel de administración</h1>
        </div>
        <Campo label="Email">
          <input name="email" type="email" required autoComplete="email" className={inputCls} />
        </Campo>
        <Campo label="Contraseña">
          <input name="password" type="password" required autoComplete="current-password" className={inputCls} />
        </Campo>
        <Mensaje estado={estado} />
        <BotonGuardar className="w-full">Entrar</BotonGuardar>
      </form>
    </div>
  );
}
