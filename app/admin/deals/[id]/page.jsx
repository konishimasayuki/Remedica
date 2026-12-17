"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { DealDates, DealSteps, MessageThread, QuoteTable } from "@/components/deal";
import { Badge, Icon, StatusBadge } from "@/components/ui";
import { COUNTRIES } from "@/lib/data";
import { dealTotal, fmtDate, usd } from "@/lib/logic";
import { itemText, useSession, useStore } from "@/lib/store";

export default function AdminDeal() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const { admin } = useSession();
  const deal = state.deals.find((d) => d.id === id);
  if (!deal) return <div className="card empty">取引が見つかりません</div>;
  const item = state.items.find((i) => i.id === deal.itemId);
  const buyer = state.buyers.find((b) => b.id === deal.buyerId);
  const seller = state.sellers.find((s) => s.id === deal.sellerId);
  const canOperate = ["super", "admin", "accounting"].includes(admin.role);
  const op = (o, label) => dispatch({ type: "dealAdmin", id: deal.id, op: o, label });
  const done = ["paid_out", "cancelled"].includes(deal.status);

  return (
    <div className="stack-lg">
      <div className="page-head">
        <div>
          <Link href="/admin/deals" className="small">
            ← 取引一覧
          </Link>
          <h1>取引 {deal.id}</h1>
        </div>
        <div className="row">
          <StatusBadge status={deal.status} />
          {deal.hold ? <Badge tone="red">支払い保留</Badge> : null}
        </div>
      </div>
      <div className="card">
        <DealSteps deal={deal} />
      </div>
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="stack">
          <div className="card stack">
            <h2>取引の内容</h2>
            <dl className="kv small">
              <dt>商品</dt>
              <dd>
                <Link href={`/items/${item.id}`} target="_blank">
                  {itemText(item, "ja").name}
                </Link>
                （{item.id}）×{deal.qty}
              </dd>
              <dt>販売者</dt>
              <dd>
                {seller.name}（手数料 {deal.feeRate}%）
              </dd>
              <dt>購入者</dt>
              <dd>
                {buyer.company || buyer.name}（{COUNTRIES[buyer.country].ja}）
              </dd>
              <dt>配送先</dt>
              <dd>
                {COUNTRIES[deal.shipTo.country]?.ja}　{deal.shipTo.address}
              </dd>
              <dt>請求書番号</dt>
              <dd>{deal.invoiceNo || "—"}</dd>
              {deal.tracking ? (
                <>
                  <dt>発送</dt>
                  <dd>
                    {deal.carrier}・{deal.tracking}
                  </dd>
                </>
              ) : null}
            </dl>
            <QuoteTable deal={deal} showFee />
            {deal.invoiceNo ? (
              <Link href={`/invoice/${deal.id}`} target="_blank" className="btn btn-ghost btn-sm">
                <Icon name="file" size={14} /> 請求書を見る
              </Link>
            ) : null}
          </div>

          {deal.status === "disputed" ? (
            <div className="notice notice-red">
              <strong>トラブル申告</strong>（{fmtDate(deal.disputedAt)}）：{deal.disputeReason}
              <br />
              合意しない場合、申告から60日保留したあと販売者へ支払います。保留期限：{fmtDate(deal.holdUntil)}
            </div>
          ) : null}

          {canOperate && !done ? (
            <div className="card stack">
              <h2>A&amp;Gの操作</h2>
              <div className="xs sub">返品・返金は当事者の話し合いに任せます。双方が返金に合意したらA&amp;Gが購入者へ返金します。</div>
              <div className="row">
                {deal.hold ? (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => op("release", "支払い保留を解除しました")}>
                    保留を解除
                  </button>
                ) : (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => op("hold", "支払いを保留にしました")}>
                    支払いを保留
                  </button>
                )}
                {deal.holdUntil ? (
                  <>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => op("extend", "保留を30日延長しました")}>
                      保留を30日延長
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => op("shorten", "保留期限を今日にしました")}>
                      保留を短縮
                    </button>
                  </>
                ) : null}
                {["payment_confirmed", "shipped", "received", "disputed"].includes(deal.status) ? (
                  <>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => op("refund", `購入者へ返金（${usd(dealTotal(deal))}）として記録しました`)}>
                      購入者へ返金
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => op("pay", "支払い対象にしました（次回の月次支払いに含めます）")}>
                      販売者へ支払う
                    </button>
                  </>
                ) : null}
                {["requested", "quoted", "awaiting_payment"].includes(deal.status) ? (
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => op("cancel", "取引をキャンセルしました")}>
                    キャンセル
                  </button>
                ) : null}
              </div>
            </div>
          ) : null}
          <div className="card stack-sm">
            <h3>日時</h3>
            <DealDates deal={deal} />
          </div>
        </div>
        <div className="card stack">
          <h2>取引メッセージ（閲覧）</h2>
          <MessageThread dealId={deal.id} viewer="admin" lang="ja" readOnly />
        </div>
      </div>
    </div>
  );
}
