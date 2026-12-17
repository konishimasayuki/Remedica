import { COUNTRIES, RATES } from "./data";

export const TODAY = "2026-12-17";

export function usd(cents, opts = {}) {
  if (cents == null) return "—";
  const v = cents / 100;
  const dec = opts.decimals ?? (Number.isInteger(v) ? 0 : 2);
  return `$${v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}`;
}

export function usdPlain(cents) {
  return `USD ${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// 現地通貨の参考表示（購入者の登録国の通貨）
export function localApprox(cents, country) {
  const cur = COUNTRIES[country]?.cur;
  if (!cur || cur === "USD") return null;
  const v = (cents / 100) * RATES[cur];
  const rounded = v >= 100000 ? Math.round(v / 1000) * 1000 : v >= 1000 ? Math.round(v / 100) * 100 : Math.round(v);
  const sym = { JPY: "¥", CNY: "CN¥", INR: "₹", EUR: "€", THB: "฿", VND: "₫", PKR: "Rs ", KES: "KSh ", NGN: "₦", AED: "AED ", SAR: "SAR ", IDR: "Rp " }[cur] || `${cur} `;
  return `${sym}${rounded.toLocaleString("en-US")}`;
}

export function daysBetween(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}

export function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export function fmtDate(s) {
  if (!s) return "—";
  const [y, m, d] = s.slice(0, 10).split("-");
  return `${y}/${m}/${d}`;
}

export function dealTotal(deal) {
  return (deal.subtotal || 0) + (deal.shipping || 0);
}

export function dealFee(deal) {
  return Math.round(((deal.subtotal || 0) * (deal.feeRate || 0)) / 100);
}

// 販売者の受取額（振込手数料は月次の支払いでまとめて差し引く）
export function dealSellerNet(deal) {
  return dealTotal(deal) - dealFee(deal);
}

export const DEAL_FLOW = [
  "requested",
  "quoted",
  "awaiting_payment",
  "payment_confirmed",
  "shipped",
  "received",
  "reviewed",
  "paid_out",
];

export const STATUS_STYLE = {
  requested: "st-blue",
  quoted: "st-blue",
  awaiting_payment: "st-amber",
  payment_confirmed: "st-green",
  shipped: "st-blue",
  received: "st-green",
  reviewed: "st-green",
  paid_out: "st-dark",
  cancelled: "st-gray",
  disputed: "st-red",
};

export const STATUS_JA = {
  requested: "申請中",
  quoted: "見積回答済み",
  awaiting_payment: "入金待ち",
  payment_confirmed: "入金確認済み",
  shipped: "発送済み",
  received: "受取済み",
  reviewed: "評価済み",
  paid_out: "支払い済み",
  cancelled: "キャンセル",
  disputed: "トラブル申告中",
};

// 口座番号・IBAN・SWIFTなどの検出（振込詐欺の警告）
export function hasBankInfo(text) {
  return /(SWIFT|IBAN|BIC|口座|account\s*(no|number)?|账号|账户|\b[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?\b|\d{7,})/i.test(text);
}

// 型式の照合用：ハイフン・空白・大文字小文字を無視
export function normalizeModel(s) {
  return String(s || "").toLowerCase().replace(/[\s\-_.・]/g, "");
}

export function nextId(prefix, list, key = "id", width = 6) {
  let max = 0;
  for (const x of list) {
    const n = Number.parseInt(String(x[key] || "").replace(/\D/g, ""), 10);
    if (n > max) max = n;
  }
  return `${prefix}${String(max + 1).padStart(width, "0")}`;
}
