"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { COUNTRIES, LANGS } from "@/lib/data";
import { useSession, useStore, useT } from "@/lib/store";

export default function SettingsPage() {
  const { dispatch } = useStore();
  const { t, L, lang } = useT();
  const { buyer } = useSession();
  const router = useRouter();
  const [form, setForm] = useState(buyer || {});
  const [confirmDel, setConfirmDel] = useState(false);

  useEffect(() => {
    if (!buyer) router.replace("/login?next=/settings");
  }, [buyer, router]);
  if (!buyer) return null;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="stack" style={{ maxWidth: 640, margin: "0 auto" }}>
      <Link href="/mypage" className="small">
        ← {t("nav_mypage")}
      </Link>
      <h1 style={{ fontSize: 20 }}>{t("settings")}</h1>
      <div className="card stack">
        <label className="field">
          {t("language")}
          <select value={lang} onChange={(e) => dispatch({ type: "lang", lang: e.target.value })}>
            {LANGS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          氏名 / Name
          <input type="text" value={form.name} onChange={set("name")} />
        </label>
        <label className="field">
          会社名 / Company
          <input type="text" value={form.company} onChange={set("company")} />
        </label>
        <label className="field">
          国 / Country
          <select value={form.country} onChange={set("country")}>
            {Object.entries(COUNTRIES).map(([k, v]) => (
              <option key={k} value={k}>
                {L(v)}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          {t("address")}
          <textarea rows={2} value={form.address} onChange={set("address")} />
        </label>
        <label className="field">
          電話 / Phone
          <input type="tel" value={form.phone} onChange={set("phone")} />
        </label>
        <div className="stack-sm" id="notify">
          <div className="small bold">{t("notifications")}</div>
          <label className="check">
            <input type="checkbox" defaultChecked /> メール / Email
          </label>
          <label className="check">
            <input type="checkbox" defaultChecked /> 値下げ通知 / Price drops
          </label>
          <label className="check">
            <input type="checkbox" defaultChecked /> フォロー中の販売者の新着 / New items from followed sellers
          </label>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "buyerPatch", id: buyer.id, patch: form })}>
          保存 / Save
        </button>
      </div>
      <div className="card stack">
        <h3>{t("delete_account")}</h3>
        <p className="small sub">進行中の取引がある場合は退会できません。/ You cannot delete your account while you have active deals.</p>
        {confirmDel ? (
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              dispatch({ type: "buyerLogout" });
              dispatch({ type: "toast", text: "退会しました（デモ）" });
              router.push("/");
            }}
          >
            本当に退会する / Confirm
          </button>
        ) : (
          <button type="button" className="btn btn-ghost" onClick={() => setConfirmDel(true)}>
            {t("delete_account")}
          </button>
        )}
      </div>
    </div>
  );
}
