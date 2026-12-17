"use client";

import { useState } from "react";
import { Forbidden, PageHead } from "@/components/shell";
import { Badge } from "@/components/ui";
import { useSession, useStore } from "@/lib/store";

const ROLES = [
  ["super", "スーパー管理者", "すべての操作、A&Gスタッフ管理、手数料率などの設定"],
  ["admin", "管理者", "審査、商品・取引・チャットの閲覧、出品停止、アカウント停止、通報対応"],
  ["accounting", "経理", "入金確認、販売者への支払い、売上・手数料の集計"],
  ["operator", "オペレーター", "商品・取引・チャット・通報の閲覧、メモの記入"],
];

export default function AdminStaff() {
  const { state, dispatch } = useStore();
  const { admin } = useSession();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("operator");
  if (admin.role !== "super") return <Forbidden />;
  return (
    <>
      <PageHead title="A&Gスタッフ" desc="招待したスタッフには登録用URLがメールで届きます。" />
      <div className="card stack">
        <div className="row" style={{ alignItems: "flex-end" }}>
          <label className="field" style={{ flex: 2, minWidth: 220 }}>
            メールアドレス
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="field" style={{ flex: 1, minWidth: 160 }}>
            役割
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r[0]} value={r[0]}>
                  {r[1]}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="btn btn-primary" disabled={!email.includes("@")} onClick={() => { dispatch({ type: "inviteAdminStaff", email, role }); setEmail(""); }}>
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
            {state.adminStaff.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td className="small">{s.email}</td>
                <td>
                  <select value={s.role} disabled={s.id === admin.id} onChange={(e) => dispatch({ type: "adminStaffPatch", id: s.id, patch: { role: e.target.value } })} style={{ height: 34, width: 160 }}>
                    {ROLES.map((r) => (
                      <option key={r[0]} value={r[0]}>
                        {r[1]}
                      </option>
                    ))}
                  </select>
                </td>
                <td>{s.status === "active" ? <Badge tone="green">有効</Badge> : s.status === "invited" ? <Badge tone="amber">招待中</Badge> : <Badge tone="red">停止</Badge>}</td>
                <td>
                  {s.id !== admin.id ? (
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "adminStaffPatch", id: s.id, patch: { status: s.status === "suspended" ? "active" : "suspended" } })}>
                      {s.status === "suspended" ? "再開" : "停止"}
                    </button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
