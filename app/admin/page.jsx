"use client";

import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Badge, Stat } from "@/components/ui";
import { COUNTRIES, DUPLICATES, REPORT_REASONS } from "@/lib/data";
import { TODAY, dealFee, dealTotal, fmtDate, usd } from "@/lib/logic";
import { useSession, useStore } from "@/lib/store";

export default function AdminDashboard() {
  const { state } = useStore();
  const { admin } = useSession();
  const month = TODAY.slice(0, 7);
  const monthDeals = state.deals.filter((d) => (d.acceptedAt || "").startsWith(month) && d.status !== "cancelled");
  const gmv = monthDeals.reduce((s, d) => s + dealTotal(d), 0);
  const fee = monthDeals.reduce((s, d) => s + dealFee(d), 0);
  const awaiting = state.deals.filter((d) => d.status === "awaiting_payment");
  const escrow = state.deals.filter((d) => ["payment_confirmed", "shipped", "received", "reviewed", "disputed"].includes(d.status));
  const held = escrow.filter((d) => d.hold);
  const pendingSellers = state.sellers.filter((s) => s.status === "pending");
  const openReports = state.reports.filter((r) => r.status !== "done");
  const mgr = ["super", "admin"].includes(admin.role);

  return (
    <>
      <PageHead title="ダッシュボード" desc={`${TODAY.replace(/-/g, "/")}｜${admin.name}`} />
      <div className="grid-4">
        <Stat label="今月の取引額（承認ベース）" value={usd(gmv)} sub={`取引 ${monthDeals.length}件`} href="/admin/sales" />
        <Stat label="今月の手数料売上" value={usd(fee, { decimals: 2 })} sub={`手数料0%の販売者 ${state.sellers.filter((s) => s.feeRate === 0).length}社`} href="/admin/sales" />
        <Stat label="入金待ち" value={`${awaiting.length} 件`} sub={`合計 ${usd(awaiting.reduce((s, d) => s + dealTotal(d), 0))}`} href="/admin/payments" />
        <Stat label="預かり金（支払い前）" value={usd(escrow.reduce((s, d) => s + dealTotal(d), 0))} sub={`うち保留 ${usd(held.reduce((s, d) => s + dealTotal(d), 0))}`} href="/admin/deals" />
      </div>

      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="card card-tight">
          <div className="row-between" style={{ padding: "14px 16px" }}>
            <h2>販売者審査待ち</h2>
            {mgr ? (
              <Link href="/admin/sellers?tab=pending" className="small bold">
                すべて
              </Link>
            ) : null}
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th>申請日</th>
                <th>販売者</th>
                <th>国</th>
                <th>種別</th>
              </tr>
            </thead>
            <tbody>
              {pendingSellers.map((s) => (
                <tr key={s.id}>
                  <td className="small">{fmtDate(s.registeredAt)}</td>
                  <td>{mgr ? <Link href={`/admin/sellers?id=${s.id}`}>{s.name}</Link> : s.name}</td>
                  <td>{COUNTRIES[s.country].ja}</td>
                  <td>{s.type === "corp" ? "法人" : "個人事業主"}</td>
                </tr>
              ))}
              {pendingSellers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="empty">
                    審査待ちはありません
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="stack">
          <div className="card stack-sm">
            <div className="row-between">
              <h2>未対応の通報</h2>
              <Link href="/admin/reports" className="small bold">
                すべて
              </Link>
            </div>
            {openReports.map((r) => (
              <div key={r.id} className="stack-sm" style={{ borderTop: "1px solid #E2E8F0", paddingTop: 8 }}>
                <div className="row small">
                  <Badge tone="red">{REPORT_REASONS.find((x) => x.id === r.reason)?.ja}</Badge>
                  <span>
                    {r.targetType === "item" ? "商品" : r.targetType === "seller" ? "販売者" : r.targetType === "buyer" ? "購入者" : "メッセージ"} {r.targetId}
                  </span>
                </div>
                <div className="xs sub">
                  通報者：{r.reporter}・{r.text}
                </div>
              </div>
            ))}
          </div>
          <div className="card stack-sm">
            <h2>多重アカウントの検知</h2>
            <div className="xs sub">同じ電話番号・振込口座・端末を使う複数アカウント（自動停止はしません）</div>
            {DUPLICATES.map((d) => (
              <div key={d.value} className="notice notice-warn small">
                <strong>{d.kind}</strong> {d.value}：{d.accounts.join("／")}
              </div>
            ))}
          </div>
        </div>
      </div>

      {held.length ? (
        <div className="card stack-sm">
          <h2>支払い保留中の取引</h2>
          {held.map((d) => (
            <div key={d.id} className="row-between small">
              <Link href={`/admin/deals/${d.id}`}>
                {d.id}：{d.disputeReason || "保留"}
              </Link>
              <span className="sub">保留期限 {fmtDate(d.holdUntil)}</span>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
}
