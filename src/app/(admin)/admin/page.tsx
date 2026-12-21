import type { Metadata } from "next";
import AdminPanel from "../../../components/admin/AdminPanel";

export const metadata: Metadata = {
  title: "Panel de administración",
  description: "Panel de administración demo de OMNI.",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminPage() {
  return <AdminPanel />;
}
