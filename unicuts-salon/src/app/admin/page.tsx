import type { Metadata } from "next";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Dashboard (Demo) | Unicuts Salon",
  description:
    "Frontend prototype of the Unicuts Salon management dashboard. Uses clearly labeled demonstration data only.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
