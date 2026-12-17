"use client";

import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Stat, StatusBadge } from "@/components/ui";
import { COUNTRIES } from "@/lib/data";
import { TODAY, daysBetween, dealSellerNet, fmtDate, usd } from "@/lib/logic";
import { itemText, useSession, useStore } from "@/lib/store";

export default function SellerDashboard() {
  const { state } = useStore();
  const { seller, staff } = useSession();
  const mine = state.deals.filter((d) => d.sellerId === seller.id);
  const waitQuote = mine.filter((d) => d.status === "requested");
  const waitShip = mine.filter((d) => d.status === "payment_confirmed");
  const inq = state.inquiries.filter((q) => q.sellerId === seller.id && !q.replied);
  const month = TODAY.slice(0, 7);
  const thisMonth = mine.filter((d) => ["reviewed"].includes(d.status) && !d.hold && (d.reviewedAt || "").startsWith(month));
  const nextPay = thisMonth.reduce((s, d) => s + dealSellerNet(d), 0);
  const action = mine.filter((d) => ["requested", "payment_confirmed", "received"].includes(d.status) || (d.status === "awaiting_payment" && d.buyerPaidAt));

  return (
    <>
      <PageHead title="ダッシュボード" desc={`${seller.name}｜${staff.name}`}>
        <Link href="/seller/items/new" className="btn btn-primary">
          ＋ 商品を登録
        </Link>
      </PageHead>
      <div className="grid-4">
        <Stat label="見積回答待ち" value={`${waitQuote.length} 件`} sub={waitQuote.some((d) => daysBetween(TODAY, d.respondBy) <= 1) ? "明日が期限の申請があります" : "期限内"} href="/seller/deals?tab=requested" />
        <Stat label="発送待ち" value={`${waitShip.length} 件`} sub="入金確認済み" href="/seller/deals?tab=payment_confirmed" />
        <Stat label="未返信の問い合わせ" value={`${inq.length} 件`} sub={`応答率 ${seller.responseRate}%・平均${seller.avgReplyH}時間`} href="/seller/inquiries" />
        {staff.role !== "staff" ? <Stat label="次回の支払い（翌月15日）" value={usd(nextPay)} sub={`今月評価済み ${thisMonth.length}件・手数料差引後`} href="/seller/payouts" /> : <Stat label="出品中の商品" value={`${state.items.filter((i) => i.sellerId === seller.id && i.status === "listed").length} 件`} />}
      </div>

      <div className="card card-tight">
        <div className="row-between" style={{ padding: "14px 16px" }}>
          <h2>対応が必要な取引</h2>
          <Link href="/seller/deals" className="small bold">
            すべての取引
          </Link>
        </div>
        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>取引</th>
                <th>商品</th>
                <th>購入者</th>
                <th>状態</th>
                <th>期限・予定</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {action.map((d) => {
                const it = state.items.find((i) => i.id === d.itemId);
                const b = state.buyers.find((x) => x.id === d.buyerId);
                return (
                  <tr key={d.id}>
                    <td className="num">{d.id}</td>
                    <td>
                      {itemText(it, "ja").name}
                      {d.qty > 1 ? ` ×${d.qty}` : ""}
                    </td>
                    <td>
                      {b.company || b.name}（{COUNTRIES[b.country].ja}）
                    </td>
                    <td>
                      <StatusBadge status={d.status} />
                    </td>
                    <td className="small">
                      {d.status === "requested" ? `回答期限 ${fmtDate(d.respondBy)}` : d.status === "payment_confirmed" ? `入金確認から${d.leadDays}日以内に発送` : d.status === "awaiting_payment" ? "購入者が振込済みと連絡" : "購入者の評価待ち"}
                    </td>
                    <td>
                      <Link href={`/seller/deals/${d.id}`} className="btn btn-sm btn-primary">
                        {d.status === "requested" ? "見積を回答" : d.status === "payment_confirmed" ? "発送を登録" : "開く"}
                      </Link>
                    </td>
                  </tr>
                );
              })}
              {action.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty">
                    対応が必要な取引はありません
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card stack-sm">
        <h3>A&amp;Gからのお知らせ</h3>
        {state.announcements
          .filter((n) => n.target !== "buyer")
          .map((n) => (
            <div key={n.id} className="row-between small">
              <span>{n.title}</span>
              <span className="sub">{fmtDate(n.at)}</span>
            </div>
          ))}
      </div>
    </>
  );
}
