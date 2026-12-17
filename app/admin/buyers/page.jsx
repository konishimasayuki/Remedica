"use client";

import { Forbidden, PageHead } from "@/components/shell";
import { Badge } from "@/components/ui";
import { COUNTRIES, LANGS } from "@/lib/data";
import { fmtDate } from "@/lib/logic";
import { useSession, useStore } from "@/lib/store";

export default function AdminBuyers() {
  const { state, dispatch } = useStore();
  const { admin } = useSession();
  if (!["super", "admin"].includes(admin.role)) return <Forbidden />;
  return (
    <>
      <PageHead title="購入者" desc="購入者アカウントの停止・再開。停止すると購入申請とメッセージができなくなります。" />
      <div className="card card-tight table-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>購入者</th>
              <th>国</th>
              <th>言語</th>
              <th>取引</th>
              <th>評価</th>
              <th>登録日</th>
              <th>状態</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {state.buyers.map((b) => (
              <tr key={b.id}>
                <td>
                  <div className="bold small">{b.company || b.name}</div>
                  <div className="xs sub">
                    {b.name}・{b.email}
                  </div>
                </td>
                <td>{COUNTRIES[b.country].ja}</td>
                <td className="small">{LANGS.find((l) => l.id === b.lang)?.label}</td>
                <td className="num">{state.deals.filter((d) => d.buyerId === b.id).length}</td>
                <td className="small">
                  良{b.ratings.good}・普{b.ratings.normal}・悪{b.ratings.bad}
                </td>
                <td className="small">{fmtDate(b.registeredAt)}</td>
                <td>{b.status === "active" ? <Badge tone="green">有効</Badge> : <Badge tone="red">停止</Badge>}</td>
                <td>
                  <button type="button" className={b.status === "active" ? "btn btn-danger btn-sm" : "btn btn-outline btn-sm"} onClick={() => dispatch({ type: "buyerStatus", id: b.id, status: b.status === "active" ? "suspended" : "active" })}>
                    {b.status === "active" ? "停止" : "再開"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
