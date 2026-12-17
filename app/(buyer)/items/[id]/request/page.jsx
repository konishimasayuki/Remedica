"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ItemThumb } from "@/components/ui";
import { COUNTRIES, TRANSPORTS } from "@/lib/data";
import { usd } from "@/lib/logic";
import { itemText, useSession, useStore, useT } from "@/lib/store";

export default function RequestPage() {
  const { id } = useParams();
  const router = useRouter();
  const { state, dispatch } = useStore();
  const { t, L, lang } = useT();
  const { buyer } = useSession();
  const item = state.items.find((i) => i.id === id);
  const [qty, setQty] = useState(1);
  const [country, setCountry] = useState(buyer?.country || "IN");
  const [address, setAddress] = useState(buyer?.address || "");
  const [transport, setTransport] = useState("air");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!buyer) router.replace(`/login?next=/items/${id}/request`);
  }, [buyer, id, router]);

  useEffect(() => {
    if (state.lastDealId && state.deals[0]?.id === state.lastDealId && state.deals[0].itemId === id && state.deals[0].buyerId === buyer?.id) {
      router.replace(`/deals/${state.lastDealId}`);
    }
  }, [state.lastDealId, state.deals, id, buyer, router]);

  if (!item || !buyer) return null;
  const available = item.stock - (item.reserved || 0);
  const tx = itemText(item, lang);

  return (
    <div className="stack" style={{ maxWidth: 640, margin: "0 auto" }}>
      <Link href={`/items/${item.id}`} className="small">
        ← {tx.name}
      </Link>
      <h1>{t("request_title")}</h1>
      <div className="card row" style={{ flexWrap: "nowrap" }}>
        <div style={{ width: 72, flex: "0 0 72px", borderRadius: 10, overflow: "hidden" }}>
          <ItemThumb item={item} />
        </div>
        <div className="stack-sm" style={{ minWidth: 0 }}>
          <div className="bold">{tx.name}</div>
          <div className="small sub">
            {usd(item.price)} ×{qty} ＝ <strong className="num">{usd(item.price * qty)}</strong>
          </div>
        </div>
      </div>
      <div className="card stack">
        {available > 1 ? (
          <label className="field">
            {t("qty")}（{available}）
            <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
              {Array.from({ length: available }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <label className="field">
          {t("ship_country")}
          <span className="req">*</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            {Object.entries(COUNTRIES).map(([k, v]) => (
              <option key={k} value={k}>
                {L(v)}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          {t("ship_address")}
          <span className="req">*</span>
          <textarea rows={2} value={address} onChange={(e) => setAddress(e.target.value)} />
        </label>
        <div className="field" style={{ fontSize: 13, fontWeight: 600 }}>
          {t("wish_transport")}
          <div className="row">
            {TRANSPORTS.map((tr) => (
              <label key={tr.id} className="radio">
                <input type="radio" name="tr" checked={transport === tr.id} onChange={() => setTransport(tr.id)} />
                {lang === "ja" ? tr.ja : tr.en}
              </label>
            ))}
          </div>
        </div>
        <label className="field">
          {t("msg_to_seller")}
          <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("msg_ph")} />
        </label>
      </div>
      <div className="notice notice-blue">{t("request_note")}</div>
      <div className="notice notice-warn">
        <strong>{t("import_title")}</strong>
        <br />
        {t("import_note")}
      </div>
      <button
        type="button"
        className="btn btn-primary btn-block"
        disabled={!address.trim() || available < 1}
        onClick={() => dispatch({ type: "createDeal", itemId: item.id, qty, country, address, transport, note: note.trim() })}
      >
        {t("send_request")}
      </button>
    </div>
  );
}
