"use client";

import Link from "next/link";
import { useState } from "react";
import { ItemTable } from "@/components/items";
import { PageHead } from "@/components/shell";
import { Tabs } from "@/components/ui";
import { itemText, useSession, useStore } from "@/lib/store";

export default function AdminItems() {
  const { state, dispatch } = useStore();
  const { admin } = useSession();
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const mgr = ["super", "admin"].includes(admin.role);
  let list = state.items;
  if (tab === "ag") list = list.filter((i) => i.sellerId === "s0");
  else if (tab !== "all") list = list.filter((i) => i.status === tab);
  if (q) list = list.filter((i) => `${i.id} ${i.maker} ${i.model} ${itemText(i, "ja").name}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="商品・運営の出品" desc="出品はA&Gの事前承認なしで即公開。問題のある商品は通報と巡回で出品停止にします。">
        {mgr ? (
          <Link href="/admin/items/new" className="btn btn-primary">
            ＋ 運営の出品
          </Link>
        ) : null}
      </PageHead>
      <div className="filters">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="商品番号・メーカー・型式・商品名" />
        {tab === "ag" && mgr ? (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "hideAgItems" })}>
            A&amp;Gの商品をまとめて非公開
          </button>
        ) : null}
      </div>
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "all", label: "すべて", count: state.items.length },
          { id: "listed", label: "出品中" },
          { id: "negotiating", label: "商談中" },
          { id: "suspended", label: "出品停止" },
          { id: "draft", label: "下書き" },
          { id: "ag", label: "A&Gの出品", count: state.items.filter((i) => i.sellerId === "s0").length },
        ]}
      />
      <ItemTable items={list} mode="admin" basePath="/admin/items" />
    </>
  );
}
