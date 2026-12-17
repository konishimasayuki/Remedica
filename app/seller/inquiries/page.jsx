"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHead } from "@/components/shell";
import { Badge } from "@/components/ui";
import { COUNTRIES } from "@/lib/data";
import { itemText, useSession, useStore } from "@/lib/store";

export default function Inquiries() {
  const { state, dispatch } = useStore();
  const { seller } = useSession();
  const [drafts, setDrafts] = useState({});
  const list = state.inquiries.filter((q) => q.sellerId === seller.id);
  return (
    <>
      <PageHead title="問い合わせ" desc="購入前の質問です（商品×購入者ごと）。24時間以内の返信が応答率に反映されます。" />
      <div className="stack">
        {list.map((q) => {
          const it = state.items.find((i) => i.id === q.itemId);
          const b = state.buyers.find((x) => x.id === q.buyerId);
          return (
            <div key={q.id} className="card stack-sm">
              <div className="row-between">
                <div className="small">
                  <Link href={`/items/${it.id}`} target="_blank" className="bold">
                    {itemText(it, "ja").name}
                  </Link>
                  <span className="sub">
                    ｜{b.company || b.name}（{COUNTRIES[b.country].ja}）｜{q.at}
                  </span>
                </div>
                {q.replied ? <Badge tone="green">返信済み</Badge> : <Badge tone="red">未返信</Badge>}
              </div>
              <p>{q.tr?.ja || q.text}</p>
              {q.lang !== "ja" ? (
                <div className="xs sub">
                  {q.lang.toUpperCase()}から翻訳・原文：{q.text}
                </div>
              ) : null}
              {q.reply ? <div className="notice notice-blue small">返信：{q.reply}</div> : null}
              {!q.replied ? (
                <div className="row" style={{ flexWrap: "nowrap" }}>
                  <input type="text" value={drafts[q.id] || ""} onChange={(e) => setDrafts({ ...drafts, [q.id]: e.target.value })} placeholder="返信（購入者の言語に自動翻訳されます）" />
                  <button type="button" className="btn btn-primary" disabled={!drafts[q.id]} onClick={() => dispatch({ type: "replyInquiry", id: q.id, text: drafts[q.id] })}>
                    返信
                  </button>
                </div>
              ) : null}
            </div>
          );
        })}
        {list.length === 0 ? <div className="card empty">問い合わせはありません</div> : null}
      </div>
    </>
  );
}
