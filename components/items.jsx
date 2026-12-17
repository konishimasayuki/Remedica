"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CONDITIONS, COUNTRIES, DEPARTMENTS, GENRES, LANGS, WARRANTIES, YAKKI } from "@/lib/data";
import { TODAY, fmtDate, nextId, usd } from "@/lib/logic";
import { itemText, useSession, useStore } from "@/lib/store";
import { Badge, Icon, ItemThumb, Modal } from "./ui";

const ITEM_STATUS = {
  draft: ["下書き", "gray"],
  listed: ["出品中", "green"],
  negotiating: ["商談中", "amber"],
  sold: ["売切", "dark"],
  suspended: ["出品停止", "red"],
};

export function ItemStatus({ status }) {
  const [t, tone] = ITEM_STATUS[status] || [status, "gray"];
  return <Badge tone={tone}>{t}</Badge>;
}

export function ItemTable({ items, mode, basePath }) {
  const { state, dispatch } = useStore();
  const { staff, admin } = useSession();
  const router = useRouter();
  const [suspend, setSuspend] = useState(null);
  const [reason, setReason] = useState("禁止品の疑い");
  const canPublish = mode === "seller" ? staff?.role !== "staff" : true;
  const canModerate = mode === "admin" && ["super", "admin"].includes(admin?.role);

  const duplicate = (it) => {
    const id = nextId("RM-", state.items);
    dispatch({
      type: "saveItem",
      item: { ...it, id, status: "draft", reserved: 0, views: 0, createdAt: TODAY, tags: [], featured: false, i18n: Object.fromEntries(Object.entries(it.i18n).map(([k, v]) => [k, { ...v, name: `${v.name}（コピー）` }])) },
      toast: `${id} として複製しました（下書き）`,
    });
    router.push(`${basePath}/${id}`);
  };

  return (
    <div className="card card-tight">
      <div className="table-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>商品</th>
              {mode === "admin" ? <th>販売者</th> : null}
              <th>価格</th>
              <th>在庫</th>
              <th>出荷国</th>
              <th>状態</th>
              <th>閲覧</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {items.map((it) => {
              const s = state.sellers.find((x) => x.id === it.sellerId);
              return (
                <tr key={it.id}>
                  <td>
                    <div className="row" style={{ flexWrap: "nowrap" }}>
                      <div style={{ width: 44, flex: "0 0 44px", borderRadius: 8, overflow: "hidden" }}>
                        <ItemThumb item={it} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div className="bold small">{itemText(it, "ja").name}</div>
                        <div className="xs sub">
                          {it.id}・{it.maker} {it.model}
                          {it.featured ? "・おすすめ" : ""}
                        </div>
                        {it.suspendReason ? <div className="xs" style={{ color: "#B91C1C" }}>停止理由：{it.suspendReason}</div> : null}
                      </div>
                    </div>
                  </td>
                  {mode === "admin" ? (
                    <td className="small">
                      {s?.name}
                      {s?.isAG ? <Badge tone="blue">A&amp;G</Badge> : null}
                    </td>
                  ) : null}
                  <td className="num">{usd(it.price)}</td>
                  <td className="num">
                    {it.stock - (it.reserved || 0)} / {it.stock}
                  </td>
                  <td className="small">{COUNTRIES[it.shipFrom]?.ja}</td>
                  <td>
                    <ItemStatus status={it.status} />
                  </td>
                  <td className="num small">{it.views}</td>
                  <td>
                    <div className="row" style={{ flexWrap: "nowrap", gap: 6 }}>
                      {mode === "seller" || (mode === "admin" && it.sellerId === "s0") ? (
                        <Link href={`${basePath}/${it.id}`} className="btn btn-ghost btn-sm">
                          編集
                        </Link>
                      ) : (
                        <Link href={`/items/${it.id}`} className="btn btn-ghost btn-sm" target="_blank">
                          表示
                        </Link>
                      )}
                      {mode === "seller" || (mode === "admin" && it.sellerId === "s0") ? (
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => duplicate(it)}>
                          複製
                        </button>
                      ) : null}
                      {canPublish && mode === "seller" && it.status === "draft" ? (
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => dispatch({ type: "itemStatus", id: it.id, status: "listed", label: "出品しました" })}>
                          出品
                        </button>
                      ) : null}
                      {canPublish && mode === "seller" && it.status === "listed" ? (
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "itemStatus", id: it.id, status: "draft", label: "取り下げました" })}>
                          取り下げ
                        </button>
                      ) : null}
                      {canModerate && ["listed", "negotiating"].includes(it.status) ? (
                        <>
                          <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "toggleFeatured", id: it.id })}>
                            {it.featured ? "おすすめ解除" : "おすすめ"}
                          </button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => setSuspend(it)}>
                            出品停止
                          </button>
                        </>
                      ) : null}
                      {canModerate && it.status === "suspended" ? (
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => dispatch({ type: "itemStatus", id: it.id, status: "listed", label: "出品を再開しました" })}>
                          再開
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
            {items.length === 0 ? (
              <tr>
                <td colSpan={8} className="empty">
                  商品がありません
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      {suspend ? (
        <Modal
          title={`出品停止：${suspend.id}`}
          onClose={() => setSuspend(null)}
          footer={
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                dispatch({ type: "itemStatus", id: suspend.id, status: "suspended", reason, label: "出品を停止しました（理由を販売者に通知）" });
                setSuspend(null);
              }}
            >
              停止する
            </button>
          }
        >
          <label className="field">
            停止理由（販売者に通知されます）
            <textarea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
          </label>
        </Modal>
      ) : null}
    </div>
  );
}

