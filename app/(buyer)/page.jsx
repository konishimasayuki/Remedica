"use client";

import Link from "next/link";
import { ItemGrid } from "@/components/buyer";
import { ItemThumb } from "@/components/ui";
import { DEPARTMENTS, GENRES } from "@/lib/data";
import { useStore, useT } from "@/lib/store";

const TOP_GENRES = ["us", "endo", "xray", "monitor", "steril", "dental", "physio"];

export default function BuyerTop() {
  const { state } = useStore();
  const { t, L } = useT();
  const visible = state.items.filter((i) => ["listed", "negotiating"].includes(i.status));
  const newest = [...visible].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 8);
  const featured = visible.filter((i) => i.featured).slice(0, 4);

  return (
    <div className="stack-lg">
      <section className="stack-sm">
        <h2>{t("by_genre")}</h2>
        <div className="genre-grid">
          {TOP_GENRES.map((id) => {
            const g = GENRES.find((x) => x.id === id);
            return (
              <Link key={id} href={`/items?genre=${id}`}>
                <div style={{ width: 40 }}>
                  <ItemThumb item={{ id, genre: id }} />
                </div>
                {L(g)}
              </Link>
            );
          })}
          <Link href="/items" style={{ color: "#1F6FEB", justifyContent: "center" }}>
            {t("all")}
          </Link>
        </div>
      </section>

      <section className="stack-sm">
        <h2>{t("by_dept")}</h2>
        <div className="chips">
          {DEPARTMENTS.slice(0, 12).map((d) => (
            <Link key={d.id} href={`/items?dept=${d.id}`} className="chip">
              {L(d)}
            </Link>
          ))}
        </div>
      </section>

      {featured.length ? (
        <section>
          <div className="section-head">
            <h2>{t("featured_items")}</h2>
            <Link href="/items?tag=featured" className="small bold">
              {t("see_more")}
            </Link>
          </div>
          <ItemGrid items={featured} />
        </section>
      ) : null}

      <section>
        <div className="section-head">
          <h2>{t("new_items")}</h2>
          <Link href="/items" className="small bold">
            {t("see_more")}
          </Link>
        </div>
        <ItemGrid items={newest} />
      </section>

      <section className="card stack-sm">
        <h3>{t("safe_title")}</h3>
        <p className="small" style={{ color: "#334155", lineHeight: 1.7 }}>
          {t("safe_body")}
        </p>
        <Link href="/terms#flow" className="small bold">
          {t("how_it_works")}
        </Link>
      </section>
    </div>
  );
}
