"use client";

import Link from "next/link";
import { ItemGrid } from "@/components/buyer";
import { ItemThumb } from "@/components/ui";
import { DEPARTMENTS, GENRES, GENRE_PHOTO, HERO_PHOTO, px } from "@/lib/data";
import { useStore, useT } from "@/lib/store";

const TOP_GENRES = ["us", "endo", "xray", "monitor", "ecg", "lab", "steril", "surgery", "dental", "physio", "bed"];

export default function BuyerTop() {
  const { state } = useStore();
  const { t, L } = useT();
  const visible = state.items.filter((i) => ["listed", "negotiating"].includes(i.status));
  const newest = [...visible].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 8);
  const featured = visible.filter((i) => i.featured).slice(0, 4);

  return (
    <div className="stack-lg">
      <section className="hero">
        <img
          src={px(HERO_PHOTO, 1280, 720)}
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="hero-in">
          <span className="tag tag-accent" style={{ alignSelf: "flex-start" }}>
            Used Medical Equipment Marketplace
          </span>
          <h1>{t("hero_title")}</h1>
          <p>{t("hero_sub")}</p>
          <div className="row">
            <Link href="/items" className="btn btn-primary">
              {t("nav_search")}
            </Link>
            <Link href="/terms#flow" className="btn btn-ghost">
              {t("how_it_works")}
            </Link>
          </div>
        </div>
      </section>

      <section className="stack-sm">
        <h2>{t("by_genre")}</h2>
        <div className="genre-grid">
          {TOP_GENRES.map((id) => {
            const g = GENRES.find((x) => x.id === id);
            return (
              <Link key={id} href={`/items?genre=${id}`}>
                <div className="genre-photo">
                  <ItemThumb
                    item={{ id, genre: id, photos: GENRE_PHOTO[id] ? [GENRE_PHOTO[id]] : [] }}
                    ratio="4 / 3"
                    size={240}
                  />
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
