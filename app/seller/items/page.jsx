"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHead } from "@/components/shell";
import { ItemTable } from "@/components/items";
import { Tabs } from "@/components/ui";
import { useSession, useStore } from "@/lib/store";

export default function SellerItems() {
  const { state } = useStore();
  const { seller } = useSession();
  const [tab, setTab] = useState("all");
  const mine = state.items.filter((i) => i.sellerId === seller.id);
  const list = tab === "all" ? mine : mine.filter((i) => i.status === tab);
  const c = (s) => mine.filter((i) => i.status === s).length;
  return (
    <>
      <PageHead title="商品" desc="商品は下書きとして登録し、内容を確認してから「出品」で公開します。">
        <Link href="/seller/items/new" className="btn btn-primary">
          ＋ 商品を登録
        </Link>
      </PageHead>
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "all", label: "すべて", count: mine.length },
          { id: "draft", label: "下書き", count: c("draft") },
          { id: "listed", label: "出品中", count: c("listed") },
          { id: "negotiating", label: "商談中", count: c("negotiating") },
          { id: "sold", label: "売切", count: c("sold") },
          { id: "suspended", label: "出品停止", count: c("suspended") },
        ]}
      />
      <ItemTable items={list} mode="seller" basePath="/seller/items" />
    </>
  );
}
