"use client";

import Link from "next/link";
import { useState } from "react";
import { COUNTRIES, LANGS } from "@/lib/data";
import { Logo } from "./ui";

// 共通の登録・ログイン・パスワード再設定（デモ）
// 本番：/api/{app}/auth/start → メールの登録用URL（24時間・1回限り）→ /complete
export function AuthCard({ mode, app, title, sub, onLogin, demoAccounts = [], links = {}, t = (k) => k, extraSignup }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [sent, setSent] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [err, setErr] = useState("");

  const header = (
    <div className="stack-sm" style={{ alignItems: "center", textAlign: "center", marginBottom: 8 }}>
      <Logo href={app === "buyer" ? "/" : `/${app}`} sub={sub} />
      <h1 style={{ fontSize: 20, marginTop: 8 }}>{title}</h1>
    </div>
  );

  if (mode === "login") {
    return (
      <div className="card login-card stack">
        {header}
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            const acc = demoAccounts.find((a) => a.email === email.trim());
            if (!acc) return setErr("メールアドレスまたはパスワードが違います（デモでは下のTESTアカウントを使ってください）");
            onLogin(acc.id);
          }}
        >
          <label className="field">
            {t("email")}
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          </label>
          <label className="field">
            {t("password")}
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
          </label>
          {err ? <div className="notice notice-red xs">{err}</div> : null}
          <button type="submit" className="btn btn-primary btn-block">
            {t("login")}
          </button>
        </form>
        <div className="row-between small">
          {links.reset ? <Link href={links.reset}>{t("forgot")}</Link> : <span />}
          {links.signup ? <Link href={links.signup}>{t("signup")}</Link> : null}
        </div>
        {demoAccounts.length ? (
          <div className="stack-sm" style={{ borderTop: "1px solid #E2E8F0", paddingTop: 12 }}>
            <div className="xs sub bold">TESTアカウントでログイン（デモ）</div>
            {demoAccounts.map((a) => (
              <button key={a.id} type="button" className="btn btn-ghost btn-sm" style={{ justifyContent: "space-between", flexWrap: "wrap", whiteSpace: "normal", textAlign: "start", padding: "6px 12px", gap: 2 }} onClick={() => onLogin(a.id)}>
                <span>{a.label}</span>
                <span className="xs sub">{a.email}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  if (mode === "reset") {
    return (
      <div className="card login-card stack">
        {header}
        {sent ? (
          <div className="notice notice-green">再設定用URLをメールで送りました（デモ）。24時間有効・1回限りです。</div>
        ) : (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label className="field">
              {t("email")}
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
            <button type="submit" className="btn btn-primary btn-block">
              再設定用URLを送る / Send reset link
            </button>
          </form>
        )}
        {links.login ? <Link href={links.login} className="small">← {t("login")}</Link> : null}
      </div>
    );
  }

  // signup
  return (
    <div className="card login-card stack">
      {header}
      {!sent ? (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label className="field">
            {t("email")}
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <button type="submit" className="btn btn-primary btn-block">
            {t("send_link")}
          </button>
          <div className="xs sub">登録用URLは24時間有効・1回限りです。</div>
        </form>
      ) : !completing ? (
        <div className="stack">
          <div className="notice notice-green">
            {t("link_sent")}：{email}
          </div>
          <button type="button" className="btn btn-outline" onClick={() => setCompleting(true)}>
            （デモ）メールのURLを開いたことにする
          </button>
        </div>
      ) : (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            onLogin(demoAccounts[0]?.id, true);
          }}
        >
          <label className="field">
            氏名 / Name
            <input type="text" required />
          </label>
          <label className="field">
            {t("password")}
            <input type="password" required minLength={8} />
          </label>
          <label className="field">
            国 / Country
            <select defaultValue="JP">
              {Object.entries(COUNTRIES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.ja} / {v.en}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            言語 / Language
            <select defaultValue="ja">
              {LANGS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          {extraSignup}
          <button type="submit" className="btn btn-primary btn-block">
            登録を完了する / Complete
          </button>
          <div className="xs sub">デモではTESTアカウントでログインした状態になります。</div>
        </form>
      )}
      {links.login ? (
        <Link href={links.login} className="small">
          ← {t("login")}
        </Link>
      ) : null}
    </div>
  );
}
