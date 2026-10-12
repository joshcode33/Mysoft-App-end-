import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};

// Avec Convex Auth, la session vit dans le navigateur : la protection de l'accès
// est faite par AdminShell (redirection vers /sign-in) ET, surtout, par chaque
// fonction Convex (requirePermission). Cacher l'interface ne suffit jamais.
export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-base-200 px-4 py-12 sm:px-6">
      <AdminShell>{children}</AdminShell>
    </div>
  );
}
