"use client";

import { Forbidden, PageHead } from "@/components/shell";
import { Badge, Stat } from "@/components/ui";
import { TODAY, dealFee, dealTotal, fmtDate, usd } from "@/lib/logic";
import { itemText, useSession, useStore } from "@/lib/store";

export default function Payouts() {
  const { state } = useStore();
  const { seller, staff } = useSession();
  if (staff.role === "staff") return <Forbidden />;
  const month = TODAY.slice(0, 7);
  const pending = state.deals.filter((d) => d.sellerId === seller.id && d.status === "reviewed");
  const inProgress = state.deals.filter((d) => d.sellerId === seller.id && ["payment_confirmed", "shipped", "received", "disputed"].includes(d.status));
  const payouts = state.payouts.filter((p) => p.sellerId === seller.id && p.status !== "none");
  const sum = (l) => l.reduce((s, d) => s + dealTotal(d) - dealFee(d), 0);
  return (
    <>
      <PageHead title="売上・支払い" desc="月末締め・翌月15日払い。月内に評価（または自動確定）された取引をまとめて振り込みます。" />
      <div className="grid-3">
        <Stat label={`${month} 支払い対象（評価済み）`} value={usd(sum(pending), { decimals: 2 })} sub={`${pending.length}件・振込手数料 ${usd(state.settings.payoutTransferFee)} は別途差引`} />
        <Stat label="進行中（入金確認済み〜受取）" value={usd(sum(inProgress), { decimals: 2 })} sub={`${inProgress.length}件`} />
        <Stat label="手数料率" value={`${seller.feeRate}%`} sub={seller.feeNote || "標準"} />
      </div>
      <div className="card card-tight">
        <div style={{ padding: "14px 16px" }}>
          <h2>支払い対象の取引</h2>
        </div>
        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>取引</th>
                <th>商品</th>
                <th>商品代金</th>
                <th>送料</th>
                <th>手数料</th>
                <th>受取額</th>
                <th>評価日</th>
              </tr>
            </thead>
            <tbody>
              {pending.map((d) => (
                <tr key={d.id}>
                  <td className="num">{d.id}</td>
                  <td className="small">{itemText(state.items.find((i) => i.id === d.itemId), "ja").name}</td>
                  <td className="num">{usd(d.subtotal)}</td>
                  <td className="num">{usd(d.shipping)}</td>
                  <td className="num">−{usd(dealFee(d), { decimals: 2 })}</td>
                  <td className="num bold">{usd(dealTotal(d) - dealFee(d), { decimals: 2 })}</td>
                  <td className="small">{fmtDate(d.reviewedAt)}</td>
                </tr>
              ))}
              {pending.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty">
                    対象の取引はありません
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card card-tight">
        <div style={{ padding: "14px 16px" }}>
          <h2>支払明細</h2>
        </div>
        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>対象月</th>
                <th>件数</th>
                <th>売上（代金＋送料）</th>
                <th>手数料</th>
                <th>振込手数料</th>
                <th>振込額</th>
                <th>状態</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((p) => (
                <tr key={p.id}>
                  <td>{p.month}</td>
                  <td>{p.dealIds.length}</td>
                  <td className="num">{usd(p.gross)}</td>
                  <td className="num">−{usd(p.fee)}</td>
                  <td className="num">−{usd(p.transferFee)}</td>
                  <td className="num bold">{usd(p.gross - p.fee - p.transferFee)}</td>
                  <td>{p.status === "paid" ? <Badge tone="green">{fmtDate(p.paidAt)} 支払済</Badge> : p.status === "held" ? <Badge tone="red">保留</Badge> : <Badge tone="amber">支払い予定</Badge>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
