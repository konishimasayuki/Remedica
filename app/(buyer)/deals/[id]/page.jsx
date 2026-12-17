"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { DealSteps, MessageThread, QuoteTable } from "@/components/deal";
import { Icon, ItemThumb, ReportButton, StatusBadge } from "@/components/ui";
import { COUNTRIES, REPORT_REASONS } from "@/lib/data";
import { dealTotal, fmtDate, usdPlain } from "@/lib/logic";
import { itemText, useSession, useStore, useT } from "@/lib/store";

export default function BuyerDeal() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const { t, L, lang } = useT();
  const { buyer } = useSession();
  const [score, setScore] = useState("good");
  const [review, setReview] = useState("");
  const [disputeText, setDisputeText] = useState("");
  const [showDispute, setShowDispute] = useState(false);
  const deal = state.deals.find((d) => d.id === id);

  if (!buyer) {
    return (
      <div className="card empty">
        <Link href={`/login?next=/deals/${id}`}>{t("login")}</Link>
      </div>
    );
  }
  if (!deal || deal.buyerId !== buyer.id) return <div className="card empty">Not found</div>;

  const item = state.items.find((i) => i.id === deal.itemId);
  const seller = state.sellers.find((s) => s.id === deal.sellerId);
  const tx = itemText(item, lang);
  const bank = state.settings.agBank;
  const myReview = state.reviews.find((r) => r.dealId === deal.id && r.from === "buyer");

  return (
    <div className="stack" style={{ maxWidth: 760, margin: "0 auto" }}>
      <div className="row-between">
        <h1 style={{ fontSize: 20 }}>
          {t("deal")} {deal.id}
        </h1>
        <StatusBadge status={deal.status} text={t(`st_${deal.status}`)} />
      </div>

      <div className="card row" style={{ flexWrap: "nowrap" }}>
        <div style={{ width: 64, flex: "0 0 64px", borderRadius: 10, overflow: "hidden" }}>
          <ItemThumb item={item} />
        </div>
        <div className="stack-sm" style={{ minWidth: 0 }}>
          <Link href={`/items/${item.id}`} className="bold" style={{ color: "#0F172A" }}>
            {tx.name} ×{deal.qty}
          </Link>
          <Link href={`/shops/${seller.id}`} className="small">
            {seller.name}（{L(COUNTRIES[seller.country])}）
          </Link>
        </div>
      </div>

      {deal.status !== "cancelled" ? (
        <div className="card stack-sm">
          <h3>{t("progress")}</h3>
          <DealSteps deal={deal} lang={lang} />
        </div>
      ) : (
        <div className="notice notice-red">
          {t("st_cancelled")}：{deal.cancelReason}
        </div>
      )}

      {deal.status === "requested" ? (
        <div className="notice notice-blue">
          {t("waiting_quote")}（{t("respond_by")} {fmtDate(deal.respondBy)}）
        </div>
      ) : null}

      {deal.shipping != null ? (
        <div className="card stack">
          <h3>{t("quote")}</h3>
          <QuoteTable deal={deal} lang={lang} />
          {deal.status === "quoted" ? (
            <>
              <div className="xs sub">
                {t("quote_expires")}：{fmtDate(deal.quoteExpires)}
              </div>
              <div className="row">
                <button type="button" className="btn btn-ghost" onClick={() => dispatch({ type: "cancelDeal", id: deal.id, reason: "購入者が見積もりを辞退" })}>
                  {t("decline")}
                </button>
                <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={() => dispatch({ type: "acceptQuote", id: deal.id })}>
                  {t("accept_quote")}
                </button>
              </div>
            </>
          ) : null}
        </div>
      ) : null}

      {deal.status === "awaiting_payment" ? (
        <div className="card stack">
          <h3>{t("pay_title")}</h3>
          <dl className="kv">
            <dt>{t("beneficiary")}</dt>
            <dd className="bold">{bank.name}</dd>
            <dt>{t("bank")}</dt>
            <dd>{bank.bank}</dd>
            <dt>SWIFT</dt>
            <dd>{bank.swift}</dd>
            <dt>{t("account")}</dt>
            <dd>{bank.account}</dd>
            <dt>{t("amount")}</dt>
            <dd className="bold num">{usdPlain(dealTotal(deal))}</dd>
            <dt>{t("deadline")}</dt>
            <dd>{fmtDate(deal.payDeadline)}</dd>
          </dl>
          <div className="ref-box">
            {t("ref_note_1")} <code>{deal.invoiceNo}</code> {t("ref_note_2")}
          </div>
          <div className="row">
            <Link href={`/invoice/${deal.id}`} className="btn btn-ghost" target="_blank">
              <Icon name="file" size={16} /> {t("invoice_pdf")}
            </Link>
            {deal.buyerPaidAt ? (
              <div className="notice notice-green" style={{ flex: 1 }}>
                {t("paid_reported")}
              </div>
            ) : (
              <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={() => dispatch({ type: "markPaid", id: deal.id })}>
                {t("mark_paid")}
              </button>
            )}
          </div>
        </div>
      ) : null}

      {["shipped", "received", "reviewed", "paid_out", "disputed"].includes(deal.status) && deal.tracking ? (
        <div className="card stack-sm">
          <h3>{t("shipped_info")}</h3>
          <dl className="kv">
            <dt>{t("carrier")}</dt>
            <dd>{deal.carrier}</dd>
            <dt>{t("tracking")}</dt>
            <dd className="num">{deal.tracking}</dd>
          </dl>
          {deal.status === "shipped" ? (
            <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "receive", id: deal.id })}>
              {t("receive")}
            </button>
          ) : null}
        </div>
      ) : null}

      {deal.status === "received" && !myReview ? (
        <div className="card stack">
          <h3>{t("review_title")}</h3>
          <div className="row">
            {["good", "normal", "bad"].map((s) => (
              <label key={s} className="radio">
                <input type="radio" name="score" checked={score === s} onChange={() => setScore(s)} />
                {t(s)}
              </label>
            ))}
          </div>
          <textarea rows={3} value={review} onChange={(e) => setReview(e.target.value)} placeholder={t("review_ph")} />
          <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "review", id: deal.id, from: "buyer", score, text: review })}>
            {t("send_review")}
          </button>
        </div>
      ) : null}
      {myReview ? <div className="notice notice-green">{t("done_review")}</div> : null}
      {deal.status === "disputed" ? (
        <div className="notice notice-red">
          {t("st_disputed")}：{deal.disputeReason}
        </div>
      ) : null}

      <div className="card stack">
        <h3>{t("messages")}</h3>
        <MessageThread dealId={deal.id} viewer="buyer" lang={lang} readOnly={deal.status === "cancelled" || state.blocks.includes(seller.id)} />
      </div>

      <div className="row">
        {["shipped", "received"].includes(deal.status) ? (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowDispute((v) => !v)}>
            {t("dispute")}
          </button>
        ) : null}
        <ReportButton
          className="btn btn-ghost btn-sm"
          label={t("report_block")}
          lang={lang === "ja" ? "ja" : "en"}
          reasons={REPORT_REASONS}
          onSubmit={(reason, text) => dispatch({ type: "addReport", reporter: `${buyer.company || buyer.name}（購入者）`, targetType: "seller", targetId: seller.id, reason, text })}
        />
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "toggleBlock", id: seller.id })}>
          {state.blocks.includes(seller.id) ? "ブロック解除" : "ブロック"}
        </button>
      </div>
      {showDispute ? (
        <div className="card stack">
          <textarea rows={3} value={disputeText} onChange={(e) => setDisputeText(e.target.value)} placeholder="内容 / Details" />
          <button type="button" className="btn btn-danger" disabled={!disputeText.trim()} onClick={() => dispatch({ type: "dispute", id: deal.id, reason: disputeText })}>
            {t("dispute")}
          </button>
        </div>
      ) : null}
    </div>
  );
}
