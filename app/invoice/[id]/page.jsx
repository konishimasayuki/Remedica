"use client";

import { useParams, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { LogoMark } from "@/components/ui";
import { COUNTRIES, TRANSPORTS } from "@/lib/data";
import { dealTotal, fmtDate, usdPlain } from "@/lib/logic";
import { useStore } from "@/lib/store";

// 請求書・輸出書類（英語固定）。本番はサーバーでPDFを生成してStorageへ保存する
function Doc() {
  const { id } = useParams();
  const sp = useSearchParams();
  const doc = sp.get("doc") || "invoice";
  const { state } = useStore();
  const deal = state.deals.find((d) => d.id === id);
  if (!deal) return <p style={{ padding: 24 }}>Not found</p>;
  const item = state.items.find((i) => i.id === deal.itemId);
  const buyer = state.buyers.find((b) => b.id === deal.buyerId);
  const seller = state.sellers.find((s) => s.id === deal.sellerId);
  const bank = state.settings.agBank;
  const name = item.i18n.en?.name || item.i18n[item.lang].name;
  const title = { invoice: "INVOICE", ci: "COMMERCIAL INVOICE", pl: "PACKING LIST" }[doc];

  const cell = { border: "1px solid #CBD5E1", padding: "8px 10px", fontSize: 13, textAlign: "left" };
  return (
    <div style={{ maxWidth: 800, margin: "24px auto", background: "#fff", padding: 40, fontFamily: "Inter, sans-serif", color: "#0F172A" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <LogoMark size={40} />
          <div>
            <div style={{ fontWeight: 800, fontSize: 20 }}>
              <span style={{ color: "#1F6FEB" }}>Re</span>Medica
            </div>
            <div style={{ fontSize: 12, color: "#475569" }}>operated by {bank.name}</div>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{title}</div>
          <div style={{ fontSize: 13 }}>No. {deal.invoiceNo || "—"}</div>
          <div style={{ fontSize: 13 }}>Date: {fmtDate(deal.acceptedAt || deal.quotedAt)}</div>
          <div style={{ fontSize: 13 }}>Deal: {deal.id}</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 28, fontSize: 13 }}>
        <div>
          <div style={{ fontWeight: 700, color: "#475569" }}>{doc === "invoice" ? "BILL TO" : "CONSIGNEE"}</div>
          <div>{buyer.company || buyer.name}</div>
          <div>{buyer.name}</div>
          <div>
            {deal.shipTo.address}, {COUNTRIES[deal.shipTo.country]?.en}
          </div>
          <div>{buyer.phone}</div>
        </div>
        <div>
          <div style={{ fontWeight: 700, color: "#475569" }}>{doc === "invoice" ? "SELLER" : "SHIPPER / EXPORTER"}</div>
          <div>{seller.nameEn}</div>
          <div>{COUNTRIES[seller.country]?.en}</div>
          <div>Ships from: {COUNTRIES[item.shipFrom]?.en}</div>
        </div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 24 }}>
        <thead>
          <tr style={{ background: "#F1F5F9" }}>
            <th style={cell}>Description</th>
            {doc === "pl" ? (
              <>
                <th style={cell}>Packages</th>
                <th style={cell}>Gross weight (kg)</th>
                <th style={cell}>Dimensions (cm)</th>
              </>
            ) : (
              <>
                <th style={cell}>Qty</th>
                <th style={cell}>Unit price</th>
                <th style={cell}>Amount</th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={cell}>
              {name}
              <br />
              <span style={{ color: "#475569", fontSize: 12 }}>
                {item.maker} {item.model} / {item.id}
                {doc !== "invoice" ? ` / HS ${sp.get("hs") || "—"} / Origin: ${COUNTRIES[item.shipFrom]?.en}` : ""}
              </span>
            </td>
            {doc === "pl" ? (
              <>
                <td style={cell}>{sp.get("p") || "—"}</td>
                <td style={cell}>{sp.get("w") || "—"}</td>
                <td style={cell}>{sp.get("d") || "—"}</td>
              </>
            ) : (
              <>
                <td style={cell}>{deal.qty}</td>
                <td style={cell}>{usdPlain(deal.subtotal / deal.qty)}</td>
                <td style={cell}>{usdPlain(deal.subtotal)}</td>
              </>
            )}
          </tr>
          {doc !== "pl" ? (
            <>
              <tr>
                <td style={cell} colSpan={3}>
                  Freight ({deal.incoterm}, {TRANSPORTS.find((t) => t.id === deal.transport)?.en})
                </td>
                <td style={cell}>{usdPlain(deal.shipping || 0)}</td>
              </tr>
              <tr style={{ fontWeight: 800 }}>
                <td style={cell} colSpan={3}>
                  TOTAL
                </td>
                <td style={cell}>{usdPlain(dealTotal(deal))}</td>
              </tr>
            </>
          ) : null}
        </tbody>
      </table>

      <div style={{ fontSize: 13, marginTop: 16 }}>
        Incoterm: {deal.incoterm} ／ Duties & import procedures borne by: {deal.dutyPayer === "seller" ? "Seller" : "Buyer"} ／ Ships within {deal.leadDays} days after payment confirmation
      </div>

      {doc === "invoice" ? (
        <div style={{ marginTop: 24, border: "1px solid #F6D08A", background: "#FFF8E6", borderRadius: 10, padding: 16, fontSize: 13 }}>
          <div style={{ fontWeight: 800, marginBottom: 6 }}>PAYMENT INSTRUCTIONS (bank transfer in USD only)</div>
          <div>Beneficiary: {bank.name}</div>
          <div>Bank: {bank.bank}</div>
          <div>SWIFT: {bank.swift}</div>
          <div>Account: {bank.account}</div>
          <div>Amount: {usdPlain(dealTotal(deal))}</div>
          <div>Due date: {fmtDate(deal.payDeadline)}</div>
          <div style={{ marginTop: 8, fontWeight: 700 }}>Please enter the invoice number {deal.invoiceNo} in the payment reference field. Bank charges are borne by the remitter.</div>
          <div style={{ marginTop: 8, color: "#7A4D00" }}>Payments to any account other than the one above are not protected by ReMedica.</div>
        </div>
      ) : null}

      <div style={{ marginTop: 28, fontSize: 11, color: "#64748B" }}>
        ReMedica is a marketplace operated by {bank.name}. The parties to the sale are the seller and the buyer. Import procedures in the destination country are the buyer's responsibility.
      </div>
      <div style={{ marginTop: 20 }} className="no-print">
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          印刷 / PDFで保存
        </button>
      </div>
      <style>{"@media print{.no-print{display:none}body{background:#fff}}"}</style>
    </div>
  );
}

export default function InvoicePage() {
  return (
    <Suspense fallback={null}>
      <Doc />
    </Suspense>
  );
}
