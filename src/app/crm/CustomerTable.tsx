"use client";
import { useMemo, useState } from "react";
import type { Customer } from "@/lib/crm";

/** Cột thông tin khách (gộp ô, căn giữa khi khách chọn nhiều sản phẩm) */
const info: [keyof Customer, string, string][] = [
  ["time", "Thời gian", "w-24"], ["kind", "Loại", "w-20"], ["name", "Họ và tên", "w-36"], ["phone", "SĐT / Zalo", "w-32"],
  ["province", "Tỉnh / TP", "w-28"], ["address", "Địa chỉ nhận hàng", "w-48"],
];
const tail: [keyof Customer, string, string][] = [["note", "Ghi chú", "w-44"], ["code", "Mã đơn", "w-32"]];
const cell = "border border-slate-200 px-3 py-2";

function toCsv(rows: Customer[]) {
  const q = (s: string) => `"${String(s ?? "").replace(/"/g, '""')}"`;
  const head = [...info.map((c) => c[1]), "Sản phẩm", "Số lượng", ...tail.map((c) => c[1])];
  const lines = rows.flatMap((r) => r.items.map((it) => [...info.map((c) => r[c[0]] as string), it.name, it.qty, ...tail.map((c) => r[c[0]] as string)].map(q).join(",")));
  return "\uFEFF" + [head.map(q).join(","), ...lines].join("\r\n");
}

export default function CustomerTable({ list }: { list: Customer[] }) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("");
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return list.filter((r) => (!kind || r.kind === kind) && (!s || [r.name, r.phone, r.province, r.address, r.code, r.detail].join(" ").toLowerCase().includes(s)));
  }, [list, q, kind]);

  const download = () => {
    const url = URL.createObjectURL(new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `khach-hang-pg-food-${new Date().toISOString().slice(0, 10)}.csv` });
    a.click();
    URL.revokeObjectURL(url);
  };

  const infoCell = (r: Customer, k: keyof Customer, span: number) => (
    <td key={k} rowSpan={span} className={`${cell} align-middle ${k === "name" ? "font-semibold" : ""}`}>
      {k === "phone" ? <a href={`tel:${r.phone}`} className="font-semibold text-pg-blue underline">{r.phone}</a> : (r[k] as string)}
    </td>
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="w-full max-w-xs"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm tên, SĐT, tỉnh, sản phẩm…" className="field" /></div>
        <div className="w-40"><select value={kind} onChange={(e) => setKind(e.target.value)} className="field">
          <option value="">Tất cả</option><option>Mua hàng</option><option>Đại lý</option>
        </select></div>
        <span className="text-sm text-slate-500">{rows.length} khách hàng</span>
        <button onClick={download} className="btn btn-gold ml-auto text-sm">Tải file Excel (CSV)</button>
      </div>
      <div className="overflow-x-auto rounded-xl bg-white shadow ring-1 ring-pg-blue/10">
        <table className="w-full min-w-[1350px] border-collapse text-left text-sm">
          <thead className="bg-pg-blue text-white">
            <tr>
              <th className={`${cell} w-10 border-pg-blue/40 text-center font-semibold`}>#</th>
              {[...info, ["", "Sản phẩm", "min-w-[300px]"] as const, ["", "Số lượng", "w-28"] as const, ...tail].map((c) => (
                <th key={c[1]} className={`${cell} border-white/20 font-semibold ${c[2]}`}>{c[1]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, n) => {
              const span = Math.max(1, r.items.length);
              const bg = n % 2 ? "bg-slate-50" : "bg-white";
              return r.items.map((it, i) => (
                <tr key={`${r.code}-${i}`} className={`${bg} hover:bg-amber-50/60`}>
                  {i === 0 && <td rowSpan={span} className={`${cell} text-center align-middle text-slate-500`}>{n + 1}</td>}
                  {i === 0 && info.map((c) => infoCell(r, c[0], span))}
                  <td className={cell}>{it.name}</td>
                  <td className={`${cell} whitespace-nowrap text-center font-semibold`}>{it.qty}</td>
                  {i === 0 && tail.map((c) => infoCell(r, c[0], span))}
                </tr>
              ));
            })}
            {!rows.length && <tr><td colSpan={info.length + tail.length + 3} className={`${cell} py-8 text-center text-slate-500`}>Chưa có dữ liệu.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
