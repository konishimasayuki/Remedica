"use client";

import { useState } from "react";
import { DealTable } from "@/components/deals-table";
import { PageHead } from "@/components/shell";
import { Tabs } from "@/components/ui";
import { useStore } from "@/lib/store";

export default function AdminDeals() {
  const { state } = useStore();
  const [tab, setTab] = useState("active");
  const groups = {
    active: state.deals.filter((d) => !["reviewed", "paid_out", "cancelled"].includes(d.status)),
    awaiting_payment: state.deals.filter((d) => d.status === "awaiting_payment"),
    hold: state.deals.filter((d) => d.hold || d.status === "disputed"),
    done: state.deals.filter((d) => ["reviewed", "paid_out"].includes(d.status)),
    cancelled: state.deals.filter((d) => d.status === "cancelled"),
    all: state.deals,
  };
  return (
    <>
      <PageHead title="取引・チャット" desc="全取引の状態と取引メッセージを確認できます。" />
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "active", label: "進行中", count: groups.active.length },
          { id: "awaiting_payment", label: "入金待ち", count: groups.awaiting_payment.length },
          { id: "hold", label: "保留・トラブル", count: groups.hold.length },
          { id: "done", label: "完了", count: groups.done.length },
          { id: "cancelled", label: "キャンセル", count: groups.cancelled.length },
          { id: "all", label: "すべて", count: groups.all.length },
        ]}
      />
      <DealTable deals={groups[tab]} basePath="/admin/deals" />
    </>
  );
}
