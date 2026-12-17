"use client";

import Link from "next/link";
import { ItemGrid } from "@/components/buyer";
import { useStore, useT } from "@/lib/store";

export default function FavoritesPage() {
  const { state } = useStore();
  const { t } = useT();
  const favItems = state.items.filter((i) => state.favorites.includes(i.id));
  const viewed = state.viewed.map((id) => state.items.find((i) => i.id === id)).filter(Boolean);
  const followed = state.sellers.filter((s) => state.follows.includes(s.id));
  return (
    <div className="stack-lg">
      <section className="stack-sm">
        <h1 style={{ fontSize: 20 }}>{t("favorites")}</h1>
        {favItems.length ? <ItemGrid items={favItems} /> : <div className="card empty">{t("fav_empty")}</div>}
      </section>
      {followed.length ? (
        <section className="stack-sm">
          <h2>{t("following_sellers")}</h2>
          <div className="chips">
            {followed.map((s) => (
              <Link key={s.id} href={`/shops/${s.id}`} className="chip">
                {s.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      {viewed.length ? (
        <section className="stack-sm">
          <h2>{t("recently_viewed")}</h2>
          <ItemGrid items={viewed.slice(0, 8)} />
        </section>
      ) : null}
    </div>
  );
}
