"use client";

import Link from "next/link";
import { CONDITIONS, COUNTRIES } from "@/lib/data";
import { localApprox, usd } from "@/lib/logic";
import { itemText, useSession, useStore, useT } from "@/lib/store";
import { Badge, Icon, ItemThumb, Tag } from "./ui";

export function ItemCard({ item }) {
  const { t, L, lang } = useT();
  const { buyer } = useSession();
  const tx = itemText(item, lang);
  const cond = CONDITIONS.find((c) => c.id === item.condition);
  const approx = buyer ? localApprox(item.price, buyer.country) : null;
  const tags = [...item.tags];
  if (item.status === "negotiating" && !tags.includes("nego")) tags.unshift("nego");
  return (
    <Link href={`/items/${item.id}`} className="item-card">
      <ItemThumb item={item} />
      {item.status === "sold" ? <div className="overlay">{t("sold")}</div> : null}
      {item.status === "negotiating" ? <div className="overlay">{t("in_nego")}</div> : null}
      <div className="body">
        {tags.length ? (
          <div className="row" style={{ gap: 4 }}>
            {tags.slice(0, 2).map((tg) => (
              <Tag key={tg} id={tg} lang={lang} />
            ))}
          </div>
        ) : null}
        <div className="name">{tx.name}</div>
        <div className="meta">
          {item.maker}｜{item.year || "—"}｜{L(cond)}
        </div>
        <div className="price num">{usd(item.price)}</div>
        <div className="meta">
          {approx ? `${t("approx")} ${approx}｜` : ""}
          {t("ship_from")} {L(COUNTRIES[item.shipFrom])}
        </div>
      </div>
    </Link>
  );
}

export function ItemGrid({ items }) {
  return (
    <div className="item-grid">
      {items.map((it) => (
        <ItemCard key={it.id} item={it} />
      ))}
    </div>
  );
}

export function RatingPct({ ratings }) {
  const total = ratings.good + ratings.normal + ratings.bad;
  if (!total) return "—";
  return `${Math.round((ratings.good / total) * 100)}%`;
}

export function SellerSummary({ seller }) {
  const { t, L } = useT();
  const { state } = useStore();
  const total = seller.ratings.good + seller.ratings.normal + seller.ratings.bad;
  const deals = state.deals.filter((d) => d.sellerId === seller.id && ["reviewed", "paid_out"].includes(d.status)).length + total;
  return (
    <div className="card stack">
      <div className="row" style={{ gap: 12 }}>
        <div style={{ width: 52, height: 52, borderRadius: 12, background: "#E0EBFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#1557C7" }}>
          {seller.nameEn.slice(0, 2).toUpperCase()}
        </div>
        <div className="stack-sm" style={{ flex: 1, minWidth: 0 }}>
          <div className="bold">{seller.name}</div>
          <div className="row" style={{ gap: 6 }}>
            {seller.status === "approved" ? (
              <Badge tone="green">
                <Icon name="check" size={12} /> {t("verified")}
              </Badge>
            ) : null}
            {seller.interviewed ? (
              <Badge tone="blue">
                <Icon name="video" size={12} /> {t("interviewed")}
              </Badge>
            ) : null}
            {seller.vacation ? <Badge tone="amber">{t("vacation")}</Badge> : null}
            <span className="xs sub">{L(COUNTRIES[seller.country])}</span>
          </div>
        </div>
      </div>
      <div className="grid-3" style={{ gridTemplateColumns: "repeat(3, minmax(0,1fr))", textAlign: "center" }}>
        <div>
          <div className="bold">{RatingPct({ ratings: seller.ratings })}</div>
          <div className="xs sub">
            {t("good_rating")}（{total}）
          </div>
        </div>
        <div>
          <div className="bold">{seller.responseRate ? `${seller.responseRate}%` : "—"}</div>
          <div className="xs sub">{t("response_rate")}</div>
        </div>
        <div>
          <div className="bold">{seller.avgReplyH ? `${seller.avgReplyH}${t("hours")}` : "—"}</div>
          <div className="xs sub">{t("avg_reply")}</div>
        </div>
      </div>
      <div className="xs sub">
        {t("deals_count")} {deals}
      </div>
      <Link href={`/shops/${seller.id}`} className="btn btn-ghost btn-sm">
        {t("see_shop")}
      </Link>
    </div>
  );
}
