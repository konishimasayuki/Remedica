"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import * as D from "./data";
import { detectLang, label as labelOf, translate } from "./i18n";
import { TODAY, addDays, hasBankInfo, nextId } from "./logic";

// デモ用のデータストア（メモリ上のみ）。Supabase接続後は lib/api 経由に置き換える。
const initial = {
  lang: "ja",
  langReady: false,
  buyerId: null,
  sellerStaffId: null,
  adminId: null,
  items: D.ITEMS,
  sellers: D.SELLERS,
  sellerStaff: D.SELLER_STAFF,
  adminStaff: D.ADMIN_STAFF,
  buyers: D.BUYERS,
  deals: D.DEALS,
  messages: D.MESSAGES,
  inquiries: D.INQUIRIES,
  reviews: D.REVIEWS,
  reports: D.REPORTS,
  bankLines: D.BANK_LINES,
  payouts: D.PAYOUTS,
  announcements: D.ANNOUNCEMENTS,
  logs: D.AUDIT_LOGS,
  settings: D.SETTINGS,
  favorites: ["RM-000142"],
  follows: ["s1"],
  viewed: ["RM-000131", "RM-000135"],
  blocks: [],
  toast: null,
};

const now = () => `${TODAY} ${new Date().toTimeString().slice(0, 5)}`;

function upd(list, id, fn, key = "id") {
  return list.map((x) => (x[key] === id ? { ...x, ...fn(x) } : x));
}

function releaseStock(items, deal) {
  return upd(items, deal.itemId, (it) => {
    const reserved = Math.max(0, (it.reserved || 0) - deal.qty);
    const status = it.status === "negotiating" && it.stock - reserved > 0 ? "listed" : it.status;
    return { reserved, status, tags: status === "listed" ? it.tags.filter((t) => t !== "nego") : it.tags };
  });
}

function log(state, action) {
  const who = actorName(state);
  return [{ at: now(), actor: who, action }, ...state.logs];
}

function actorName(state) {
  if (state.adminId) {
    const a = state.adminStaff.find((x) => x.id === state.adminId);
    return a ? `${a.name}（A&G）` : "A&G";
  }
  if (state.sellerStaffId) {
    const s = state.sellerStaff.find((x) => x.id === state.sellerStaffId);
    const seller = s && state.sellers.find((x) => x.id === s.sellerId);
    return s ? `${s.name}（${seller?.name || "販売者"}）` : "販売者";
  }
  return "システム";
}

