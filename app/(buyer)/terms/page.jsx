export default function TermsPage() {
  return (
    <div className="stack-lg" style={{ maxWidth: 760, margin: "0 auto" }}>
      <section className="card stack" id="flow">
        <h1 style={{ fontSize: 20 }}>取引の流れ / How a deal works</h1>
        <ol className="small" style={{ lineHeight: 1.9, paddingInlineStart: 20, margin: 0 }}>
          <li>購入者が商品ページから「購入申請」を送る（数量・配送先）</li>
          <li>販売者が送料込みの総額・貿易条件・輸送方法を見積もる（有効期限7日）</li>
          <li>購入者が総額を承認すると、英語の請求書が発行される</li>
          <li>購入者がA&amp;G企画株式会社の口座へUSDで振り込み、「振込済み」を押す</li>
          <li>A&amp;Gが入金を確認し、販売者へ発送を指示する</li>
          <li>販売者が発送し、運送会社と追跡番号を登録する</li>
          <li>購入者が受け取り、「受取確認」と評価をする</li>
          <li>A&amp;Gが月末締め・翌月15日に販売者へ支払う</li>
        </ol>
      </section>
      <section className="card stack" id="terms">
        <h2>利用規約 / Terms of Use</h2>
        <p className="small sub">本文は準備中です（A&amp;G企画株式会社にて作成）。サイト外での取引および返品について、A&amp;Gは一切関与しない旨を明記します。</p>
      </section>
      <section className="card stack" id="privacy">
        <h2>プライバシーポリシー / Privacy Policy</h2>
        <p className="small sub">本文は準備中です。</p>
      </section>
      <section className="card stack" id="tokushoho">
        <h2>特定商取引法に基づく表記</h2>
        <p className="small sub">運営：A&amp;G企画株式会社（本文は準備中です）</p>
      </section>
    </div>
  );
}
