"use client";

import { useRouter } from "next/navigation";
import { COUNTRIES } from "@/lib/data";
import { dealTotal, fmtDate, usd } from "@/lib/logic";
import { itemText, useStore } from "@/lib/store";
import { Badge, StatusBadge } from "./ui";

export function DealTable({ deals, basePath, show = ["buyer", "seller"] }) {
  const { state } = useStore();
  const router = useRouter();
  return (
    <div className="card card-tight">
      <div className="table-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>取引</th>
              <th>商品</th>
              {show.includes("buyer") ? <th>購入者</th> : null}
              {show.includes("seller") ? <th>販売者</th> : null}
              <th>総額</th>
              <th>状態</th>
              <th>申請日</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((d) => {
              const it = state.items.find((i) => i.id === d.itemId);
              const b = state.buyers.find((x) => x.id === d.buyerId);
              const s = state.sellers.find((x) => x.id === d.sellerId);
              return (
                <tr key={d.id} className="clickable" onClick={() => router.push(`${basePath}/${d.id}`)}>
                  <td className="num bold">{d.id}</td>
                  <td className="small">
                    {itemText(it, "ja").name}
                    {d.qty > 1 ? ` ×${d.qty}` : ""}
                  </td>
                  {show.includes("buyer") ? (
                    <td className="small">
                      {b?.company || b?.name}（{COUNTRIES[b?.country]?.ja}）
                    </td>
                  ) : null}
                  {show.includes("seller") ? <td className="small">{s?.name}</td> : null}
                  <td className="num">{d.shipping != null ? usd(dealTotal(d)) : `${usd(d.subtotal)}＋送料`}</td>
                  <td>
                    <div className="row" style={{ gap: 4, flexWrap: "nowrap" }}>
                      <StatusBadge status={d.status} />
                      {d.hold ? <Badge tone="red">保留</Badge> : null}
                      {d.status === "awaiting_payment" && d.buyerPaidAt ? <Badge tone="blue">振込済み連絡</Badge> : null}
                    </div>
                  </td>
                  <td className="small">{fmtDate(d.requestedAt)}</td>
                </tr>
              );
            })}
            {deals.length === 0 ? (
              <tr>
                <td colSpan={7} className="empty">
                  取引はありません
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
