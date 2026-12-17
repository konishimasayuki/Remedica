"use client";

import { useParams } from "next/navigation";
import { ItemGrid, RatingPct } from "@/components/buyer";
import { Badge, Icon, ReportButton } from "@/components/ui";
import { COUNTRIES, LANGS, REPORT_REASONS } from "@/lib/data";
import { fmtDate } from "@/lib/logic";
import { useSession, useStore, useT } from "@/lib/store";

export default function ShopPage() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const { t, L, lang } = useT();
  const { buyer } = useSession();
  const seller = state.sellers.find((s) => s.id === id);
  if (!seller || seller.status !== "approved") return <div className="card empty">Not found</div>;
  const items = state.items.filter((i) => i.sellerId === id && ["listed", "negotiating"].includes(i.status));
  const reviews = state.reviews.filter((r) => r.sellerId === id && r.from === "buyer");
  const following = state.follows.includes(id);
  const r = seller.ratings;

  return (
    <div className="stack-lg">
      <div className="card stack">
        <div className="row" style={{ gap: 14 }}>
          <div style={{ width: 72, height: 72, borderRadius: 16, background: "#E0EBFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 22, color: "#1557C7" }}>
            {seller.nameEn.slice(0, 2).toUpperCase()}
          </div>
          <div className="stack-sm" style={{ flex: 1, minWidth: 0 }}>
            <h1 style={{ fontSize: 20 }}>{seller.name}</h1>
            <div className="small sub">{seller.nameEn}</div>
            <div className="row" style={{ gap: 6 }}>
              <Badge tone="green">
                <Icon name="check" size={12} /> {t("verified")}
              </Badge>
              {seller.interviewed ? (
                <Badge tone="blue">
                  <Icon name="video" size={12} /> {t("interviewed")}
                </Badge>
              ) : null}
              {seller.vacation ? <Badge tone="amber">{t("vacation")}</Badge> : null}
              <span className="small sub">
                {L(COUNTRIES[seller.country])}・{seller.address}
              </span>
            </div>
          </div>
          <button type="button" className={following ? "btn btn-ghost" : "btn btn-primary"} onClick={() => dispatch({ type: "toggleFollow", id })}>
            {following ? t("following") : t("follow")}
          </button>
        </div>
        <div className="grid-4" style={{ textAlign: "center" }}>
          <div>
            <div className="bold">{RatingPct({ ratings: r })}</div>
            <div className="xs sub">{t("good_rating")}</div>
          </div>
          <div>
            <div className="bold">{seller.responseRate}%</div>
            <div className="xs sub">{t("response_rate")}</div>
          </div>
          <div>
            <div className="bold">
              {seller.avgReplyH}
              {t("hours")}
            </div>
            <div className="xs sub">{t("avg_reply")}</div>
          </div>
          <div>
            <div className="bold">{seller.followers}</div>
            <div className="xs sub">{t("followers")}</div>
          </div>
        </div>
      </div>

      <div className="card stack">
        <h3>{t("shop_about")}</h3>
        <dl className="kv">
          <dt>{t("founded")}</dt>
          <dd>{seller.founded}</dd>
          <dt>{t("employees")}</dt>
          <dd>{seller.employees}</dd>
          <dt>{t("business")}</dt>
          <dd>{seller.business}</dd>
          <dt>{t("languages")}</dt>
          <dd>{seller.langs.map((l) => LANGS.find((x) => x.id === l)?.label).join(" / ")}</dd>
          <dt>{t("registered")}</dt>
          <dd>{fmtDate(seller.registeredAt)}</dd>
        </dl>
        <div className="photo-grid">
          {["会社外観", "倉庫", "整備室"].map((p) => (
            <div key={p} className="photo-slot">
              {p}
            </div>
          ))}
        </div>
      </div>

      <section>
        <div className="section-head">
          <h2>
            {t("shop_items")}（{items.length}）
          </h2>
        </div>
        {items.length ? <ItemGrid items={items} /> : <div className="card empty">{t("empty")}</div>}
      </section>

      <section className="card stack">
        <h3>{t("reviews")}</h3>
        <div className="rating-bar">
          <span>
            {t("good")} <strong>{r.good}</strong>
          </span>
          <span>
            {t("normal")} <strong>{r.normal}</strong>
          </span>
          <span>
            {t("bad")} <strong>{r.bad}</strong>
          </span>
        </div>
        {reviews.map((rv) => (
          <div key={rv.id} className="stack-sm" style={{ borderTop: "1px solid #E2E8F0", paddingTop: 10 }}>
            <div className="row small">
              <Badge tone={rv.score === "good" ? "green" : rv.score === "bad" ? "red" : "gray"}>{t(rv.score)}</Badge>
              <span className="sub">{fmtDate(rv.at)}</span>
            </div>
            <p className="small">{rv.text}</p>
          </div>
        ))}
      </section>

      {buyer ? (
        <ReportButton
          className="btn btn-ghost btn-sm"
          label={t("report_block")}
          lang={lang === "ja" ? "ja" : "en"}
          reasons={REPORT_REASONS}
          onSubmit={(reason, text) => dispatch({ type: "addReport", reporter: `${buyer.company || buyer.name}（購入者）`, targetType: "seller", targetId: id, reason, text })}
        />
      ) : null}
    </div>
  );
}