function reducer(state, a) {
  switch (a.type) {
    case "lang":
      return { ...state, lang: a.lang, langReady: true };
    case "toast":
      return { ...state, toast: a.text };
    case "buyerLogin":
      return { ...state, buyerId: a.id, toast: "ログインしました" };
    case "buyerLogout":
      return { ...state, buyerId: null };
    case "sellerLogin":
      return { ...state, sellerStaffId: a.id };
    case "sellerLogout":
      return { ...state, sellerStaffId: null };
    case "adminLogin":
      return { ...state, adminId: a.id };
    case "adminLogout":
      return { ...state, adminId: null };

    case "toggleFav": {
      const has = state.favorites.includes(a.id);
      return { ...state, favorites: has ? state.favorites.filter((x) => x !== a.id) : [a.id, ...state.favorites] };
    }
    case "toggleFollow": {
      const has = state.follows.includes(a.id);
      return { ...state, follows: has ? state.follows.filter((x) => x !== a.id) : [...state.follows, a.id] };
    }
    case "toggleBlock": {
      const has = state.blocks.includes(a.id);
      return { ...state, blocks: has ? state.blocks.filter((x) => x !== a.id) : [...state.blocks, a.id], toast: has ? "ブロックを解除しました" : "ブロックしました" };
    }
    case "viewItem":
      return { ...state, viewed: [a.id, ...state.viewed.filter((x) => x !== a.id)].slice(0, 20) };

    // ---- 取引 ----
    case "createDeal": {
      const item = state.items.find((x) => x.id === a.itemId);
      const id = nextId("D-", state.deals);
      const deal = {
        id, itemId: item.id, qty: a.qty, buyerId: state.buyerId, sellerId: item.sellerId,
        shipTo: { country: a.country, address: a.address }, status: "requested", subtotal: item.price * a.qty,
        shipping: null, wishTransport: a.transport, feeRate: state.sellers.find((s) => s.id === item.sellerId)?.feeRate ?? 5,
        requestedAt: TODAY, respondBy: addDays(TODAY, state.settings.respondDays), hold: false, note: a.note,
      };
      const items = upd(state.items, item.id, (it) => {
        const reserved = (it.reserved || 0) + a.qty;
        const left = it.stock - reserved;
        return { reserved, status: left <= 0 ? "negotiating" : it.status };
      });
      const messages = a.note
        ? [...state.messages, { id: `m${Date.now()}`, dealId: id, from: "buyer", lang: state.lang, text: a.note, at: now(), tr: {} }]
        : state.messages;
      return { ...state, deals: [deal, ...state.deals], items, messages, toast: "購入申請を送りました", lastDealId: id };
    }
    case "sendQuote": {
      return {
        ...state,
        deals: upd(state.deals, a.id, () => ({
          status: "quoted", shipping: a.shipping, incoterm: a.incoterm, transport: a.transport, dutyPayer: a.dutyPayer,
          leadDays: a.leadDays, quotedAt: TODAY, quoteExpires: addDays(TODAY, state.settings.quoteValidDays),
        })),
        messages: a.message
          ? [...state.messages, { id: `m${Date.now()}`, dealId: a.id, from: "seller", lang: "ja", text: a.message, at: now(), tr: {} }]
          : state.messages,
        logs: log(state, `取引 ${a.id} の見積もりを送信`),
        toast: "見積もりを送りました。購入者に通知されます",
      };
    }
    case "extendRespond":
      return {
        ...state,
        deals: upd(state.deals, a.id, (d) => ({ respondBy: addDays(d.respondBy || TODAY, 7), extended: true })),
        toast: "回答期限を7日延長しました（購入者に通知）",
      };
    case "cancelDeal": {
      const deal = state.deals.find((d) => d.id === a.id);
      return {
        ...state,
        deals: upd(state.deals, a.id, () => ({ status: "cancelled", cancelledAt: TODAY, cancelReason: a.reason })),
        items: releaseStock(state.items, deal),
        logs: log(state, `取引 ${a.id} をキャンセル（${a.reason}）`),
        toast: "取引をキャンセルしました",
      };
    }
    case "acceptQuote": {
      const invoiceNo = nextId("RM-INV-", state.deals.filter((d) => d.invoiceNo).map((d) => ({ id: d.invoiceNo })));
      return {
        ...state,
        deals: upd(state.deals, a.id, () => ({ status: "awaiting_payment", acceptedAt: TODAY, invoiceNo, payDeadline: addDays(TODAY, state.settings.payDays) })),
        toast: `請求書 ${invoiceNo} を発行しました`,
      };
    }
    case "markPaid":
      return { ...state, deals: upd(state.deals, a.id, () => ({ buyerPaidAt: TODAY })), toast: "振込済みを連絡しました" };
    case "confirmPayment": {
      const deal = state.deals.find((d) => d.id === a.id);
      const items = upd(state.items, deal.itemId, (it) => {
        const stock = Math.max(0, it.stock - deal.qty);
        const reserved = Math.max(0, (it.reserved || 0) - deal.qty);
        return { stock, reserved, status: stock <= 0 ? "sold" : stock - reserved > 0 ? "listed" : "negotiating" };
      });
      return {
        ...state,
        items,
        deals: upd(state.deals, a.id, () => ({ status: "payment_confirmed", paymentConfirmedAt: TODAY })),
        bankLines: a.lineId ? upd(state.bankLines, a.lineId, () => ({ matchedDealId: a.id, confirmed: true })) : state.bankLines,
        logs: log(state, `取引 ${a.id} の入金を確認`),
        toast: `${a.id} を入金確認済みにしました。販売者へ発送指示を通知します`,
      };
    }
    case "ship":
      return {
        ...state,
        deals: upd(state.deals, a.id, () => ({ status: "shipped", shippedAt: TODAY, carrier: a.carrier, tracking: a.tracking })),
        logs: log(state, `取引 ${a.id} の発送を登録`),
        toast: "発送を登録しました。購入者に通知されます",
      };
    case "receive":
      return { ...state, deals: upd(state.deals, a.id, () => ({ status: "received", receivedAt: TODAY })), toast: "受取確認しました" };
    case "review": {
      const deal = state.deals.find((d) => d.id === a.id);
      const review = { id: `r${Date.now()}`, dealId: a.id, from: a.from, sellerId: deal.sellerId, buyerId: deal.buyerId, score: a.score, text: a.text, at: TODAY };
      const buyerDone = a.from === "buyer";
      return {
        ...state,
        reviews: [review, ...state.reviews],
        deals: upd(state.deals, a.id, (d) => ({
          status: buyerDone && d.status === "received" ? "reviewed" : d.status,
          reviewedAt: buyerDone ? TODAY : d.reviewedAt,
          sellerReviewed: a.from === "seller" ? true : d.sellerReviewed,
        })),
        toast: "評価を送りました",
      };
    }
    case "dispute":
      return {
        ...state,
        deals: upd(state.deals, a.id, () => ({ status: "disputed", disputedAt: TODAY, disputeReason: a.reason, hold: true, holdUntil: addDays(TODAY, state.settings.disputeHoldDays) })),
        toast: "トラブルを申告しました。60日間支払いが保留されます",
      };
    case "dealAdmin": {
      const deal = state.deals.find((d) => d.id === a.id);
      let patch = {};
      let items = state.items;
      if (a.op === "hold") patch = { hold: true };
      if (a.op === "release") patch = { hold: false };
      if (a.op === "extend") patch = { holdUntil: addDays(deal.holdUntil || TODAY, 30) };
      if (a.op === "shorten") patch = { holdUntil: TODAY };
      if (a.op === "refund") patch = { status: "cancelled", refunded: true, cancelledAt: TODAY, cancelReason: "双方合意による返金", hold: false };
      if (a.op === "pay") patch = { status: "reviewed", hold: false, reviewedAt: deal.reviewedAt || TODAY };
      if (a.op === "cancel") {
        patch = { status: "cancelled", cancelledAt: TODAY, cancelReason: "A&Gによるキャンセル" };
        items = releaseStock(state.items, deal);
      }
      return { ...state, items, deals: upd(state.deals, a.id, () => patch), logs: log(state, `取引 ${a.id}：${a.label}`), toast: a.label };
    }
    case "sendMessage": {
      const warn = hasBankInfo(a.text);
      return {
        ...state,
        messages: [...state.messages, { id: `m${Date.now()}`, dealId: a.id, from: a.from, lang: a.lang || "ja", text: a.text, at: now(), tr: {}, bankWarning: warn }],
      };
    }
    case "replyInquiry":
      return { ...state, inquiries: upd(state.inquiries, a.id, () => ({ replied: true, reply: a.text })), toast: "返信しました" };
    case "addInquiry": {
      const item = state.items.find((x) => x.id === a.itemId);
      return {
        ...state,
        inquiries: [{ id: `q${Date.now()}`, itemId: a.itemId, buyerId: state.buyerId, sellerId: item.sellerId, at: now(), replied: false, lang: state.lang, text: a.text, tr: {} }, ...state.inquiries],
        toast: "販売者に問い合わせを送りました",
      };
    }

    // ---- 商品 ----
    case "saveItem": {
      const exists = state.items.some((x) => x.id === a.item.id);
      const items = exists ? upd(state.items, a.item.id, () => a.item) : [a.item, ...state.items];
      return { ...state, items, logs: log(state, `商品 ${a.item.id} を${exists ? "更新" : "登録"}`), toast: a.toast || "保存しました" };
    }
    case "itemStatus":
      return {
        ...state,
        items: upd(state.items, a.id, () => ({ status: a.status, suspendReason: a.reason || null })),
        logs: log(state, `商品 ${a.id} を「${a.label}」`),
        toast: a.label,
      };
    case "toggleFeatured":
      return {
        ...state,
        items: upd(state.items, a.id, (it) => ({ featured: !it.featured, tags: !it.featured ? [...new Set([...it.tags, "featured"])] : it.tags.filter((t) => t !== "featured") })),
      };
    case "hideAgItems":
      return {
        ...state,
        items: state.items.map((it) => (it.sellerId === "s0" && it.status === "listed" ? { ...it, status: "draft" } : it)),
        logs: log(state, "A&Gの運営出品をまとめて非公開"),
        toast: "A&Gの商品をまとめて非公開にしました",
      };

    // ---- 販売者・購入者 ----
    case "sellerStatus": {
      let items = state.items;
      if (a.status === "suspended") {
        items = items.map((it) => (it.sellerId === a.id && ["listed", "negotiating"].includes(it.status) ? { ...it, status: "suspended", suspendReason: "販売者の停止" } : it));
      }
      if (a.status === "approved" && state.sellers.find((s) => s.id === a.id)?.status === "suspended") {
        items = items.map((it) => (it.sellerId === a.id && it.suspendReason === "販売者の停止" ? { ...it, status: "listed", suspendReason: null } : it));
      }
      return {
        ...state,
        items,
        sellers: upd(state.sellers, a.id, () => ({ status: a.status, rejectReason: a.reason || null })),
        logs: log(state, `販売者 ${state.sellers.find((s) => s.id === a.id)?.name} を「${a.label}」`),
        toast: a.label,
      };
    }
    case "sellerPatch":
      return { ...state, sellers: upd(state.sellers, a.id, () => a.patch), logs: a.log ? log(state, a.log) : state.logs, toast: a.toast || state.toast };
    case "buyerStatus":
      return { ...state, buyers: upd(state.buyers, a.id, () => ({ status: a.status })), logs: log(state, `購入者 ${a.id} を「${a.status === "active" ? "再開" : "停止"}」`) };
    case "buyerPatch":
      return { ...state, buyers: upd(state.buyers, a.id, () => a.patch), toast: "保存しました" };

    // ---- 通報 ----
    case "addReport":
      return {
        ...state,
        reports: [{ id: nextId("R-", state.reports, "id", 4), reporter: a.reporter, targetType: a.targetType, targetId: a.targetId, reason: a.reason, text: a.text, status: "open", at: TODAY, memo: "" }, ...state.reports],
        toast: "通報しました。A&Gが確認します",
      };
    case "reportPatch":
      return { ...state, reports: upd(state.reports, a.id, () => a.patch) };

    // ---- スタッフ ----
    case "inviteSellerStaff":
      return {
        ...state,
        sellerStaff: [...state.sellerStaff, { id: `ss${Date.now()}`, sellerId: a.sellerId, name: "（招待中）", email: a.email, role: a.role, status: "invited" }],
        logs: log(state, `スタッフ ${a.email} を招待`),
        toast: `${a.email} に登録用URLを送りました（デモ）`,
      };
    case "sellerStaffPatch":
      return { ...state, sellerStaff: upd(state.sellerStaff, a.id, () => a.patch), logs: log(state, `販売者スタッフ ${a.id} を変更`) };
    case "sellerStaffRemove":
      return { ...state, sellerStaff: state.sellerStaff.filter((s) => s.id !== a.id), logs: log(state, `販売者スタッフ ${a.id} を削除`) };
    case "inviteAdminStaff":
      return {
        ...state,
        adminStaff: [...state.adminStaff, { id: `a${Date.now()}`, name: "（招待中）", email: a.email, role: a.role, status: "invited" }],
        logs: log(state, `A&Gスタッフ ${a.email} を招待`),
        toast: `${a.email} に登録用URLを送りました（デモ）`,
      };
    case "adminStaffPatch":
      return { ...state, adminStaff: upd(state.adminStaff, a.id, () => a.patch), logs: log(state, `A&Gスタッフ ${a.id} を変更`) };

    // ---- 支払い ----
    case "createPayouts": {
      const month = a.month;
      const targets = state.deals.filter((d) => d.status === "reviewed" && !d.hold && (d.reviewedAt || "").startsWith(month) && !state.payouts.some((p) => p.dealIds.includes(d.id)));
      const bySeller = {};
      for (const d of targets) {
        if (!bySeller[d.sellerId]) bySeller[d.sellerId] = [];
        bySeller[d.sellerId].push(d);
      }
      const created = Object.entries(bySeller).map(([sid, ds]) => ({
        id: `P-${month}-${sid}`, sellerId: sid, month, dealIds: ds.map((d) => d.id),
        gross: ds.reduce((s, d) => s + d.subtotal + (d.shipping || 0), 0),
        fee: ds.reduce((s, d) => s + Math.round((d.subtotal * d.feeRate) / 100), 0),
        transferFee: state.settings.payoutTransferFee, status: "pending", paidAt: null,
      }));
      return {
        ...state,
        payouts: [...created, ...state.payouts.filter((p) => !created.some((c) => c.id === p.id))],
        logs: log(state, `${month}分の支払い一覧を作成（${created.length}社）`),
        toast: created.length ? `${month}分の支払い一覧を作成しました（${created.length}社）` : "対象の取引がありません",
      };
    }
    case "payoutPaid": {
      const p = state.payouts.find((x) => x.id === a.id);
      return {
        ...state,
        payouts: upd(state.payouts, a.id, () => ({ status: "paid", paidAt: TODAY })),
        deals: state.deals.map((d) => (p.dealIds.includes(d.id) ? { ...d, status: "paid_out", paidOutAt: TODAY } : d)),
        logs: log(state, `支払い ${a.id} を支払い完了として記録`),
        toast: "支払い完了を記録しました。支払明細をメールで送ります",
      };
    }
    case "payoutHold":
      return { ...state, payouts: upd(state.payouts, a.id, (p) => ({ status: p.status === "held" ? "pending" : "held" })) };
    case "importBank":
      return {
        ...state,
        bankLines: [...a.lines, ...state.bankLines],
        logs: log(state, `銀行明細CSVを取込（${a.lines.length}行）`),
        toast: `${a.lines.length}行を取り込みました`,
      };

    // ---- 設定・お知らせ ----
    case "settings":
      return { ...state, settings: { ...state.settings, ...a.patch }, logs: log(state, "設定を変更"), toast: "設定を保存しました" };
    case "announce":
      return {
        ...state,
        announcements: [{ id: `n${Date.now()}`, target: a.target, title: a.title, body: a.body, at: TODAY }, ...state.announcements],
        logs: log(state, `お知らせ「${a.title}」を配信`),
        toast: "お知らせを配信しました（各言語へ自動翻訳）",
      };
    default:
      return state;
  }
}

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    dispatch({ type: "lang", lang: detectLang(D.LANGS.map((l) => l.id)) });
  }, []);

  useEffect(() => {
    if (!state.toast) return;
    const t = setTimeout(() => dispatch({ type: "toast", text: null }), 2600);
    return () => clearTimeout(t);
  }, [state.toast]);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return (
    <Ctx.Provider value={value}>
      {children}
      {state.toast ? (
        <output className="toast">{state.toast}</output>
      ) : null}
    </Ctx.Provider>
  );
}

export function useStore() {
  return useContext(Ctx);
}

export function useT() {
  const { state } = useStore();
  const lang = state.lang;
  const t = useCallback((k) => translate(lang, k), [lang]);
  const L = useCallback((obj) => labelOf(obj, lang), [lang]);
  return { t, L, lang };
}

// 商品名・説明の表示（閲覧者の言語へ。なければ英語）
export function itemText(item, lang) {
  const tr = item.i18n[lang];
  if (tr) return { ...tr, translated: lang !== item.lang, pending: false };
  return { ...(item.i18n.en || item.i18n[item.lang]), translated: true, pending: true };
}

export function useSession() {
  const { state } = useStore();
  const buyer = state.buyers.find((b) => b.id === state.buyerId) || null;
  const staff = state.sellerStaff.find((s) => s.id === state.sellerStaffId) || null;
  const seller = staff ? state.sellers.find((s) => s.id === staff.sellerId) : null;
  const admin = state.adminStaff.find((a) => a.id === state.adminId) || null;
  return { buyer, staff, seller, admin };
}
