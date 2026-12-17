"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { DealTable } from "@/components/deals-table";
import { PageHead } from "@/components/shell";
import { Tabs } from "@/components/ui";
import { useSession, useStore } from "@/lib/store";

function Inner() {
  const { state } = useStore();
  const { seller } = useSession();
  const sp = useSearchParams();
  const router = useRouter();
  const tab = sp.get("tab") || "active";
  const mine = state.deals.filter((d) => d.sellerId === seller.id);
  const groups = {
    active: mine.filter((d) => !["reviewed", "paid_out", "cancelled"].includes(d.status)),
    requested: mine.filter((d) => d.status === "requested"),
    payment_confirmed: mine.filter((d) => d.status === "payment_confirmed"),
    done: mine.filter((d) => ["reviewed", "paid_out"].includes(d.status)),
    cancelled: mine.filter((d) => d.status === "cancelled"),
  };
  return (
    <>
      <PageHead title="取引" desc="購入申請への見積回答、発送の登録、メッセージを行います。" />
      <Tabs
        value={tab}
        onChange={(v) => router.replace(`/seller/deals?tab=${v}`)}
        tabs={[
          { id: "active", label: "進行中", count: groups.active.length },
          { id: "requested", label: "見積回答待ち", count: groups.requested.length },
          { id: "payment_confirmed", label: "発送待ち", count: groups.payment_confirmed.length },
          { id: "done", label: "完了", count: groups.done.length },
          { id: "cancelled", label: "キャンセル", count: groups.cancelled.length },
        ]}
      />
      <DealTable deals={groups[tab] || []} basePath="/seller/deals" show={["buyer"]} />
    </>
  );
}

export default function SellerDeals() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
