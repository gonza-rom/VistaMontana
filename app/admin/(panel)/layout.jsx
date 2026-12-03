import Sidebar from "../_components/Sidebar";
import { requireAdmin } from "@/lib/admin/auth";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }) {
  const user = await requireAdmin();
  return (
    <div className="md:flex min-h-screen">
      <Sidebar email={user.email} />
      <main className="flex-1 min-w-0 px-4 py-6 md:px-10 md:py-10">{children}</main>
    </div>
  );
}
