import type { Metadata } from "next";
import { fetchCustomers, isLoggedIn } from "@/lib/crm";
import { logout } from "./actions";
import LoginForm from "./LoginForm";
import CustomerTable from "./CustomerTable";

export const metadata: Metadata = { title: "CRM khách hàng", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function CrmPage() {
  if (!(await isLoggedIn())) {
    return <section className="px-4 py-16"><LoginForm /></section>;
  }
  const { list, error } = await fetchCustomers();
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold text-pg-navy sm:text-3xl">CRM – Khách hàng đăng ký</h1>
        <form action={logout}><button className="btn btn-red text-sm">Đăng xuất</button></form>
      </div>
      {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-pg-red">{error}</p>}
      <CustomerTable list={list} />
    </section>
  );
}
