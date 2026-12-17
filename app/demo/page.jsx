"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/ui";
import { useStore } from "@/lib/store";

// A&G向けデモの案内ページ（ワンクリックで各役割にログイン）
const STEPS = [
  ["購入者", "インドのクリニックとして商品を探し、「購入申請」を送る", "buyer"],
  ["販売者", "日本の販売者として、送料・貿易条件を入れて見積もりを返す", "seller"],
  ["購入者", "総額を承認 → 英語の請求書が出る → 「振り込みました」", "buyer"],
  ["A&G", "銀行明細を取り込み、請求書番号で自動照合 → 入金確認", "admin"],
  ["販売者", "運送会社と追跡番号を登録して発送。輸出書類も作れる", "seller"],
  ["購入者", "受取確認と評価", "buyer"],
  ["A&G", "月次の支払い一覧を作成し、支払い完了を記録", "admin"],
];

export default function DemoGuide() {
  const { dispatch } = useStore();
  const router = useRouter();
  const go = (who) => {
    if (who === "buyer") {
      dispatch({ type: "buyerLogin", id: "b1" });
      router.push("/");
    }
    if (who === "seller") {
      dispatch({ type: "sellerLogin", id: "ss1" });
      router.push("/seller");
    }
    if (who === "admin") {
      dispatch({ type: "adminLogin", id: "a1" });
      router.push("/admin");
    }
    if (who === "ag-seller") {
      dispatch({ type: "adminLogin", id: "a1" });
      router.push("/admin/items");
    }
  };
  const apps = [
    { who: "buyer", title: "購入者アプリ", url: "/", as: "Sharma Clinic（インド）としてログイン", desc: "世界中の医療機関・販売店が、商品を探して購入申請・取引をするアプリ。11言語、iOSアプリ化予定。" },
    { who: "seller", title: "販売者管理", url: "/seller", as: "サンプルメディカル（日本）のオーナーとしてログイン", desc: "審査を通った販売者が、商品登録・見積回答・発送・売上確認をする管理画面。" },
    { who: "admin", title: "A&G管理", url: "/admin", as: "A&Gのスーパー管理者としてログイン", desc: "株式会社A&G企画が、審査・入金確認・支払い・通報対応・売上集計をする管理画面。" },
  ];
  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 16px 64px" }} className="stack-lg">
      <div className="stack-sm">
        <Logo href="/demo" sub="デモのご案内" />
        <h1 style={{ fontSize: 28, marginTop: 12 }}>ReMedica デモ</h1>
        <p className="sub">
          中古医療機器の越境マーケットプレイス。運営：株式会社A&amp;G企画。下のボタンで各画面にそのまま入れます。
        </p>
        <div className="notice notice-warn small">デモ版のため、データは仮のもので、ページを再読み込みすると最初の状態に戻ります（画面内のリンクで移動すれば操作は引き継がれます）。</div>
      </div>

      <div className="grid-3">
        {apps.map((a) => (
          <div key={a.who} className="card stack" style={{ justifyContent: "space-between" }}>
            <div className="stack-sm">
              <h2>{a.title}</h2>
              <div className="xs sub">remedica.vercel.app{a.url}</div>
              <p className="small">{a.desc}</p>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => go(a.who)}>
              {a.as}
            </button>
          </div>
        ))}
      </div>

      <div className="card stack">
        <h2>おすすめの見せ方（取引の一連の流れ）</h2>
        <ol className="stack-sm" style={{ margin: 0, paddingInlineStart: 20 }}>
          {STEPS.map(([who, text, key]) => (
            <li key={text} className="small">
              <span className={`badge ${key === "admin" ? "b-dark" : key === "seller" ? "b-blue" : "b-green"}`}>{who}</span> {text}
            </li>
          ))}
        </ol>
        <div className="small sub">左のメニューや上部の「販売者管理」「A&amp;G管理」リンクで、ログインしたまま行き来できます。</div>
      </div>

      <div className="card stack-sm">
        <h2>ほかに見どころ</h2>
        <ul className="small" style={{ margin: 0, paddingInlineStart: 20, lineHeight: 1.9 }}>
          <li>購入者アプリ右上で言語を切り替え（アラビア語・ウルドゥー語は画面が左右反転）</li>
          <li>商品詳細の説明は、閲覧者の言語に翻訳して表示し、原文も見られる</li>
          <li>取引メッセージに口座番号が出ると、振込詐欺の警告を自動表示</li>
          <li>販売者の商品登録で「写真から入力する」（AI出品アシスト）</li>
          <li>
            A&amp;G管理の「商品・運営の出品」でA&amp;G自身の在庫（CT・MRI・X線など）を出品
            <button type="button" className="btn btn-ghost btn-sm" style={{ marginInlineStart: 8 }} onClick={() => go("ag-seller")}>
              開く
            </button>
          </li>
          <li>A&amp;G管理の販売者審査、手数料率の個別設定、トラブル時の支払い保留・返金</li>
        </ul>
      </div>
      <Link href="/" className="small">
        購入者アプリのトップへ →
      </Link>
    </div>
  );
}
