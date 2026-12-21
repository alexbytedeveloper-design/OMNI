import type { Metadata } from "next";
import AdminLoginForm from "../../../../components/admin/AdminLoginForm";

export const metadata: Metadata = {
  title: "Acceso administrativo",
  description: "Acceso al panel de administración de OMNI.",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLoginPage() {
  return <AdminLoginForm />;
}