const BANNED = /(注射針|注射器|needle|syringe|医薬品|薬品|medicine|drug)/i;
const SUPPLY_GENRES = ["supply", "other"];

const blank = (sellerId, shipFrom) => ({
  id: "", sellerId, maker: "", model: "", year: "", month: "", genre: "", departments: [], condition: "", price: 0,
  stock: 1, reserved: 0, shipFrom, status: "draft", lang: "ja", tags: [], featured: false, video: false, warranty: "none",
  views: 0, createdAt: TODAY, accessories: "", maintenance: "", nameplate: false, yakki: null, notifyDate: null,
  i18n: { ja: { name: "", desc: "" } },
});

// 商品登録・編集（販売者管理と、A&G管理の「運営の出品」で共用）
export function ItemEditor({ itemId, sellerId, basePath }) {
  const { state, dispatch } = useStore();
  const { staff } = useSession();
  const router = useRouter();
  const seller = state.sellers.find((s) => s.id === sellerId);
  const existing = itemId !== "new" ? state.items.find((i) => i.id === itemId) : null;
  const [f, setF] = useState(() => {
    const base = existing || blank(sellerId, seller.country);
    const o = base.i18n[base.lang] || base.i18n.ja || Object.values(base.i18n)[0];
    return { ...base, name: o.name, desc: o.desc, price: base.price ? base.price / 100 : "", domestic: !!base.yakki };
  });
  const [ai, setAi] = useState([]);
  const [photos, setPhotos] = useState(existing ? 5 : 0);
  const [errors, setErrors] = useState([]);

  if (itemId !== "new" && !existing) return <div className="card empty">商品が見つかりません</div>;
  if (existing && existing.sellerId !== sellerId) return <div className="card empty">この商品は編集できません</div>;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const isMedical = f.genre && !SUPPLY_GENRES.includes(f.genre);
  const canPublish = staff?.role !== "staff" && seller.status === "approved";
  const cls = (k) => (ai.includes(k) ? "field ai" : "field");

  const runAi = () => {
    setPhotos(Math.max(photos, 3));
    setF({
      ...f, name: "超音波診断装置 Vivid iq", maker: "GE", model: "Vivid iq", year: 2020, genre: "us", departments: ["im", "chk"],
      condition: "good", nameplate: true,
      desc: "ポータブル型の心臓・腹部用超音波診断装置です。画像・プローブとも正常に動作しています。外装に小傷があります。動作確認の動画をご覧ください。",
    });
    setAi(["name", "maker", "model", "year", "genre", "departments", "desc"]);
    dispatch({ type: "toast", text: "AI出品アシスト：写真から入力しました（デモ。本番はClaude APIで推定）" });
  };

  const validate = (publish) => {
    const e = [];
    if (!f.name) e.push("商品名");
    if (!f.maker) e.push("メーカー");
    if (!f.model) e.push("型式");
    if (!f.genre) e.push("機器ジャンル");
    if (!f.condition) e.push("状態");
    if (!Number(f.price)) e.push("価格");
    if (!Number(f.stock)) e.push("在庫数");
    if (!f.desc) e.push("説明");
    if (publish) {
      if (photos < 1) e.push("写真（1枚以上）");
      if (isMedical && !f.nameplate) e.push("銘板の写真（医療機器は必須）");
      if (f.domestic) {
        if (!f.yakki) e.push("薬機法の区分");
        else if (!seller.yakki.includes(f.yakki)) e.push("この区分の販売業の許可・届出がありません");
        if (!f.notifyDate) e.push("製造販売業者への事前通知日");
      }
      if (BANNED.test(`${f.name} ${f.desc}`)) e.push("禁止品（薬品・使用済み単回使用品など）は出品できません");
    }
    setErrors(e);
    return e.length === 0;
  };

  const save = (publish) => {
    if (!validate(publish)) return;
    const id = existing?.id || nextId("RM-", state.items);
    const lang = existing?.lang || (seller.country === "CN" ? "zh" : seller.country === "JP" ? "ja" : "en");
    const item = {
      ...(existing || blank(sellerId, f.shipFrom)),
      id, maker: f.maker, model: f.model, year: f.year ? Number(f.year) : null, month: f.month ? Number(f.month) : null,
      genre: f.genre, departments: f.departments, condition: f.condition, price: Math.round(Number(f.price) * 100),
      prevPrice: existing && Math.round(Number(f.price) * 100) < existing.price ? existing.price : existing?.prevPrice || null,
      stock: Number(f.stock), shipFrom: f.shipFrom, warranty: f.warranty, accessories: f.accessories, maintenance: f.maintenance,
      nameplate: f.nameplate, video: f.video, yakki: f.domestic ? f.yakki : null, notifyDate: f.domestic ? f.notifyDate : null,
      lang, i18n: { ...(existing?.i18n || {}), [lang]: { name: f.name, desc: f.desc } },
      status: publish ? "listed" : existing?.status || "draft",
    };
    if (existing && item.price < existing.price && !item.tags.includes("down")) item.tags = [...item.tags, "down"];
    dispatch({ type: "saveItem", item, toast: publish ? `${id} を出品しました` : `${id} を下書き保存しました` });
    router.push(basePath);
  };

  return (
    <div className="stack-lg">
      <div className="page-head">
        <div>
          <Link href={basePath} className="small">
            ← 商品一覧
          </Link>
          <h1>{existing ? `商品の編集　${existing.id}` : "商品を登録"}</h1>
          {existing ? <p>状態：{ITEM_STATUS[existing.status]?.[0]}</p> : null}
        </div>
        <div className="row">
          <button type="button" className="btn btn-ghost" onClick={() => save(false)}>
            下書き保存
          </button>
          {canPublish ? (
            <button type="button" className="btn btn-primary" onClick={() => save(true)}>
              {existing?.status === "listed" ? "保存して公開" : "出品する"}
            </button>
          ) : null}
        </div>
      </div>

      {errors.length ? (
        <div className="notice notice-red">
          <strong>確認してください：</strong>
          {errors.join("、")}
        </div>
      ) : null}

      <div className="notice notice-blue row-between">
        <span>
          <Icon name="sparkle" size={14} /> <strong>AI出品アシスト</strong>
          ：写真を入れると、メーカー・型式・ジャンル・診療科目を推定して入力し、説明文の下書きを作ります。
          {ai.length ? "黄色の項目を確認してください。" : ""}
        </span>
        <button type="button" className="btn btn-outline btn-sm" onClick={runAi}>
          {ai.length ? "もう一度読み取る" : "写真から入力する"}
        </button>
      </div>

      <div className="card stack">
        <h2>写真・動画</h2>
        <div className="photo-grid">
          {Array.from({ length: Math.min(10, photos + 1) }, (_, i) => i).map((i) =>
            i < photos ? (
              <div key={i} className="photo-slot" style={{ borderStyle: "solid", padding: 0 }}>
                <ItemThumb item={{ id: `p${i}`, genre: f.genre || "other" }} label={i === 0 ? "メイン" : `写真${i + 1}`} />
              </div>
            ) : (
              <button key={i} type="button" className="photo-slot" onClick={() => setPhotos(photos + 1)}>
                ＋ 追加
                <br />
                （最大10枚）
              </button>
            ),
          )}
        </div>
        <div className="form-grid">
          <label className="check">
            <input type="checkbox" checked={f.nameplate} onChange={set("nameplate")} />
            銘板の写真を追加済み（メーカー・型式・製造番号のラベル）{isMedical ? <span style={{ color: "#DC2626" }}>＊医療機器は必須</span> : null}
          </label>
          <label className="check">
            <input type="checkbox" checked={f.video} onChange={set("video")} />
            動作動画あり（100MBまで、またはYouTube等のURL）
          </label>
        </div>
      </div>

      <div className="card stack">
        <h2>商品の情報</h2>
        <div className="form-grid">
          <label className={`${cls("name")} full`}>
            <span>
              商品名<span className="req">*</span>
            </span>
            <input type="text" value={f.name} onChange={set("name")} />
          </label>
          <label className={cls("maker")}>
            <span>
              メーカー<span className="req">*</span>
            </span>
            <input type="text" value={f.maker} onChange={set("maker")} />
          </label>
          <label className={cls("model")}>
            <span>
              型式<span className="req">*</span>
            </span>
            <input type="text" value={f.model} onChange={set("model")} />
          </label>
          <label className={cls("year")}>
            製造年
            <input type="number" value={f.year || ""} onChange={set("year")} min="1980" max="2027" />
          </label>
          <label className="field">
            製造月（任意）
            <input type="number" value={f.month || ""} onChange={set("month")} min="1" max="12" />
          </label>
          <label className={cls("genre")}>
            <span>
              機器ジャンル<span className="req">*</span>
            </span>
            <select value={f.genre} onChange={set("genre")}>
              <option value="">選択してください</option>
              {GENRES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.ja}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>
              状態ランク<span className="req">*</span>
            </span>
            <select value={f.condition} onChange={set("condition")}>
              <option value="">選択してください</option>
              {CONDITIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.ja}
                </option>
              ))}
            </select>
          </label>
          <div className={`${cls("departments")} full`}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>診療科目（複数可）</span>
            <div className="chips" style={{ marginTop: 6 }}>
              {DEPARTMENTS.map((d) => {
                const on = f.departments.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    className={on ? "chip on" : "chip"}
                    aria-pressed={on}
                    onClick={() => setF({ ...f, departments: on ? f.departments.filter((x) => x !== d.id) : [...f.departments, d.id] })}
                  >
                    {d.ja}
                  </button>
                );
              })}
            </div>
          </div>
          <label className="field">
            <span>
              価格（USD）<span className="req">*</span>
            </span>
            <input type="number" value={f.price} onChange={set("price")} min="0" step="1" />
          </label>
          <label className="field">
            <span>
              在庫数<span className="req">*</span>
            </span>
            <input type="number" value={f.stock} onChange={set("stock")} min="1" />
          </label>
          <label className="field">
            <span>
              出荷国<span className="req">*</span>
            </span>
            <select value={f.shipFrom} onChange={set("shipFrom")}>
              {Object.entries(COUNTRIES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.ja}
                </option>
              ))}
            </select>
            <span className="hint">販売者の所在国と違ってもかまいません</span>
          </label>
          <label className="field">
            販売者保証
            <select value={f.warranty} onChange={set("warranty")}>
              {WARRANTIES.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.ja}
                </option>
              ))}
            </select>
            <span className="hint">保証は販売者の責任で、A&amp;Gは関与しません</span>
          </label>
          <label className="field full">
            付属品
            <input type="text" value={f.accessories} onChange={set("accessories")} />
          </label>
          <label className={`${cls("desc")} full`}>
            <span>
              説明<span className="req">*</span>（閲覧者の言語へ自動翻訳されます）
            </span>
            <textarea rows={5} value={f.desc} onChange={set("desc")} />
          </label>
          <label className="field full">
            動作確認・保守履歴
            <textarea rows={2} value={f.maintenance} onChange={set("maintenance")} />
          </label>
        </div>
      </div>

      {seller.country === "JP" ? (
        <div className="card stack">
          <h2>日本国内へ販売する場合（薬機法）</h2>
          <label className="check">
            <input type="checkbox" checked={f.domestic} onChange={set("domestic")} />
            日本国内の購入者にも販売する
          </label>
          {f.domestic ? (
            <div className="form-grid">
              <label className="field">
                <span>
                  医療機器の区分<span className="req">*</span>
                </span>
                <select value={f.yakki || ""} onChange={set("yakki")}>
                  <option value="">選択してください</option>
                  {YAKKI.map((y) => (
                    <option key={y.id} value={y.id} disabled={!seller.yakki.includes(y.id)}>
                      {y.ja}
                      {seller.yakki.includes(y.id) ? "" : "（許可・届出なし）"}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>
                  製造販売業者への事前通知日<span className="req">*</span>
                </span>
                <input type="date" value={f.notifyDate || ""} onChange={set("notifyDate")} />
              </label>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="xs sub">
        原文の言語：{LANGS.find((l) => l.id === (existing?.lang || "ja"))?.label}・登録日 {fmtDate(f.createdAt)}
      </div>
    </div>
  );
}
