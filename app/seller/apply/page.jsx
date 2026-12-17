"use client";

import { useState } from "react";
import { Forbidden, PageHead } from "@/components/shell";
import { Badge } from "@/components/ui";
import { useSession, useStore } from "@/lib/store";

const ST = { pending: ["審査中（目標2営業日以内）", "amber"], approved: ["承認済み", "green"], rejected: ["差し戻し", "red"], suspended: ["停止中", "red"] };

export default function Apply() {
  const { dispatch } = useStore();
  const { seller, staff } = useSession();
  const [type, setType] = useState(seller.type);
  const [files, setFiles] = useState({});
  if (staff.role !== "owner") return <Forbidden />;
  const docs = type === "corp" ? ["登記簿（海外は営業許可証など同等の書類）", "代表者の本人確認書類"] : ["開業届（海外は同等の書類）", "本人確認書類"];
  const [label, tone] = ST[seller.status] || ["—", "gray"];
  return (
    <>
      <PageHead title="審査書類" desc="A&Gが書類を確認して承認または差し戻します。">
        <Badge tone={tone}>{label}</Badge>
      </PageHead>
      {seller.rejectReason ? <div className="notice notice-red">差し戻し理由：{seller.rejectReason}</div> : null}
      <div className="card stack">
        <div className="row">
          <label className="radio">
            <input type="radio" checked={type === "corp"} onChange={() => setType("corp")} /> 法人
          </label>
          <label className="radio">
            <input type="radio" checked={type === "sole"} onChange={() => setType("sole")} /> 個人事業主
          </label>
        </div>
        {docs.map((d) => (
          <div key={d} className="row-between card" style={{ padding: 12 }}>
            <span className="small bold">{d}</span>
            {files[d] || seller.status === "approved" ? (
              <Badge tone="green">提出済み</Badge>
            ) : (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setFiles({ ...files, [d]: true })}>
                ファイルを選ぶ
              </button>
            )}
          </div>
        ))}
        <div className="small sub">振込先口座（USDを受け取れる口座）と会社情報は「会社情報・販売者ページ」で入力してください。</div>
        {seller.status !== "approved" ? (
          <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "sellerPatch", id: seller.id, patch: { status: "pending", type, rejectReason: null }, toast: "審査を申請しました" })}>
            審査を申請する
          </button>
        ) : null}
      </div>
    </>
  );
}
