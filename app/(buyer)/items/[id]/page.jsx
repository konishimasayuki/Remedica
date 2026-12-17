"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ItemGrid, SellerSummary } from "@/components/buyer";
import { Icon, ItemThumb, Modal, ReportButton, Tag } from "@/components/ui";
import { CONDITIONS, COUNTRIES, DEPARTMENTS, GENRES, REPORT_REASONS, WARRANTIES } from "@/lib/data";
import { localApprox, usd } from "@/lib/logic";
import { itemText, useSession, useStore, useT } from "@/lib/store";

export default function ItemDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { state, dispatch } = useStore();
  const { t, L, lang } = useT();
  const { buyer } = useSession();
  const [showOrig, setShowOrig] = useState(false);
  const [ask, setAsk] = useState(false);
  const [askText, setAskText] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);
  const item = state.items.find((i) => i.id === id);

  useEffect(() => {
    if (item) dispatch({ type: "viewItem", id: item.id });
  }, [item?.id, dispatch, item]);

  if (!item || ["draft", "suspended"].includes(item.status)) {
    return <div className="card empty">商品が見つかりません / Item not found</div>;
  }

  const seller = state.sellers.find((s) => s.id === item.sellerId);
  const tx = itemText(item, lang);
  const orig = item.i18n[item.lang];
  const cond = CONDITIONS.find((c) => c.id === item.condition);
  const approx = buyer ? localApprox(item.price, buyer.country) : null;
  const fav = state.favorites.includes(item.id);
  const available = item.stock - (item.reserved || 0);
  const blocked = state.blocks.includes(seller.id);
  const canRequest = item.status === "listed" && available > 0 && !seller.vacation && !blocked;
  const similar = state.items.filter((i) => i.genre === item.genre && i.id !== item.id && i.status === "listed").slice(0, 4);
  const tags = [...item.tags];
  if (item.status === "negotiating") tags.unshift("nego");

  const goRequest = () => {
    if (!buyer) return router.push(`/login?next=/items/${item.id}/request`);
    router.push(`/items/${item.id}/request`);
  };

  return (
    <div className="stack-lg">
      <div className="detail-layout">
        <div className="stack">
          <div className="card card-tight">
            <ItemThumb item={item} ratio="4 / 3" size={1280} photoIndex={photoIdx} label={item.video ? "▶ 動作動画あり / Video" : undefined} />
          </div>
          <div className="thumb-strip">
            {(item.photos?.length ? item.photos : [null]).map((ph, i) => (
              <button key={ph || i} type="button" className={photoIdx === i ? "on" : ""} onClick={() => setPhotoIdx(i)} aria-label={`photo ${i + 1}`}>
                <ItemThumb item={item} photoIndex={i} size={240} />
              </button>
            ))}
            {item.nameplate ? (
              <div className="photo-slot" style={{ borderStyle: "solid", fontSize: 11 }}>
                {t("nameplate")}
              </div>
            ) : null}
          </div>
        </div>

        <div className="stack">
          <div className="row" style={{ gap: 4 }}>
            {tags.map((tg) => (
              <Tag key={tg} id={tg} lang={lang} />
            ))}
          </div>
          <h1 style={{ fontSize: 22 }}>{showOrig ? orig.name : tx.name}</h1>
          <div className="small sub">
            {item.maker}｜{t("model")} {item.model}｜{t("item_no")} {item.id}
          </div>
          <div>
            <div className="price-lg num">{usd(item.price)}</div>
            {approx ? (
              <div className="small sub">
                {t("approx")} {approx}
              </div>
            ) : null}
            <div className="xs sub" style={{ marginTop: 4 }}>
              {t("price_note")}
            </div>
          </div>
          <div className="grid-2">
            <div className="card" style={{ padding: 12 }}>
              <div className="xs sub">{t("ship_from")}</div>
              <div className="bold">{L(COUNTRIES[item.shipFrom])}</div>
            </div>
            <div className="card" style={{ padding: 12 }}>
              <div className="xs sub">{t("seller_country")}</div>
              <div className="bold">{L(COUNTRIES[seller.country])}</div>
            </div>
          </div>

          {seller.vacation ? <div className="notice notice-warn">{t("vacation")}（〜{seller.vacationUntil}）</div> : null}

          <div className="sticky-cta">
            <button type="button" className="btn btn-ghost" aria-pressed={fav} onClick={() => dispatch({ type: "toggleFav", id: item.id })} aria-label={fav ? t("favorite_remove") : t("favorite_add")} style={{ flex: "0 0 48px", padding: 0 }}>
              <Icon name="heart" size={20} color={fav ? "#DC2626" : "#0F172A"} />
            </button>
            <button type="button" className="btn btn-outline" onClick={() => (buyer ? setAsk(true) : router.push("/login"))} disabled={blocked}>
              {t("inquire")}
            </button>
            <button type="button" className="btn btn-primary" onClick={goRequest} disabled={!canRequest}>
              {item.status === "negotiating" ? t("in_nego") : item.status === "sold" ? t("sold") : t("request_buy")}
            </button>
          </div>
          {!buyer ? <div className="xs sub">{t("need_login")}</div> : null}

          <div className="card stack">
            <h3>{t("item_info")}</h3>
            <dl className="kv">
              <dt>{t("year")}</dt>
              <dd>{item.year ? `${item.year}${item.month ? `/${String(item.month).padStart(2, "0")}` : ""}` : "—"}</dd>
              <dt>{t("condition")}</dt>
              <dd>{L(cond)}</dd>
              <dt>{t("stock")}</dt>
              <dd>
                {available} / {item.stock}
              </dd>
              <dt>{t("genre")}</dt>
              <dd>{L(GENRES.find((g) => g.id === item.genre))}</dd>
              <dt>{t("depts")}</dt>
              <dd>{item.departments.map((d) => L(DEPARTMENTS.find((x) => x.id === d))).join("、") || "—"}</dd>
              <dt>{t("accessories")}</dt>
              <dd>{item.accessories || "—"}</dd>
              <dt>{t("warranty")}</dt>
              <dd>{L(WARRANTIES.find((w) => w.id === item.warranty))}</dd>
              {item.nameplate ? (
                <>
                  <dt>{t("nameplate")}</dt>
                  <dd>{t("nameplate_ok")}</dd>
                </>
              ) : null}
            </dl>
          </div>

          <div className="card stack-sm">
            <div className="row-between">
              <h3>{t("description")}</h3>
              {tx.translated ? (
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowOrig((v) => !v)}>
                  {showOrig ? t("show_translation") : t("show_original")}
                </button>
              ) : null}
            </div>
            {tx.translated && !showOrig ? (
              <div className="xs sub">
                <Icon name="globe" size={12} /> {item.lang.toUpperCase()} {t("translated_from")}
              </div>
            ) : null}
            {tx.pending && !showOrig ? <div className="notice notice-blue xs">{t("auto_tr_pending")}</div> : null}
            <p style={{ lineHeight: 1.8 }}>{showOrig ? orig.desc : tx.desc}</p>
            {item.maintenance ? (
              <>
                <div className="divider" />
                <div className="small bold">{t("maintenance")}</div>
                <p className="small">{item.maintenance}</p>
              </>
            ) : null}
          </div>

          <div className="notice notice-warn">
            <strong>{t("import_title")}</strong>
            <br />
            {t("import_note")}
          </div>

          <SellerSummary seller={seller} />

          <div className="row">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShareOpen(true)}>
              <Icon name="share" size={16} /> {t("share")}
            </button>
            <ReportButton
              className="btn btn-ghost btn-sm"
              label={t("report_item")}
              lang={lang === "ja" ? "ja" : "en"}
              reasons={REPORT_REASONS}
              onSubmit={(reason, text) => dispatch({ type: "addReport", reporter: buyer ? `${buyer.company || buyer.name}（購入者）` : "ゲスト", targetType: "item", targetId: item.id, reason, text })}
            />
          </div>
        </div>
      </div>

      {similar.length ? (
        <section>
          <div className="section-head">
            <h2>{t("compare")}</h2>
          </div>
          <ItemGrid items={similar} />
        </section>
      ) : null}

      {ask ? (
        <Modal
          title={t("inquire")}
          onClose={() => setAsk(false)}
          footer={
            <button
              type="button"
              className="btn btn-primary"
              disabled={!askText.trim()}
              onClick={() => {
                dispatch({ type: "addInquiry", itemId: item.id, text: askText });
                setAsk(false);
                setAskText("");
              }}
            >
              {t("send")}
            </button>
          }
        >
          <div className="stack">
            <div className="small sub">{tx.name}</div>
            <textarea rows={4} value={askText} onChange={(e) => setAskText(e.target.value)} placeholder={t("msg_ph")} />
            <div className="xs sub">{t("offsite_note")}</div>
          </div>
        </Modal>
      ) : null}

      {shareOpen ? (
        <Modal title={t("share")} onClose={() => setShareOpen(false)}>
          <div className="grid-2">
            {["WhatsApp", "LINE", "Facebook", "X"].map((s) => (
              <button key={s} type="button" className="btn btn-ghost" onClick={() => dispatch({ type: "toast", text: `${s}で共有（デモ）` })}>
                {s}
              </button>
            ))}
            <button
              type="button"
              className="btn btn-outline"
              style={{ gridColumn: "1 / -1" }}
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                dispatch({ type: "toast", text: "リンクをコピーしました" });
              }}
            >
              リンクをコピー / Copy link
            </button>
          </div>
        </Modal>
      ) : null}
      <div style={{ height: 56 }} />
      <Link href="/items" className="small">
        ← {t("nav_search")}
      </Link>
    </div>
  );
}
