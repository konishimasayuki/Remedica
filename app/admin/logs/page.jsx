"use client";

import { useState } from "react";
import { Forbidden, PageHead } from "@/components/shell";
import { useSession, useStore } from "@/lib/store";

export default function Logs() {
  const { state } = useStore();
  const { admin } = useSession();
  const [q, setQ] = useState("");
  if (admin.role !== "super") return <Forbidden />;
  const list = state.logs.filter((l) => !q || `${l.actor}${l.action}`.includes(q));
  return (
    <>
      <PageHead title="操作ログ" desc="A&G・販売者スタッフの操作の記録（誰が、何を、いつ）" />
      <div className="filters">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="名前・操作で絞り込み" />
      </div>
      <div className="card card-tight table-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>日時</th>
              <th>操作した人</th>
              <th>内容</th>
            </tr>
          </thead>
          <tbody>
            {list.map((l, i) => (
              <tr key={`${l.at}-${i}`}>
                <td className="small num" style={{ whiteSpace: "nowrap" }}>
                  {l.at}
                </td>
                <td className="small">{l.actor}</td>
                <td className="small">{l.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
