"use client";

import { Forbidden, PageHead } from "@/components/shell";
import { Badge } from "@/components/ui";
import { REPORT_REASONS } from "@/lib/data";
import { fmtDate } from "@/lib/logic";
import { useSession, useStore } from "@/lib/store";

export default function Blocks() {
  const { state, dispatch } = useStore();
  const { seller, staff } = useSession();
  if (staff.role === "staff") return <Forbidden />;
  const myReports = state.reports.filter((r) => r.reporter.includes(seller.name));
  const blocked = state.buyers.filter((b) => state.blocks.includes(b.id));
  return (
    <>
      <PageHead title="通報・ブロック" desc="ブロックした購入者からの購入申請・メッセージは受け付けません。" />
      <div className="card stack">
        <h2>ブロック中の購入者</h2>
        {blocked.length ? (
          blocked.map((b) => (
            <div key={b.id} className="row-between">
              <span>{b.company || b.name}</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "toggleBlock", id: b.id })}>
                解除
              </button>
            </div>
          ))
        ) : (
          <div className="small sub">ブロックしている購入者はいません</div>
        )}
      </div>
      <div className="card stack">
        <h2>送った通報</h2>
        {myReports.map((r) => (
          <div key={r.id} className="row-between small">
            <span>
              {r.id}・{REPORT_REASONS.find((x) => x.id === r.reason)?.ja}・{r.text}
            </span>
            <span className="row">
              <span className="sub">{fmtDate(r.at)}</span>
              <Badge tone={r.status === "done" ? "green" : "amber"}>{r.status === "done" ? "完了" : r.status === "in_progress" ? "対応中" : "未対応"}</Badge>
            </span>
          </div>
        ))}
        {myReports.length === 0 ? <div className="small sub">ありません</div> : null}
      </div>
    </>
  );
}
