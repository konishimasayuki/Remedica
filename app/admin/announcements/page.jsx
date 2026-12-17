"use client";

import { useState } from "react";
import { Forbidden, PageHead } from "@/components/shell";
import { Badge } from "@/components/ui";
import { fmtDate } from "@/lib/logic";
import { useSession, useStore } from "@/lib/store";

const TG = { all: "全員", buyer: "購入者", seller: "販売者" };

export default function Announcements() {
  const { state, dispatch } = useStore();
  const { admin } = useSession();
  const [f, setF] = useState({ target: "all", title: "", body: "" });
  if (!["super", "admin"].includes(admin.role)) return <Forbidden />;
  return (
    <>
      <PageHead title="お知らせ配信" desc="各アプリのお知らせ一覧とメール（iOSはプッシュ通知も）で届けます。本文は各言語へ自動翻訳します。" />
      <div className="card stack">
        <div className="row">
          {Object.entries(TG).map(([k, v]) => (
            <label key={k} className="radio">
              <input type="radio" checked={f.target === k} onChange={() => setF({ ...f, target: k })} />
              {v}
            </label>
          ))}
        </div>
        <label className="field">
          タイトル
          <input type="text" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
        </label>
        <label className="field">
          本文
          <textarea rows={4} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} />
        </label>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!f.title || !f.body}
          onClick={() => {
            dispatch({ type: "announce", ...f });
            setF({ target: "all", title: "", body: "" });
          }}
        >
          配信する
        </button>
      </div>
      <div className="card stack">
        <h2>配信履歴</h2>
        {state.announcements.map((n) => (
          <div key={n.id} className="row-between small" style={{ borderTop: "1px solid #E2E8F0", paddingTop: 8 }}>
            <div>
              <Badge tone="blue">{TG[n.target]}</Badge> <strong>{n.title}</strong>
              <div className="sub">{n.body}</div>
            </div>
            <span className="sub">{fmtDate(n.at)}</span>
          </div>
        ))}
      </div>
    </>
  );
}
