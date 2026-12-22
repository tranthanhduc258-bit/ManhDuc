"use client";
import { useMemo, useState } from "react";
import type { Customer } from "@/lib/crm";

const cols: [keyof Customer, string][] = [
  ["time", "Thời gian"], ["kind", "Loại"], ["name", "Họ và tên"], ["phone", "SĐT / Zalo"],
  ["province", "Tỉnh / TP"], ["address", "Địa chỉ nhận hàng"], ["detail", "Sản phẩm / Hình thức"], ["note", "Ghi chú"], ["code", "Mã"],
];

function toCsv(rows: Customer[]) {
  const q = (s: string) => `"${String(s ?? "").replace(/"/g, '""')}"`;
  return "\uFEFF" + [cols.map((c) => q(c[1])).join(","), ...rows.map((r) => cols.map((c) => q(r[c[0]])).join(","))].join("\r\n");
}

export default function CustomerTable({ list }: { list: Customer[] }) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("");
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return list.filter((r) => (!kind || r.kind === kind) && (!s || [r.name, r.phone, r.province, r.address, r.code].join(" ").toLowerCase().includes(s)));
  }, [list, q, kind]);

  const download = () => {
    const url = URL.createObjectURL(new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `khach-hang-pg-food-${new Date().toISOString().slice(0, 10)}.csv` });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="w-full max-w-xs"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm tên, SĐT, tỉnh, địa chỉ…" className="field" /></div>
        <div className="w-40"><select value={kind} onChange={(e) => setKind(e.target.value)} className="field">
          <option value="">Tất cả</option><option>Mua hàng</option><option>Đại lý</option>
        </select></div>
        <span className="text-sm text-slate-500">{rows.length} khách hàng</span>
        <button onClick={download} className="btn btn-gold ml-auto text-sm">Tải file Excel (CSV)</button>
      </div>
      <div className="overflow-x-auto rounded-2xl bg-white shadow ring-1 ring-pg-blue/10">
        <table className="min-w-[1000px] w-full text-left text-sm">
          <thead className="bg-pg-blue text-white">
            <tr>{cols.map((c) => <th key={c[0]} className="px-3 py-2 font-semibold">{c[1]}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.kind + r.code + r.time} className="border-t border-slate-100 align-top odd:bg-slate-50/60">
                {cols.map((c) => (
                  <td key={c[0]} className="whitespace-pre-line px-3 py-2">
                    {c[0] === "phone" ? <a href={`tel:${r.phone}`} className="font-semibold text-pg-blue underline">{r.phone}</a> : r[c[0]]}
                  </td>
                ))}
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={cols.length} className="px-3 py-8 text-center text-slate-500">Chưa có dữ liệu.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
