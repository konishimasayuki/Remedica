"use client";

import Link from "next/link";
import { useState } from "react";
import { ItemThumb, StatusBadge, Tabs } from "@/components/ui";
import { dealTotal, fmtDate, usd } from "@/lib/logic";
import { itemText, useSession, useStore, useT } from "@/lib/store";

export default function DealsPage() {
  const { state } = useStore();
  const { t, lang } = useT();
  const { buyer } = useSession();
  const [tab, setTab] = useState("active");

  if (!buyer) {
    return (
      <div className="card stack" style={{ maxWidth: 480, margin: "0 auto", textAlign: "center" }}>
        <h1 style={{ fontSize: 20 }}>{t("nav_deals")}</h1>
        <p className="small sub">{t("need_login")}</p>
        <Link href="/login?next=/deals" className="btn btn-primary">
          {t("login")}
        </Link>
      </div>
    );
  }
  const mine = state.deals.filter((d) => d.buyerId === buyer.id);
  const done = ["reviewed", "paid_out", "cancelled"];
  const list = mine.filter((d) => (tab === "active" ? !done.includes(d.status) : done.includes(d.status)));

  return (
    <div className="stack">
      <h1 style={{ fontSize: 20 }}>{t("nav_deals")}</h1>
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "active", label: t("my_deals"), count: mine.filter((d) => !done.includes(d.status)).length },
          { id: "history", label: t("history"), count: mine.filter((d) => done.includes(d.status)).length },
        ]}
      />
      {list.length ? (
        <div className="card card-tight">
          {list.map((d) => {
            const it = state.items.find((i) => i.id === d.itemId);
            const needsAction = (d.status === "quoted") || (d.status === "awaiting_payment" && !d.buyerPaidAt) || d.status === "shipped" || d.status === "received";
            return (
              <Link key={d.id} href={`/deals/${d.id}`} className="deal-row">
                <div style={{ width: 56, flex: "0 0 56px", borderRadius: 10, overflow: "hidden" }}>
                  <ItemThumb item={it} size={160} />
                </div>
                <div className="stack-sm" style={{ minWidth: 0, flex: 1 }}>
                  <div className="bold small">{itemText(it, lang).name}</div>
                  <div className="xs sub">
                    {d.id}・{fmtDate(d.requestedAt)}・{d.shipping != null ? usd(dealTotal(d)) : usd(d.subtotal)}
                  </div>
                  {needsAction ? <div className="xs bold" style={{ color: "#B45309" }}>{t("action_needed")}</div> : null}
                </div>
                <StatusBadge status={d.status} text={t(`st_${d.status}`)} />
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="card empty">{t("empty")}</div>
      )}
    </div>
  );
}
