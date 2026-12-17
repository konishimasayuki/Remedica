"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { ItemGrid } from "@/components/buyer";
import { StatusBadge, Tabs } from "@/components/ui";
import { dealTotal, fmtDate, usd } from "@/lib/logic";
import { itemText, useSession, useStore, useT } from "@/lib/store";

function MyPageInner() {
  const { state, dispatch } = useStore();
  const { t, lang } = useT();
  const { buyer } = useSession();
  const sp = useSearchParams();
  const router = useRouter();
  const tab = sp.get("tab") || "deals";

  useEffect(() => {
    if (!buyer) router.replace(`/login?next=/mypage?tab=${tab}`);
  }, [buyer, router, tab]);
  if (!buyer) return null;

  const mine = state.deals.filter((d) => d.buyerId === buyer.id);
  const active = mine.filter((d) => !["reviewed", "paid_out", "cancelled"].includes(d.status));
  const done = mine.filter((d) => ["reviewed", "paid_out", "cancelled"].includes(d.status));
  const favItems = state.items.filter((i) => state.favorites.includes(i.id));
  const viewed = state.viewed.map((id) => state.items.find((i) => i.id === id)).filter(Boolean);

  const DealList = ({ list }) =>
    list.length ? (
      <div className="card card-tight">
        {list.map((d) => {
          const it = state.items.find((i) => i.id === d.itemId);
          return (
            <Link key={d.id} href={`/deals/${d.id}`} className="row-between" style={{ padding: "12px 16px", borderBottom: "1px solid #E2E8F0", color: "#0F172A" }}>
              <div className="stack-sm" style={{ minWidth: 0 }}>
                <div className="bold small">{itemText(it, lang).name}</div>
                <div className="xs sub">
                  {d.id}・{fmtDate(d.requestedAt)}・{d.shipping != null ? usd(dealTotal(d)) : usd(d.subtotal)}
                </div>
              </div>
              <StatusBadge status={d.status} text={t(`st_${d.status}`)} />
            </Link>
          );
        })}
      </div>
    ) : (
      <div className="card empty">{t("empty")}</div>
    );

  return (
    <div className="stack">
      <div className="row-between">
        <div>
          <h1 style={{ fontSize: 20 }}>{buyer.name}</h1>
          <div className="small sub">
            {buyer.company}・{buyer.email}
          </div>
        </div>
        <div className="row">
          <Link href="/settings" className="btn btn-ghost btn-sm">
            {t("settings")}
          </Link>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "buyerLogout" })}>
            {t("logout")}
          </button>
        </div>
      </div>
      <Tabs
        value={tab}
        onChange={(v) => router.replace(`/mypage?tab=${v}`)}
        tabs={[
          { id: "deals", label: t("my_deals"), count: active.length },
          { id: "history", label: t("history"), count: done.length },
          { id: "fav", label: t("favorites"), count: favItems.length },
          { id: "viewed", label: t("recently_viewed") },
          { id: "blocks", label: t("blocks") },
        ]}
      />
      {tab === "deals" ? <DealList list={active} /> : null}
      {tab === "history" ? <DealList list={done} /> : null}
      {tab === "fav" ? favItems.length ? <ItemGrid items={favItems} /> : <div className="card empty">{t("empty")}</div> : null}
      {tab === "viewed" ? viewed.length ? <ItemGrid items={viewed} /> : <div className="card empty">{t("empty")}</div> : null}
      {tab === "blocks" ? (
        state.blocks.length ? (
          <div className="card stack">
            {state.blocks.map((sid) => {
              const s = state.sellers.find((x) => x.id === sid);
              return (
                <div key={sid} className="row-between">
                  <span>{s?.name}</span>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "toggleBlock", id: sid })}>
                    解除 / Unblock
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card empty">{t("empty")}</div>
        )
      ) : null}
    </div>
  );
}

export default function MyPage() {
  return (
    <Suspense fallback={null}>
      <MyPageInner />
    </Suspense>
  );
}
