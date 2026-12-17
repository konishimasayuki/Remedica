"use client";

import { useState } from "react";
import { DUTY_PAYERS, TRANSPORTS } from "@/lib/data";
import { translate } from "@/lib/i18n";
import { DEAL_FLOW, dealFee, dealTotal, fmtDate, usd } from "@/lib/logic";
import { useStore } from "@/lib/store";
import { Icon } from "./ui";

const STEP_KEYS = ["step_request", "step_quote", "step_accept", "step_pay", "step_confirm", "step_ship", "step_receive", "step_review"];

// 状態 → 何番目の段階まで終わったか
function doneCount(deal) {
  const map = { requested: 1, quoted: 2, awaiting_payment: deal.buyerPaidAt ? 4 : 3, payment_confirmed: 5, shipped: 6, received: 7, reviewed: 8, paid_out: 8 };
  if (deal.status === "disputed") return 7;
  if (deal.status === "cancelled") return 0;
  return map[deal.status] ?? 0;
}

export function DealSteps({ deal, lang = "ja" }) {
  const done = doneCount(deal);
  return (
    <div className="steps" aria-label="progress">
      {STEP_KEYS.map((k, i) => {
        const cls = i < done ? "step done" : i === done ? "step cur" : "step";
        return (
          <div key={k} className={cls}>
            <span className="dot">{i < done ? <Icon name="check" size={13} /> : i + 1}</span>
            {translate(lang, k)}
          </div>
        );
      })}
    </div>
  );
}

export function QuoteTable({ deal, lang = "ja", showFee = false }) {
  const t = (k) => translate(lang, k);
  const tr = TRANSPORTS.find((x) => x.id === deal.transport);
  const duty = DUTY_PAYERS.find((x) => x.id === deal.dutyPayer);
  const L = (o) => (o ? (lang === "ja" ? o.ja : o.en) : "—");
  return (
    <div className="stack-sm">
      <div className="sum-row">
        <span>
          {t("subtotal")}
          {deal.qty > 1 ? ` ×${deal.qty}` : ""}
        </span>
        <span className="num">{usd(deal.subtotal)}</span>
      </div>
      <div className="sum-row">
        <span>{t("shipping")}</span>
        <span className="num">{deal.shipping == null ? "—" : usd(deal.shipping)}</span>
      </div>
      <div className="sum-row total">
        <span>{t("total")}</span>
        <span className="num">{deal.shipping == null ? "—" : usd(dealTotal(deal))}</span>
      </div>
      {showFee && deal.shipping != null ? (
        <>
          <div className="sum-row small sub">
            <span>ReMedica手数料（商品代金の{deal.feeRate}%）</span>
            <span className="num">−{usd(dealFee(deal), { decimals: 2 })}</span>
          </div>
          <div className="sum-row small bold">
            <span>受取見込み（振込手数料は別途）</span>
            <span className="num">{usd(dealTotal(deal) - dealFee(deal), { decimals: 2 })}</span>
          </div>
        </>
      ) : null}
      {deal.incoterm ? (
        <div className="row small" style={{ gap: 6, marginTop: 6 }}>
          <span className="badge b-gray">
            {t("incoterm")} {deal.incoterm}
          </span>
          <span className="badge b-gray">{L(tr)}</span>
          <span className="badge b-gray">
            {t("duty")}：{L(duty)}
          </span>
          <span className="badge b-gray">
            {t("lead_days")} {deal.leadDays}
            {t("days")}
          </span>
        </div>
      ) : null}
    </div>
  );
}

// 取引メッセージ（相手の言語へ自動翻訳。原文と翻訳を並べて表示）
export function MessageThread({ dealId, viewer, lang = "ja", readOnly = false }) {
  const { state, dispatch } = useStore();
  const [text, setText] = useState("");
  const msgs = state.messages.filter((m) => m.dealId === dealId);
  const t = (k) => translate(lang, k);
  return (
    <div className="stack">
      {msgs.length === 0 ? <div className="small sub">{t("empty")}</div> : null}
      <div className="stack">
        {msgs.map((m) => {
          const me = m.from === viewer;
          const shown = m.lang === lang ? m.text : m.tr?.[lang] || null;
          return (
            <div key={m.id} className={me ? "msg me" : "msg"}>
              <div className="bubble">{shown || m.text}</div>
              {m.lang !== lang ? (
                <div className="orig">
                  {shown ? (
                    <>
                      <Icon name="globe" size={11} /> {m.lang.toUpperCase()} {t("translated_from")}・{t("original")}：{m.text}
                    </>
                  ) : (
                    <>{t("auto_tr_pending")}</>
                  )}
                </div>
              ) : null}
              {m.bankWarning ? <div className="notice notice-red xs">{t("bank_warning")}</div> : null}
              <div className="meta">
                {viewer === "admin" ? (m.from === "buyer" ? "購入者" : "販売者") : ""} {m.at}
              </div>
            </div>
          );
        })}
      </div>
      {!readOnly ? (
        <form
          className="row"
          style={{ flexWrap: "nowrap" }}
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            dispatch({ type: "sendMessage", id: dealId, from: viewer, text: text.trim(), lang });
            setText("");
          }}
        >
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder={t("msg_ph")} aria-label={t("messages")} />
          <button type="submit" className="btn btn-primary">
            {t("send")}
          </button>
        </form>
      ) : null}
      <div className="xs sub">{t("offsite_note")}</div>
    </div>
  );
}

export function DealDates({ deal }) {
  const rows = [
    ["購入申請", deal.requestedAt],
    ["見積回答", deal.quotedAt],
    ["承認・請求書", deal.acceptedAt],
    ["振込済み連絡", deal.buyerPaidAt],
    ["入金確認", deal.paymentConfirmedAt],
    ["発送", deal.shippedAt],
    ["受取確認", deal.receivedAt],
    ["評価", deal.reviewedAt],
    ["支払い", deal.paidOutAt],
    ["トラブル申告", deal.disputedAt],
    ["キャンセル", deal.cancelledAt],
  ].filter((r) => r[1]);
  return (
    <dl className="kv small">
      {rows.map(([k, v]) => (
        <div key={k} style={{ display: "contents" }}>
          <dt>{k}</dt>
          <dd>{fmtDate(v)}</dd>
        </div>
      ))}
    </dl>
  );
}

export { DEAL_FLOW };
