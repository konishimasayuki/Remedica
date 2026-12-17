"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Forbidden, PageHead } from "@/components/shell";
import { Badge, Modal, Tabs } from "@/components/ui";
import { COUNTRIES, YAKKI } from "@/lib/data";
import { fmtDate } from "@/lib/logic";
import { useSession, useStore } from "@/lib/store";

const ST = { pending: ["審査待ち", "amber"], approved: ["承認済み", "green"], rejected: ["差し戻し", "red"], suspended: ["停止中", "red"] };

function SellerModal({ seller, onClose }) {
  const { state, dispatch } = useStore();
  const [reason, setReason] = useState("");
  const [fee, setFee] = useState(seller.feeRate);
  const [feeNote, setFeeNote] = useState(seller.feeNote || "");
  const active = state.deals.filter((d) => d.sellerId === seller.id && !["reviewed", "paid_out", "cancelled"].includes(d.status));
  const docs = seller.type === "corp" ? ["登記簿（または営業許可証）", "代表者の本人確認書類"] : ["開業届（または同等の書類）", "本人確認書類"];
  const act = (status, label) => {
    dispatch({ type: "sellerStatus", id: seller.id, status, label, reason });
    onClose();
  };
  return (
    <Modal title={seller.name} onClose={onClose}>
      <div className="stack">
        <div className="row">
          <Badge tone={ST[seller.status][1]}>{ST[seller.status][0]}</Badge>
          {seller.isAG ? <Badge tone="blue">A&amp;G自身</Badge> : null}
        </div>
        <dl className="kv small">
          <dt>英語名</dt>
          <dd>{seller.nameEn}</dd>
          <dt>所在国・住所</dt>
          <dd>
            {COUNTRIES[seller.country].ja}・{seller.address}
          </dd>
          <dt>種別</dt>
          <dd>{seller.type === "corp" ? "法人" : "個人事業主"}</dd>
          <dt>設立・従業員</dt>
          <dd>
            {seller.founded}年・{seller.employees}名
          </dd>
          <dt>事業内容</dt>
          <dd>{seller.business}</dd>
          <dt>振込口座</dt>
          <dd>{seller.bank}</dd>
          <dt>薬機法の許可</dt>
          <dd>{seller.yakki.length ? seller.yakki.map((y) => YAKKI.find((x) => x.id === y)?.ja).join("、") : "—"}</dd>
          <dt>登録日</dt>
          <dd>{fmtDate(seller.registeredAt)}</dd>
        </dl>
        <div className="stack-sm">
          <div className="small bold">提出書類</div>
          {docs.map((d) => (
            <button key={d} type="button" className="btn btn-ghost btn-sm" style={{ justifyContent: "flex-start" }} onClick={() => dispatch({ type: "toast", text: "書類を開く（Supabase Storage接続後）" })}>
              📄 {d}
            </button>
          ))}
        </div>
        <label className="check">
          <input type="checkbox" checked={seller.interviewed} onChange={(e) => dispatch({ type: "sellerPatch", id: seller.id, patch: { interviewed: e.target.checked }, log: `${seller.name} の面談済みバッジを${e.target.checked ? "付与" : "解除"}` })} />
          オンライン面談済みバッジ
        </label>
        <div className="row" style={{ alignItems: "flex-end" }}>
          <label className="field" style={{ width: 110 }}>
            手数料率（%）
            <input type="number" value={fee} onChange={(e) => setFee(e.target.value)} min="0" max="20" step="0.5" />
          </label>
          <label className="field" style={{ flex: 1 }}>
            適用期間・メモ
            <input type="text" value={feeNote} onChange={(e) => setFeeNote(e.target.value)} placeholder="例：最初の3か月0%（〜2027/03/31）" />
          </label>
          <button type="button" className="btn btn-ghost" onClick={() => dispatch({ type: "sellerPatch", id: seller.id, patch: { feeRate: Number(fee), feeNote }, log: `${seller.name} の手数料率を ${fee}% に設定`, toast: "手数料率を保存しました" })}>
            保存
          </button>
        </div>
        <label className="field">
          理由（差し戻し・停止の場合）
          <textarea rows={2} value={reason} onChange={(e) => setReason(e.target.value)} />
        </label>
        {seller.status === "approved" && active.length ? (
          <div className="notice notice-warn xs">進行中の取引が{active.length}件あります。停止後、取引ごとに続行・キャンセル・支払い保留を選んでください（取引詳細から操作）。</div>
        ) : null}
        <div className="row">
          {seller.status === "pending" || seller.status === "rejected" ? (
            <>
              <button type="button" className="btn btn-primary" onClick={() => act("approved", "承認しました")}>
                承認する
              </button>
              <button type="button" className="btn btn-danger" disabled={!reason} onClick={() => act("rejected", "差し戻しました")}>
                差し戻す
              </button>
            </>
          ) : null}
          {seller.status === "approved" && !seller.isAG ? (
            <button type="button" className="btn btn-danger" onClick={() => act("suspended", "停止しました（商品はすべて非公開）")}>
              アカウント停止
            </button>
          ) : null}
          {seller.status === "suspended" ? (
            <button type="button" className="btn btn-outline" onClick={() => act("approved", "再開しました")}>
              再開する
            </button>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}

function Inner() {
  const { state } = useStore();
  const { admin } = useSession();
  const sp = useSearchParams();
  const router = useRouter();
  const tab = sp.get("tab") || "all";
  const openId = sp.get("id");
  if (!["super", "admin"].includes(admin.role)) return <Forbidden />;
  const list = tab === "all" ? state.sellers : state.sellers.filter((s) => s.status === tab);
  const c = (s) => state.sellers.filter((x) => x.status === s).length;
  const open = state.sellers.find((s) => s.id === openId);
  const go = (p) => {
    const q = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(p)) v ? q.set(k, v) : q.delete(k);
    router.replace(`/admin/sellers?${q}`);
  };
  return (
    <>
      <PageHead title="販売者・審査" desc="提出書類を確認して承認・差し戻し。目標は2営業日以内。" />
      <Tabs
        value={tab}
        onChange={(v) => go({ tab: v })}
        tabs={[
          { id: "all", label: "すべて", count: state.sellers.length },
          { id: "pending", label: "審査待ち", count: c("pending") },
          { id: "approved", label: "承認済み", count: c("approved") },
          { id: "suspended", label: "停止中", count: c("suspended") },
          { id: "rejected", label: "差し戻し", count: c("rejected") },
        ]}
      />
      <div className="card card-tight table-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>販売者</th>
              <th>国</th>
              <th>種別</th>
              <th>手数料</th>
              <th>評価</th>
              <th>状態</th>
              <th>登録日</th>
            </tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.id} className="clickable" onClick={() => go({ id: s.id })}>
                <td>
                  <div className="bold small">{s.name}</div>
                  <div className="xs sub">
                    {s.nameEn}
                    {s.interviewed ? "・面談済み" : ""}
                    {s.isAG ? "・A&G自身" : ""}
                  </div>
                </td>
                <td>{COUNTRIES[s.country].ja}</td>
                <td className="small">{s.type === "corp" ? "法人" : "個人事業主"}</td>
                <td className="num">{s.feeRate}%</td>
                <td className="small">
                  良{s.ratings.good}・普{s.ratings.normal}・悪{s.ratings.bad}
                </td>
                <td>
                  <Badge tone={ST[s.status][1]}>{ST[s.status][0]}</Badge>
                </td>
                <td className="small">{fmtDate(s.registeredAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {open ? <SellerModal key={open.id + open.status} seller={open} onClose={() => go({ id: null })} /> : null}
    </>
  );
}

export default function AdminSellers() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
