"use client";

import { useState } from "react";
import { Forbidden, PageHead } from "@/components/shell";
import { Badge, Tabs } from "@/components/ui";
import { COUNTRIES } from "@/lib/data";
import { dealTotal, fmtDate, usd, usdPlain } from "@/lib/logic";
import { useSession, useStore } from "@/lib/store";

// 銀行明細の照合：請求書番号と金額で取引に紐づける
function matchLine(line, deals) {
  if (line.confirmed) return { kind: "done", deal: deals.find((d) => d.id === line.matchedDealId) };
  const deal = line.ref ? deals.find((d) => d.invoiceNo === line.ref.trim().toUpperCase()) : null;
  if (deal) {
    if (deal.status !== "awaiting_payment") return { kind: "done", deal };
    const diff = line.amount - dealTotal(deal);
    if (diff === 0) return { kind: "ok", deal };
    return { kind: diff < 0 ? "short" : "over", deal, diff };
  }
  const cands = deals.filter((d) => d.status === "awaiting_payment" && Math.abs(dealTotal(d) - line.amount) <= 10000);
  return { kind: "noref", cands };
}

export default function Payments() {
  const { state, dispatch } = useStore();
  const { admin } = useSession();
  const [tab, setTab] = useState("bank");
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState("2026-11");
  if (!["super", "accounting"].includes(admin.role)) return <Forbidden />;

  const awaiting = state.deals.filter((d) => d.status === "awaiting_payment" && (!search || (d.invoiceNo || "").includes(search.toUpperCase())));

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((txt) => {
      const lines = txt
        .split(/\r?\n/)
        .slice(1)
        .filter(Boolean)
        .map((row, i) => {
          const [date, sender, ref, amount] = row.split(",");
          return { id: `imp${Date.now()}${i}`, date, sender, ref: ref || "", amount: Math.round(Number(amount) * 100) };
        })
        .filter((l) => l.amount);
      dispatch({ type: "importBank", lines });
    });
    e.target.value = "";
  };

  return (
    <>
      <PageHead title="入金確認・支払い" desc="購入者からの入金を確認し、月末締め・翌月15日に販売者へまとめて支払います。" />
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "bank", label: "銀行明細の照合" },
          { id: "awaiting", label: "入金待ちの取引", count: state.deals.filter((d) => d.status === "awaiting_payment").length },
          { id: "payouts", label: "販売者への支払い" },
        ]}
      />

      {tab === "bank" ? (
        <>
          <div className="card row-between">
            <div className="small sub">CSVの列：入金日,送金人,参照欄,入金額（USD）</div>
            <label className="btn btn-primary">
              銀行明細CSVを取り込む
              <input type="file" accept=".csv,text/csv" onChange={onFile} style={{ display: "none" }} />
            </label>
          </div>
          <div className="card card-tight table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>入金日</th>
                  <th>送金人</th>
                  <th>参照欄</th>
                  <th>入金額</th>
                  <th>照合した取引</th>
                  <th>判定</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {state.bankLines.map((l) => {
                  const m = matchLine(l, state.deals);
                  return (
                    <tr key={l.id}>
                      <td className="small">{fmtDate(l.date)}</td>
                      <td className="small">{l.sender}</td>
                      <td className="num small">{l.ref || "（なし）"}</td>
                      <td className="num">{usdPlain(l.amount)}</td>
                      <td className="small">{m.deal ? `${m.deal.id}（${usd(dealTotal(m.deal))}）` : m.cands?.length ? `候補 ${m.cands.map((c) => c.id).join("・")}` : "—"}</td>
                      <td>
                        {m.kind === "ok" ? <Badge tone="green">一致</Badge> : null}
                        {m.kind === "done" ? <Badge tone="gray">確認済み</Badge> : null}
                        {m.kind === "short" ? <Badge tone="red">{usd(-m.diff)} 不足</Badge> : null}
                        {m.kind === "over" ? <Badge tone="amber">{usd(m.diff)} 過剰</Badge> : null}
                        {m.kind === "noref" ? <Badge tone="amber">番号なし</Badge> : null}
                      </td>
                      <td>
                        {m.kind === "ok" ? (
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => dispatch({ type: "confirmPayment", id: m.deal.id, lineId: l.id })}>
                            入金確認する
                          </button>
                        ) : null}
                        {m.kind === "short" || m.kind === "over" ? (
                          <button type="button" className="btn btn-outline btn-sm" onClick={() => dispatch({ type: "confirmPayment", id: m.deal.id, lineId: l.id })}>
                            差額を承知で確認
                          </button>
                        ) : null}
                        {m.kind === "noref" && m.cands?.length ? (
                          <select defaultValue="" style={{ height: 34, width: 150 }} onChange={(e) => e.target.value && dispatch({ type: "confirmPayment", id: e.target.value, lineId: l.id })}>
                            <option value="">取引を選ぶ</option>
                            {m.cands.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.id}
                              </option>
                            ))}
                          </select>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="notice notice-warn small">中継銀行の手数料で数十ドル不足することがあります。不足分の扱い（購入者へ追加請求／A&amp;G負担）を確認してから入金確認してください。</div>
        </>
      ) : null}

      {tab === "awaiting" ? (
        <>
          <div className="filters">
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="請求書番号で検索（RM-INV-000123）" />
          </div>
          <div className="card card-tight table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>請求書番号</th>
                  <th>取引</th>
                  <th>購入者</th>
                  <th>請求額</th>
                  <th>期限</th>
                  <th>購入者の連絡</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {awaiting.map((d) => {
                  const b = state.buyers.find((x) => x.id === d.buyerId);
                  return (
                    <tr key={d.id}>
                      <td className="num">{d.invoiceNo}</td>
                      <td className="num">{d.id}</td>
                      <td className="small">
                        {b.company || b.name}（{COUNTRIES[b.country].ja}）
                      </td>
                      <td className="num">{usdPlain(dealTotal(d))}</td>
                      <td className="small">{fmtDate(d.payDeadline)}</td>
                      <td>{d.buyerPaidAt ? <Badge tone="blue">振込済みと連絡あり</Badge> : "—"}</td>
                      <td>
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "confirmPayment", id: d.id })}>
                          手動で入金確認
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : null}

      {tab === "payouts" ? (
        <>
          <div className="card row" style={{ alignItems: "flex-end" }}>
            <label className="field" style={{ width: 180 }}>
              対象月
              <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
            </label>
            <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "createPayouts", month })}>
              月次の支払い一覧を作成
            </button>
            <div className="xs sub">月内に評価（または自動確定）され、保留でない取引が対象。振込手数料 {usd(state.settings.payoutTransferFee)} を差し引きます。</div>
          </div>
          <div className="card card-tight table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>対象月</th>
                  <th>販売者</th>
                  <th>取引</th>
                  <th>売上</th>
                  <th>手数料</th>
                  <th>振込手数料</th>
                  <th>振込額</th>
                  <th>状態</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {state.payouts
                  .filter((p) => p.status !== "none")
                  .map((p) => (
                    <tr key={p.id}>
                      <td>{p.month}</td>
                      <td className="small">{state.sellers.find((s) => s.id === p.sellerId)?.name}</td>
                      <td className="small">{p.dealIds.join("・")}</td>
                      <td className="num">{usd(p.gross)}</td>
                      <td className="num">−{usd(p.fee)}</td>
                      <td className="num">−{usd(p.transferFee)}</td>
                      <td className="num bold">{usd(p.gross - p.fee - p.transferFee)}</td>
                      <td>{p.status === "paid" ? <Badge tone="green">{fmtDate(p.paidAt)} 支払済</Badge> : p.status === "held" ? <Badge tone="red">保留</Badge> : <Badge tone="amber">未払い</Badge>}</td>
                      <td>
                        {p.status !== "paid" ? (
                          <div className="row" style={{ gap: 6, flexWrap: "nowrap" }}>
                            <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "payoutHold", id: p.id })}>
                              {p.status === "held" ? "保留解除" : "保留"}
                            </button>
                            <button type="button" className="btn btn-primary btn-sm" disabled={p.status === "held"} onClick={() => dispatch({ type: "payoutPaid", id: p.id })}>
                              支払い完了
                            </button>
                          </div>
                        ) : null}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </>
  );
}
