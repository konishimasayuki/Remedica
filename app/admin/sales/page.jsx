"use client";

import { useMemo, useState } from "react";
import { Forbidden, PageHead } from "@/components/shell";
import { Stat, Tabs } from "@/components/ui";
import { COUNTRIES } from "@/lib/data";
import { dealFee, dealTotal, usd } from "@/lib/logic";
import { useSession, useStore } from "@/lib/store";

const DONE = ["payment_confirmed", "shipped", "received", "reviewed", "paid_out", "disputed"];

export default function Sales() {
  const { state } = useStore();
  const { admin } = useSession();
  const [by, setBy] = useState("month");
  const deals = state.deals.filter((d) => DONE.includes(d.status));
  const rows = useMemo(() => {
    const m = {};
    for (const d of deals) {
      const key =
        by === "month" ? (d.paymentConfirmedAt || "").slice(0, 7) : by === "seller" ? state.sellers.find((s) => s.id === d.sellerId)?.name : COUNTRIES[d.shipTo.country]?.ja;
      if (!m[key]) m[key] = { key, n: 0, gmv: 0, fee: 0 };
      m[key].n += 1;
      m[key].gmv += dealTotal(d);
      m[key].fee += dealFee(d);
    }
    return Object.values(m).sort((a, b) => b.gmv - a.gmv);
  }, [deals, by, state.sellers]);
  if (!["super", "accounting"].includes(admin.role)) return <Forbidden />;

  const total = rows.reduce((s, r) => ({ n: s.n + r.n, gmv: s.gmv + r.gmv, fee: s.fee + r.fee }), { n: 0, gmv: 0, fee: 0 });
  const csv = () => {
    const head = "区分,件数,取引額(USD),手数料(USD)\n";
    const body = rows.map((r) => `${r.key},${r.n},${(r.gmv / 100).toFixed(2)},${(r.fee / 100).toFixed(2)}`).join("\n");
    const blob = new Blob([`\uFEFF${head}${body}`], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `remedica-sales-${by}.csv`;
    a.click();
  };

  return (
    <>
      <PageHead title="売上・手数料" desc="入金確認済み以降の取引を集計（取引額＝商品代金＋送料、手数料＝商品代金×手数料率）。">
        <button type="button" className="btn btn-ghost" onClick={csv}>
          CSV出力
        </button>
      </PageHead>
      <div className="grid-3">
        <Stat label="取引件数" value={total.n} />
        <Stat label="取引額" value={usd(total.gmv)} />
        <Stat label="手数料売上" value={usd(total.fee, { decimals: 2 })} />
      </div>
      <Tabs
        value={by}
        onChange={setBy}
        tabs={[
          { id: "month", label: "期間別" },
          { id: "seller", label: "販売者別" },
          { id: "country", label: "国別（配送先）" },
        ]}
      />
      <div className="card card-tight table-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>{by === "month" ? "月" : by === "seller" ? "販売者" : "国"}</th>
              <th>件数</th>
              <th>取引額</th>
              <th>手数料</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key}>
                <td>{r.key}</td>
                <td className="num">{r.n}</td>
                <td className="num">{usd(r.gmv)}</td>
                <td className="num">{usd(r.fee, { decimals: 2 })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
