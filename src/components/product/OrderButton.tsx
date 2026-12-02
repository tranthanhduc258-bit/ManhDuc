"use client";

import Link from "next/link";
import { useState } from "react";
import { QtyInput } from "@/components/ui/QtyInput";
import { t } from "@/i18n";

/** Trang chi tiết: chọn số lượng → sang trang Liên hệ mua hàng, sản phẩm được chọn sẵn */
export function OrderButton({ slug, packs }: { slug: string; packs?: { label: string }[] }) {
  const [qty, setQty] = useState(1);
  const [pack, setPack] = useState(0);
  return (
    <div className="space-y-4">
      {packs && (
        <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Quy cách">
          <span className="mr-2 font-semibold text-pg-blue">Quy cách</span>
          {packs.map((pk, k) => (
            <button key={pk.label} type="button" role="radio" aria-checked={pack === k} onClick={() => setPack(k)}
              className={`min-h-11 rounded-full px-4 font-bold transition ${pack === k ? "bg-pg-red text-white shadow" : "bg-cream text-pg-blue hover:bg-pg-blue/10"}`}>
              {pk.label}
            </button>
          ))}
        </div>
      )}
      <div className="flex items-center gap-4">
        <span className="font-semibold text-pg-blue">{t.common.quantity}</span>
        <QtyInput value={qty} onChange={setQty} />
      </div>
      <Link href={`/mua-hang?sp=${slug}&sl=${qty}${packs ? `&qc=${pack}` : ""}`} className="btn btn-red btn-shine w-full text-lg sm:w-auto sm:px-10">
        {t.common.orderNow}
      </Link>
    </div>
  );
}
