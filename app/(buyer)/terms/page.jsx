export default function TermsPage() {
  return (
    <div className="stack-lg" style={{ maxWidth: 760, margin: "0 auto" }}>
      <section className="card stack" id="flow">
        <h1 style={{ fontSize: 20 }}>取引の流れ / How a deal works</h1>
        <ol className="small" style={{ lineHeight: 1.9, paddingInlineStart: 20, margin: 0 }}>
          <li>購入者が商品ページから「購入申請」を送る（数量・配送先）</li>
          <li>販売者が送料込みの総額・貿易条件・輸送方法を見積もる（有効期限7日）</li>
          <li>購入者が総額を承認すると、英語の請求書が発行される</li>
          <li>購入者が株式会社A&amp;G企画の口座へUSDで振り込み、「振込済み」を押す</li>
          <li>A&amp;Gが入金を確認し、販売者へ発送を指示する</li>
          <li>販売者が発送し、運送会社と追跡番号を登録する</li>
          <li>購入者が受け取り、「受取確認」と評価をする</li>
          <li>A&amp;Gが月末締め・翌月15日に販売者へ支払う</li>
        </ol>
      </section>
      <section className="card stack" id="terms">
        <h2>利用規約 / Terms of Use</h2>
        <p className="small sub">本文は準備中です（株式会社A&amp;G企画にて作成）。サイト外での取引および返品について、A&amp;Gは一切関与しない旨を明記します。</p>
      </section>
      <section className="card stack" id="privacy">
        <h2>プライバシーポリシー / Privacy Policy</h2>
        <p className="small sub">本文は準備中です。</p>
      </section>
      <section className="card stack" id="tokushoho">
        <h2>特定商取引法に基づく表記</h2>
        <dl className="kv small">
          <dt>販売事業者</dt>
          <dd>株式会社A&amp;G企画（A&amp;G PLANNING CO.,LTD）</dd>
          <dt>代表者</dt>
          <dd>代表取締役社長 有馬 剛</dd>
          <dt>所在地</dt>
          <dd>〒270-1456 千葉県柏市泉428-1</dd>
          <dt>電話番号</dt>
          <dd>047-110-1065</dd>
          <dt>メール</dt>
          <dd>agplanning@outlook.com</dd>
          <dt>許可・届出</dt>
          <dd>高度管理医療機器等販売業・貸与業許可、古物商許可（番号は公開前に記載）</dd>
          <dt>役割</dt>
          <dd>ReMedicaは売買の場の提供と代金の預かりを行います。売買の当事者は販売者と購入者です。</dd>
        </dl>
      </section>
    </div>
  );
}
