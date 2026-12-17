"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Icon } from "@/components/ui";
import { COUNTRIES } from "@/lib/data";
import { useSession, useStore, useT } from "@/lib/store";

export default function MyPage() {
  const { state, dispatch } = useStore();
  const { t, L } = useT();
  const { buyer } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!buyer) router.replace("/login?next=/mypage");
  }, [buyer, router]);
  if (!buyer) return null;

  const mine = state.deals.filter((d) => d.buyerId === buyer.id);
  const active = mine.filter((d) => !["reviewed", "paid_out", "cancelled"].includes(d.status)).length;
  const r = buyer.ratings;
  const menu = [
    { href: "/settings", icon: "user", label: t("settings"), sub: t("settings_sub") },
    { href: "/deals", icon: "chat", label: t("nav_deals"), sub: `${t("my_deals")} ${active}` },
    { href: "/favorites", icon: "heart", label: t("favorites"), sub: `${state.favorites.length}` },
    { href: "/settings#notify", icon: "bell", label: t("notifications"), sub: t("notify_sub") },
    { href: "/terms#flow", icon: "shield", label: t("how_it_works"), sub: t("safe_title") },
    { href: "/terms", icon: "file", label: t("terms"), sub: `${t("privacy")}・${t("tokushoho")}` },
  ];

  return (
    <div className="stack" style={{ maxWidth: 640, margin: "0 auto" }}>
      <div className="card row" style={{ gap: 14, flexWrap: "nowrap" }}>
        <div className="avatar">{(buyer.company || buyer.name).slice(0, 1)}</div>
        <div className="stack-sm" style={{ minWidth: 0, flex: 1 }}>
          <div className="bold">{buyer.name}</div>
          <div className="small sub">
            {buyer.company ? `${buyer.company}・` : ""}
            {L(COUNTRIES[buyer.country])}
          </div>
          <div className="xs sub">{buyer.email}</div>
        </div>
      </div>
      <div className="grid-3" style={{ gridTemplateColumns: "repeat(3, minmax(0,1fr))", textAlign: "center" }}>
        <div className="card" style={{ padding: 12 }}>
          <div className="bold">{r.good}</div>
          <div className="xs sub">{t("good")}</div>
        </div>
        <div className="card" style={{ padding: 12 }}>
          <div className="bold">{r.normal}</div>
          <div className="xs sub">{t("normal")}</div>
        </div>
        <div className="card" style={{ padding: 12 }}>
          <div className="bold">{r.bad}</div>
          <div className="xs sub">{t("bad")}</div>
        </div>
      </div>
      <div className="card card-tight">
        {menu.map((m) => (
          <Link key={m.label} href={m.href} className="menu-row">
            <span className="menu-ic">
              <Icon name={m.icon} size={18} />
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span className="bold small" style={{ display: "block" }}>
                {m.label}
              </span>
              <span className="xs sub">{m.sub}</span>
            </span>
            <span className="sub back-icon" aria-hidden="true">
              ›
            </span>
          </Link>
        ))}
      </div>
      {state.blocks.length ? (
        <div className="card stack-sm">
          <h3>{t("blocks")}</h3>
          {state.blocks.map((sid) => {
            const s = state.sellers.find((x) => x.id === sid);
            return (
              <div key={sid} className="row-between small">
                <span>{s?.name}</span>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "toggleBlock", id: sid })}>
                  {t("unblock")}
                </button>
              </div>
            );
          })}
        </div>
      ) : null}
      <button
        type="button"
        className="btn btn-ghost"
        onClick={() => {
          dispatch({ type: "buyerLogout" });
          router.push("/");
        }}
      >
        {t("logout")}
      </button>
    </div>
  );
}
