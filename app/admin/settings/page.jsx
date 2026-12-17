"use client";

import { useState } from "react";
import { Forbidden, PageHead } from "@/components/shell";
import { DEPARTMENTS, GENRES } from "@/lib/data";
import { useSession, useStore } from "@/lib/store";

export default function AdminSettings() {
  const { state, dispatch } = useStore();
  const { admin } = useSession();
  const [s, setS] = useState({ ...state.settings, payoutTransferFee: state.settings.payoutTransferFee / 100 });
  if (admin.role !== "super") return <Forbidden />;
  const num = (k) => (e) => setS({ ...s, [k]: Number(e.target.value) });
  const bank = (k) => (e) => setS({ ...s, agBank: { ...s.agBank, [k]: e.target.value } });
  return (
    <>
      <PageHead title="設定" />
      <div className="card stack">
        <h2>手数料・期限</h2>
        <div className="form-grid">
          <label className="field">
            標準の手数料率（%）
            <input type="number" value={s.defaultFeeRate} onChange={num("defaultFeeRate")} />
          </label>
          <label className="field">
            販売者への振込手数料（USD・支払額から差引）
            <input type="number" value={s.payoutTransferFee} onChange={num("payoutTransferFee")} />
          </label>
          <label className="field">
            見積回答の期限（購入申請から・日）
            <input type="number" value={s.respondDays} onChange={num("respondDays")} />
          </label>
          <label className="field">
            見積もりの有効期限（日）
            <input type="number" value={s.quoteValidDays} onChange={num("quoteValidDays")} />
          </label>
          <label className="field">
            振込期限（請求書発行から・日）
            <input type="number" value={s.payDays} onChange={num("payDays")} />
          </label>
          <label className="field">
            自動確定（発送通知から・日）
            <input type="number" value={s.autoCompleteDays} onChange={num("autoCompleteDays")} />
          </label>
          <label className="field">
            トラブル時の保留期間（日）
            <input type="number" value={s.disputeHoldDays} onChange={num("disputeHoldDays")} />
          </label>
        </div>
      </div>
      <div className="card stack">
        <h2>A&amp;Gの振込先（請求書に載る口座）</h2>
        <div className="form-grid">
          <label className="field">
            口座名義
            <input type="text" value={s.agBank.name} onChange={bank("name")} />
          </label>
          <label className="field">
            銀行名・支店名
            <input type="text" value={s.agBank.bank} onChange={bank("bank")} />
          </label>
          <label className="field">
            SWIFT
            <input type="text" value={s.agBank.swift} onChange={bank("swift")} />
          </label>
          <label className="field">
            口座番号
            <input type="text" value={s.agBank.account} onChange={bank("account")} />
          </label>
        </div>
      </div>
      <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "settings", patch: { ...s, payoutTransferFee: Math.round(s.payoutTransferFee * 100) } })}>
        設定を保存
      </button>
      <div className="card stack-sm">
        <h2>カテゴリ・科目の一覧</h2>
        <div className="small sub">Supabase接続後に追加・変更できます（genres / departments テーブル）</div>
        <div className="small">
          <strong>機器ジャンル（{GENRES.length}）</strong>：{GENRES.map((g) => g.ja).join("、")}
        </div>
        <div className="small">
          <strong>診療科目（{DEPARTMENTS.length}）</strong>：{DEPARTMENTS.map((g) => g.ja).join("、")}
        </div>
      </div>
    </>
  );
}
