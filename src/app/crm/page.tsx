import type { Metadata } from "next";
import Link from "next/link";
import { fetchCustomers, isLoggedIn } from "@/lib/crm";
import { readAdminProducts } from "@/lib/catalog";
import { logout } from "./actions";
import LoginForm from "./LoginForm";
import CustomerTable from "./CustomerTable";
import ProductAdmin from "./ProductAdmin";

export const metadata: Metadata = { title: "CRM khách hàng", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ tab?: string }> };

export default async function CrmPage({ searchParams }: Props) {
  if (!(await isLoggedIn())) {
    return <section className="px-4 py-16"><LoginForm /></section>;
  }
  const tab = (await searchParams).tab === "san-pham" ? "san-pham" : "khach-hang";
  const tabs = [["khach-hang", "Khách hàng"], ["san-pham", "Sản phẩm"]] as const;
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold text-pg-blue sm:text-3xl">Quản trị PG Food</h1>
        <form action={logout}><button className="btn btn-red text-sm">Đăng xuất</button></form>
      </div>
      <nav className="mb-6 flex gap-2">
        {tabs.map(([k, n]) => (
          <Link key={k} href={`/crm?tab=${k}`} className={`rounded-full px-5 py-2 font-bold ${tab === k ? "bg-pg-blue text-white" : "bg-white text-pg-blue ring-1 ring-pg-blue/20 hover:bg-cream"}`}>{n}</Link>
        ))}
      </nav>
      {tab === "khach-hang" ? <Customers /> : <ProductAdmin items={await readAdminProducts().catch(() => [])} />}
    </section>
  );
}

async function Customers() {
  const { list, error } = await fetchCustomers();
  return (
    <>
      {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-pg-red">{error}</p>}
      <CustomerTable list={list} />
    </>
  );
}
