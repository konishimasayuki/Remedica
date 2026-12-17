"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { DealDates, DealSteps, MessageThread, QuoteTable } from "@/components/deal";
import { Badge, Icon, ItemThumb, ReportButton, StatusBadge } from "@/components/ui";
import { COUNTRIES, DUTY_PAYERS, INCOTERMS, REPORT_REASONS, TRANSPORTS } from "@/lib/data";
import { TODAY, daysBetween, fmtDate, usd } from "@/lib/logic";
import { itemText, useSession, useStore } from "@/lib/store";

const INCO_NOTE = {
  EXW: "販売者の倉庫で引き渡し。運賃・保険・関税はすべて購入者負担",
  FOB: "出荷港で船（機）に積むまでを販売者負担。以降は購入者負担",
  CIF: "仕向港までの運賃・保険を販売者負担。関税・輸入手続きは購入者負担",
  DAP: "指定地まで販売者が運ぶ。関税・輸入手続きは購入者負担",
  DDP: "関税・輸入手続きを含めて販売者が負担し、指定地まで届ける",
};

export default function SellerDeal() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const { seller } = useSession();
  const deal = state.deals.find((d) => d.id === id);
  const [q, setQ] = useState({ shipping: "", incoterm: "CIF", transport: deal?.wishTransport || "air", dutyPayer: "buyer", leadDays: 7, message: "" });
  const [ship, setShip] = useState({ carrier: "", tracking: "" });
  const [score, setScore] = useState("good");
  const [revText, setRevText] = useState("");
  const [exp, setExp] = useState({ weight: "", dims: "", pkgs: 1, hs: "9018.12", origin: "JP" });

  if (!deal || deal.sellerId !== seller.id) return <div className="card empty">取引が見つかりません</div>;
  const item = state.items.find((i) => i.id === deal.itemId);
  const buyer = state.buyers.find((b) => b.id === deal.buyerId);
  const preview = { ...deal, shipping: q.shipping === "" ? null : Math.round(Number(q.shipping) * 100), incoterm: q.incoterm, transport: q.transport, dutyPayer: q.dutyPayer, leadDays: q.leadDays };
  const sellerReviewed = state.reviews.some((r) => r.dealId === deal.id && r.from === "seller");
  const left = deal.respondBy ? daysBetween(TODAY, deal.respondBy) : null;
  const set = (k) => (e) => setQ({ ...q, [k]: e.target.value });

  return (
    <div className="stack-lg">
      <div className="page-head">
        <div>
          <Link href="/seller/deals" className="small">
            ← 取引一覧
          </Link>
          <h1>取引 {deal.id}</h1>
        </div>
        <div className="row">
          <StatusBadge status={deal.status} />
          {deal.hold ? <Badge tone="red">支払い保留中</Badge> : null}
        </div>
      </div>

      <div className="card stack-sm">
        <DealSteps deal={deal} />
      </div>

      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="stack">
          <div className="card stack">
            <h2>購入申請の内容</h2>
            <div className="row" style={{ flexWrap: "nowrap" }}>
              <div style={{ width: 64, flex: "0 0 64px", borderRadius: 10, overflow: "hidden" }}>
                <ItemThumb item={item} />
              </div>
              <div>
                <div className="bold">{itemText(item, "ja").name}</div>
                <div className="small sub">
                  出品価格 {usd(item.price)} × 数量 {deal.qty}
                </div>
              </div>
            </div>
            <dl className="kv">
              <dt>購入者</dt>
              <dd>
                {buyer.company || buyer.name}
                <div className="xs sub">
                  良い評価 {buyer.ratings.good}・普通 {buyer.ratings.normal}・悪い {buyer.ratings.bad}
                </div>
              </dd>
              <dt>配送先</dt>
              <dd>
                {COUNTRIES[deal.shipTo.country]?.ja}　{deal.shipTo.address}
              </dd>
              <dt>希望の輸送</dt>
              <dd>{TRANSPORTS.find((t) => t.id === (deal.wishTransport || deal.transport))?.ja || "—"}</dd>
              <dt>申請日</dt>
              <dd>{fmtDate(deal.requestedAt)}</dd>
            </dl>
          </div>

          {deal.status === "requested" ? (
            <div className="card stack">
              <div className="row-between">
                <h2>見積回答</h2>
                <Badge tone={left <= 1 ? "red" : "amber"}>
                  回答期限 {fmtDate(deal.respondBy)}（あと{left}日）
                </Badge>
              </div>
              <div className="xs sub">期限までに反応がないと自動でキャンセルされます。送料の見積もりに時間がかかるときは延長できます。</div>
              <div className="form-grid">
                <label className="field">
                  商品代金（USD）
                  <input type="text" value={usd(deal.subtotal)} readOnly />
                </label>
                <label className="field">
                  <span>
                    送料（USD）<span className="req">*</span>
                  </span>
                  <input type="number" value={q.shipping} onChange={set("shipping")} min="0" />
                </label>
                <div className="field full">
                  <span style={{ fontSize: 13, fontWeight: 600 }}>
                    貿易条件<span className="req">*</span>
                  </span>
                  <div className="chips">
                    {INCOTERMS.map((x) => (
                      <button key={x} type="button" className={q.incoterm === x ? "chip on" : "chip"} onClick={() => setQ({ ...q, incoterm: x })}>
                        {x}
                      </button>
                    ))}
                  </div>
                  <span className="hint">
                    {q.incoterm}：{INCO_NOTE[q.incoterm]}
                  </span>
                </div>
                <label className="field">
                  輸送方法*
                  <select value={q.transport} onChange={set("transport")}>
                    {TRANSPORTS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.ja}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  関税・輸入手続きの負担*
                  <select value={q.dutyPayer} onChange={set("dutyPayer")}>
                    {DUTY_PAYERS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.ja}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  入金確認から発送までの日数*
                  <input type="number" value={q.leadDays} onChange={set("leadDays")} min="1" />
                </label>
                <label className="field full">
                  購入者へのメッセージ
                  <textarea rows={2} value={q.message} onChange={set("message")} />
                </label>
              </div>
              <div className="card" style={{ background: "#F8FAFC" }}>
                <QuoteTable deal={preview} showFee />
              </div>
              <div className="xs sub">見積もりの有効期限は回答から7日です。</div>
              <div className="row">
                <button type="button" className="btn btn-ghost" onClick={() => dispatch({ type: "extendRespond", id: deal.id })}>
                  回答期限を7日延長
                </button>
                <button type="button" className="btn btn-danger" onClick={() => dispatch({ type: "cancelDeal", id: deal.id, reason: "販売者が申請を断った" })}>
                  申請を断る
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  disabled={q.shipping === ""}
                  onClick={() =>
                    dispatch({ type: "sendQuote", id: deal.id, shipping: Math.round(Number(q.shipping) * 100), incoterm: q.incoterm, transport: q.transport, dutyPayer: q.dutyPayer, leadDays: Number(q.leadDays), message: q.message.trim() })
                  }
                >
                  見積もりを送る
                </button>
              </div>
            </div>
          ) : (
            <div className="card stack">
              <h2>見積もり</h2>
              <QuoteTable deal={deal} showFee />
              {deal.status === "quoted" ? <div className="small sub">購入者の承認待ち（有効期限 {fmtDate(deal.quoteExpires)}）</div> : null}
              {deal.status === "awaiting_payment" ? (
                <div className="small sub">
                  入金待ち（請求書 {deal.invoiceNo}・期限 {fmtDate(deal.payDeadline)}）{deal.buyerPaidAt ? "／購入者から振込済みの連絡あり" : ""}
                </div>
              ) : null}
            </div>
          )}

          {deal.status === "payment_confirmed" ? (
            <div className="card stack">
              <h2>発送の登録</h2>
              <div className="notice notice-green">入金が確認されました。{deal.leadDays}日以内に発送してください。</div>
              <div className="form-grid">
                <label className="field">
                  運送会社
                  <input type="text" value={ship.carrier} onChange={(e) => setShip({ ...ship, carrier: e.target.value })} placeholder="DHL Express など" />
                </label>
                <label className="field">
                  追跡番号
                  <input type="text" value={ship.tracking} onChange={(e) => setShip({ ...ship, tracking: e.target.value })} />
                </label>
              </div>
              <button type="button" className="btn btn-primary" disabled={!ship.carrier || !ship.tracking} onClick={() => dispatch({ type: "ship", id: deal.id, ...ship })}>
                発送を登録して購入者に通知
              </button>
            </div>
          ) : null}

          {["payment_confirmed", "shipped", "received", "reviewed", "paid_out"].includes(deal.status) ? (
            <div className="card stack">
              <h2>輸出書類（英語PDF）</h2>
              <div className="xs sub">取引情報からコマーシャルインボイスとパッキングリストを作ります。重量などを入力して仕上げてください。</div>
              <div className="form-grid">
                <label className="field">
                  総重量（kg）
                  <input type="number" value={exp.weight} onChange={(e) => setExp({ ...exp, weight: e.target.value })} />
                </label>
                <label className="field">
                  寸法（cm）
                  <input type="text" value={exp.dims} onChange={(e) => setExp({ ...exp, dims: e.target.value })} placeholder="120×80×100" />
                </label>
                <label className="field">
                  梱包数
                  <input type="number" value={exp.pkgs} onChange={(e) => setExp({ ...exp, pkgs: e.target.value })} />
                </label>
                <label className="field">
                  HSコード
                  <input type="text" value={exp.hs} onChange={(e) => setExp({ ...exp, hs: e.target.value })} />
                </label>
              </div>
              <div className="row">
                <Link className="btn btn-ghost btn-sm" target="_blank" href={`/invoice/${deal.id}?doc=ci&w=${exp.weight}&d=${encodeURIComponent(exp.dims)}&p=${exp.pkgs}&hs=${exp.hs}`}>
                  <Icon name="file" size={14} /> コマーシャルインボイス
                </Link>
                <Link className="btn btn-ghost btn-sm" target="_blank" href={`/invoice/${deal.id}?doc=pl&w=${exp.weight}&d=${encodeURIComponent(exp.dims)}&p=${exp.pkgs}&hs=${exp.hs}`}>
                  <Icon name="file" size={14} /> パッキングリスト
                </Link>
              </div>
            </div>
          ) : null}

          {["received", "reviewed", "paid_out"].includes(deal.status) && !sellerReviewed ? (
            <div className="card stack">
              <h2>購入者を評価</h2>
              <div className="row">
                {[
                  ["good", "良い"],
                  ["normal", "普通"],
                  ["bad", "悪い"],
                ].map(([k, l]) => (
                  <label key={k} className="radio">
                    <input type="radio" name="s" checked={score === k} onChange={() => setScore(k)} />
                    {l}
                  </label>
                ))}
              </div>
              <textarea rows={2} value={revText} onChange={(e) => setRevText(e.target.value)} placeholder="口コミ（任意）" />
              <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "review", id: deal.id, from: "seller", score, text: revText })}>
                評価を送る
              </button>
            </div>
          ) : null}
        </div>

        <div className="stack">
          <div className="card stack">
            <h2>メッセージ</h2>
            <MessageThread dealId={deal.id} viewer="seller" lang="ja" readOnly={deal.status === "cancelled"} />
          </div>
          <div className="card stack-sm">
            <h3>日時</h3>
            <DealDates deal={deal} />
            {deal.tracking ? (
              <div className="small">
                運送会社 {deal.carrier}・追跡番号 {deal.tracking}
              </div>
            ) : null}
          </div>
          <div className="row">
            <ReportButton
              className="btn btn-ghost btn-sm"
              label="購入者を通報"
              reasons={REPORT_REASONS}
              onSubmit={(reason, text) => dispatch({ type: "addReport", reporter: `${seller.name}（販売者）`, targetType: "buyer", targetId: buyer.id, reason, text })}
            />
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "toggleBlock", id: buyer.id })}>
              {state.blocks.includes(buyer.id) ? "ブロック解除" : "購入者をブロック"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
