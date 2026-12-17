"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon, Logo } from "./ui";

// 販売者管理・A&G管理の共通レイアウト（左メニュー＋上部バー）
export function ManageShell({ dark = false, sub, home, nav, user, onLogout, children }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  // 画面が変わったらスマホのメニューを閉じる
  // biome-ignore lint/correctness/useExhaustiveDependencies: path の変化をきっかけに閉じる
  useEffect(() => {
    setOpen(false);
  }, [path]);

  const isOn = (href) => (href === home ? path === home : path.startsWith(href));

  return (
    <div className="m-shell">
      <aside className={`m-side${dark ? " dark" : ""}${open ? " open" : ""}`}>
        <div style={{ padding: "4px 6px" }}>
          <Logo href={home} sub={sub} inverse={dark} />
        </div>
        <nav aria-label={sub}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={isOn(n.href) ? "on" : ""}>
              <span>{n.label}</span>
              {n.count ? <span className="count">{n.count}</span> : null}
            </Link>
          ))}
        </nav>
        <div style={{ marginTop: "auto", fontSize: 12, padding: "0 8px", opacity: 0.8 }}>
          <Link href="/" style={{ color: "inherit" }}>
            購入者アプリを見る →
          </Link>
        </div>
      </aside>
      <div className="m-main">
        <div className="m-top">
          <div className="row" style={{ gap: 6 }}>
            <button type="button" className="btn-icon m-menu-btn" aria-label="メニュー" onClick={() => setOpen(true)}>
              <Icon name="menu" />
            </button>
            <span className="small sub">{user}</span>
          </div>
          <div className="row" style={{ gap: 6 }}>
            <span className="badge b-amber">デモ版</span>
            <select className="lang-select" aria-label="言語" defaultValue="ja" onChange={() => null}>
              <option value="ja">日本語</option>
              <option value="en">English</option>
              <option value="zh">简体中文</option>
            </select>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onLogout}>
              ログアウト
            </button>
          </div>
        </div>
        <div className="m-body">{children}</div>
      </div>
    </div>
  );
}

export function PageHead({ title, desc, children }) {
  return (
    <div className="page-head">
      <div>
        <h1>{title}</h1>
        {desc ? <p>{desc}</p> : null}
      </div>
      {children ? <div className="row">{children}</div> : null}
    </div>
  );
}

export function Forbidden({ text = "この画面を見る権限がありません" }) {
  return <div className="card empty">{text}</div>;
}
