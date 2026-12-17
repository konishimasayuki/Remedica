"use client";

import { useState } from "react";
import { PageHead } from "@/components/shell";
import { Badge, Tabs } from "@/components/ui";
import { REPORT_REASONS } from "@/lib/data";
import { fmtDate } from "@/lib/logic";
import { useSession, useStore } from "@/lib/store";

const ST = { open: ["未対応", "red"], in_progress: ["対応中", "amber"], done: ["完了", "green"] };
const TT = { item: "商品", seller: "販売者", buyer: "購入者", message: "メッセージ" };

export default function AdminReports() {
  const { state, dispatch } = useStore();
  const { admin } = useSession();
  const [tab, setTab] = useState("open");
  const [memos, setMemos] = useState({});
  const canOp = ["super", "admin"].includes(admin.role);
  const list = tab === "all" ? state.reports : state.reports.filter((r) => r.status === tab);
  return (
    <>
      <PageHead title="通報" desc="購入者・販売者からの通報。対象への操作（出品停止・アカウント停止）は管理者以上が行います。" />
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "open", label: "未対応", count: state.reports.filter((r) => r.status === "open").length },
          { id: "in_progress", label: "対応中", count: state.reports.filter((r) => r.status === "in_progress").length },
          { id: "done", label: "完了" },
          { id: "all", label: "すべて" },
        ]}
      />
      <div className="stack">
        {list.map((r) => (
          <div key={r.id} className="card stack-sm">
            <div className="row-between">
              <div className="row small">
                <strong>{r.id}</strong>
                <Badge tone="gray">
                  {TT[r.targetType]} {r.targetId}
                </Badge>
                <Badge tone="red">{REPORT_REASONS.find((x) => x.id === r.reason)?.ja}</Badge>
                <span className="sub">{fmtDate(r.at)}</span>
              </div>
              <Badge tone={ST[r.status][1]}>{ST[r.status][0]}</Badge>
            </div>
            <div className="small">
              <span className="sub">通報者：</span>
              {r.reporter}
            </div>
            <p className="small">{r.text}</p>
            {r.memo ? <div className="notice notice-blue xs">対応メモ：{r.memo}</div> : null}
            <div className="row" style={{ flexWrap: "nowrap" }}>
              <input type="text" value={memos[r.id] || ""} onChange={(e) => setMemos({ ...memos, [r.id]: e.target.value })} placeholder="対応メモを追記" />
              <button type="button" className="btn btn-ghost btn-sm" disabled={!memos[r.id]} onClick={() => { dispatch({ type: "reportPatch", id: r.id, patch: { memo: r.memo ? `${r.memo}／${memos[r.id]}` : memos[r.id] } }); setMemos({ ...memos, [r.id]: "" }); }}>
                メモ
              </button>
            </div>
            {canOp ? (
              <div className="row">
                {["open", "in_progress", "done"].map((s) => (
                  <button key={s} type="button" className={r.status === s ? "btn btn-dark btn-sm" : "btn btn-ghost btn-sm"} onClick={() => dispatch({ type: "reportPatch", id: r.id, patch: { status: s } })}>
                    {ST[s][0]}
                  </button>
                ))}
                {r.targetType === "item" && state.items.find((i) => i.id === r.targetId)?.status !== "suspended" ? (
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => dispatch({ type: "itemStatus", id: r.targetId, status: "suspended", reason: REPORT_REASONS.find((x) => x.id === r.reason)?.ja, label: "商品を出品停止にしました" })}>
                    商品を出品停止
                  </button>
                ) : null}
                {r.targetType === "seller" && state.sellers.find((s) => s.id === r.targetId)?.status === "approved" ? (
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => dispatch({ type: "sellerStatus", id: r.targetId, status: "suspended", label: "販売者を停止しました" })}>
                    販売者を停止
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        ))}
        {list.length === 0 ? <div className="card empty">通報はありません</div> : null}
      </div>
    </>
  );
}
