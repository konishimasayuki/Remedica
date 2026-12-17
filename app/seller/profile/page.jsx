"use client";

import Link from "next/link";
import { useState } from "react";
import { Forbidden, PageHead } from "@/components/shell";
import { COUNTRIES, LANGS } from "@/lib/data";
import { useSession, useStore } from "@/lib/store";

export default function Profile() {
  const { dispatch } = useStore();
  const { seller, staff } = useSession();
  const [f, setF] = useState(seller);
  if (staff.role !== "owner") return <Forbidden />;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  return (
    <>
      <PageHead title="会社情報・販売者ページ" desc="購入者が信頼できるよう、会社の情報は販売者ページにすべて公開されます。">
        <Link href={`/shops/${seller.id}`} target="_blank" className="btn btn-ghost">
          販売者ページを見る
        </Link>
      </PageHead>
      <div className="card stack">
        <h2>休業モード</h2>
        <label className="check">
          <input type="checkbox" checked={!!f.vacation} onChange={set("vacation")} />
          休業中にする（全商品に「休業中」を表示し、購入申請を止めます。進行中の取引は続きます）
        </label>
        {f.vacation ? (
          <label className="field" style={{ maxWidth: 260 }}>
            休業の終了日
            <input type="date" value={f.vacationUntil || ""} onChange={set("vacationUntil")} />
          </label>
        ) : null}
      </div>
      <div className="card stack">
        <h2>会社情報</h2>
        <div className="form-grid">
          <label className="field">
            会社名
            <input type="text" value={f.name} onChange={set("name")} />
          </label>
          <label className="field">
            会社名（英語）
            <input type="text" value={f.nameEn} onChange={set("nameEn")} />
          </label>
          <label className="field">
            所在国
            <select value={f.country} onChange={set("country")}>
              {Object.entries(COUNTRIES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.ja}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            住所
            <input type="text" value={f.address} onChange={set("address")} />
          </label>
          <label className="field">
            設立年
            <input type="number" value={f.founded} onChange={set("founded")} />
          </label>
          <label className="field">
            従業員数
            <input type="number" value={f.employees} onChange={set("employees")} />
          </label>
          <label className="field full">
            事業内容・会社紹介
            <textarea rows={3} value={f.business} onChange={set("business")} />
          </label>
          <div className="field full">
            <span style={{ fontSize: 13, fontWeight: 600 }}>対応言語</span>
            <div className="chips">
              {LANGS.map((l) => {
                const on = f.langs.includes(l.id);
                return (
                  <button key={l.id} type="button" className={on ? "chip on" : "chip"} onClick={() => setF({ ...f, langs: on ? f.langs.filter((x) => x !== l.id) : [...f.langs, l.id] })}>
                    {l.label}
                  </button>
                );
              })}
            </div>
          </div>
          <label className="field full">
            振込先口座（USDを受け取れる口座）
            <input type="text" value={f.bank} onChange={set("bank")} />
            <span className="hint">変更するとA&amp;Gの確認が入ります</span>
          </label>
        </div>
        <div className="photo-grid">
          {["ロゴ", "会社外観", "倉庫", "＋追加"].map((p) => (
            <div key={p} className="photo-slot">
              {p}
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "sellerPatch", id: seller.id, patch: f, log: "会社情報を更新", toast: "保存しました" })}>
          保存
        </button>
      </div>
    </>
  );
}
