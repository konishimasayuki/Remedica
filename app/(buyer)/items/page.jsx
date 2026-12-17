"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { ItemGrid } from "@/components/buyer";
import { ItemThumb } from "@/components/ui";
import { CONDITIONS, COUNTRIES, DEPARTMENTS, GENRES } from "@/lib/data";
import { normalizeModel } from "@/lib/logic";
import { useStore, useT } from "@/lib/store";

function ItemsInner() {
  const { state } = useStore();
  const { t, L } = useT();
  const sp = useSearchParams();
  const router = useRouter();
  const q = sp.get("q") || "";
  const genre = sp.get("genre") || "";
  const dept = sp.get("dept") || "";
  const cond = sp.get("cond") || "";
  const from = sp.get("from") || "";
  const tag = sp.get("tag") || "";
  const sort = sp.get("sort") || "new";

  const set = (k, v) => {
    const p = new URLSearchParams(sp.toString());
    if (v) p.set(k, v);
    else p.delete(k);
    router.replace(`/items?${p.toString()}`);
  };

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const nm = normalizeModel(q);
    let r = state.items.filter((i) => ["listed", "negotiating", "sold"].includes(i.status));
    if (needle) {
      // 多言語検索：どの言語の商品名・説明にも当てる。型式は記号・空白・大小を無視
      r = r.filter((i) => {
        const texts = Object.values(i.i18n).flatMap((x) => [x.name, x.desc]).join(" ").toLowerCase();
        return texts.includes(needle) || i.maker.toLowerCase().includes(needle) || (nm && normalizeModel(i.model).includes(nm));
      });
    }
    if (genre) r = r.filter((i) => i.genre === genre);
    if (dept) r = r.filter((i) => i.departments.includes(dept));
    if (cond) r = r.filter((i) => i.condition === cond);
    if (from) r = r.filter((i) => i.shipFrom === from);
    if (tag === "featured") r = r.filter((i) => i.featured);
    if (sort === "new") r.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === "asc") r.sort((a, b) => a.price - b.price);
    if (sort === "desc") r.sort((a, b) => b.price - a.price);
    return r;
  }, [state.items, q, genre, dept, cond, from, tag, sort]);

  const countries = [...new Set(state.items.map((i) => i.shipFrom))];

  return (
    <div className="stack">
      {genre ? (
        <div className="genre-banner">
          <ItemThumb item={{ id: genre, genre }} size={1280} />
          <h1>{L(GENRES.find((g) => g.id === genre))}</h1>
        </div>
      ) : null}
      <div className="row-between">
        <h1 style={{ fontSize: 20 }}>
          {q ? `“${q}”` : genre ? L(GENRES.find((g) => g.id === genre)) : dept ? L(DEPARTMENTS.find((d) => d.id === dept)) : t("nav_search")}
        </h1>
        <span className="small sub">
          {list.length} {t("results")}
        </span>
      </div>
      <div className="filters">
        <select value={genre} onChange={(e) => set("genre", e.target.value)} aria-label={t("genre")}>
          <option value="">{t("genre")}：{t("all")}</option>
          {GENRES.map((g) => (
            <option key={g.id} value={g.id}>
              {L(g)}
            </option>
          ))}
        </select>
        <select value={dept} onChange={(e) => set("dept", e.target.value)} aria-label={t("depts")}>
          <option value="">{t("depts")}：{t("all")}</option>
          {DEPARTMENTS.map((d) => (
            <option key={d.id} value={d.id}>
              {L(d)}
            </option>
          ))}
        </select>
        <select value={cond} onChange={(e) => set("cond", e.target.value)} aria-label={t("condition")}>
          <option value="">{t("condition")}：{t("all")}</option>
          {CONDITIONS.map((c) => (
            <option key={c.id} value={c.id}>
              {L(c)}
            </option>
          ))}
        </select>
        <select value={from} onChange={(e) => set("from", e.target.value)} aria-label={t("ship_from")}>
          <option value="">{t("ship_from")}：{t("all")}</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {L(COUNTRIES[c])}
            </option>
          ))}
        </select>
        <select value={sort} onChange={(e) => set("sort", e.target.value)} aria-label={t("sort")}>
          <option value="new">{t("sort_new")}</option>
          <option value="asc">{t("sort_price_asc")}</option>
          <option value="desc">{t("sort_price_desc")}</option>
        </select>
      </div>
      {list.length ? <ItemGrid items={list} /> : <div className="card empty">{t("no_results")}</div>}
    </div>
  );
}

export default function ItemsPage() {
  return (
    <Suspense fallback={null}>
      <ItemsInner />
    </Suspense>
  );
}
