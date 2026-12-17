"use client";

import { useState } from "react";
import { Forbidden, PageHead } from "@/components/shell";
import { Badge } from "@/components/ui";
import { useSession, useStore } from "@/lib/store";

const ROLES = [
  ["owner", "オーナー", "すべての操作、スタッフ管理、会社情報・振込先口座の変更"],
  ["manager", "マネージャー", "商品登録・出品・取り下げ、取引対応、売上・支払明細の閲覧"],
  ["staff", "スタッフ", "商品の登録・編集（下書きまで）、取引メッセージと発送通知"],
];

export default function Staff() {
  const { state, dispatch } = useStore();
  const { seller, staff } = useSession();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("staff");
  if (staff.role !== "owner") return <Forbidden />;
  const list = state.sellerStaff.filter((s) => s.sellerId === seller.id);
  const logs = state.logs.filter((l) => l.actor.includes(seller.name)).slice(0, 10);
  return (
    <>
      <PageHead title="スタッフ" desc="招待したスタッフには登録用URLがメールで届きます。" />
      <div className="card stack">
        <h2>スタッフを招待</h2>
        <div className="row" style={{ alignItems: "flex-end" }}>
          <label className="field" style={{ flex: 2, minWidth: 220 }}>
            メールアドレス
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="field" style={{ flex: 1, minWidth: 160 }}>
            役割
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.filter((r) => r[0] !== "owner").map((r) => (
                <option key={r[0]} value={r[0]}>
                  {r[1]}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!email.includes("@")}
            onClick={() => {
              dispatch({ type: "inviteSellerStaff", sellerId: seller.id, email, role });
              setEmail("");
            }}
          >
            招待する
          </button>
        </div>
        <div className="xs sub">{ROLES.map((r) => `${r[1]}：${r[2]}`).join("／")}</div>
      </div>
      <div className="card card-tight table-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>氏名</th>
              <th>メール</th>
              <th>役割</th>
              <th>状態</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td className="small">{s.email}</td>
                <td>
                  {s.role === "owner" ? (
                    "オーナー"
                  ) : (
                    <select value={s.role} onChange={(e) => dispatch({ type: "sellerStaffPatch", id: s.id, patch: { role: e.target.value } })} style={{ height: 34, width: 140 }}>
                      {ROLES.filter((r) => r[0] !== "owner").map((r) => (
                        <option key={r[0]} value={r[0]}>
                          {r[1]}
                        </option>
                      ))}
                    </select>
                  )}
                </td>
                <td>{s.status === "active" ? <Badge tone="green">有効</Badge> : s.status === "invited" ? <Badge tone="amber">招待中</Badge> : <Badge tone="red">停止</Badge>}</td>
                <td>
                  {s.role !== "owner" ? (
                    <div className="row" style={{ gap: 6, flexWrap: "nowrap" }}>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "sellerStaffPatch", id: s.id, patch: { status: s.status === "suspended" ? "active" : "suspended" } })}>
                        {s.status === "suspended" ? "再開" : "停止"}
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => dispatch({ type: "sellerStaffRemove", id: s.id })}>
                        削除
                      </button>
                    </div>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card stack-sm">
        <h3>操作ログ</h3>
        {logs.length ? logs.map((l) => (
          <div key={`${l.at}${l.action}`} className="small">
            <span className="sub">{l.at}</span>　{l.actor}：{l.action}
          </div>
        )) : <div className="small sub">記録はまだありません</div>}
      </div>
    </>
  );
}
