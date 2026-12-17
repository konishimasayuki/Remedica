"use client";

import { useParams } from "next/navigation";
import { ItemEditor } from "@/components/items";
import { Forbidden } from "@/components/shell";
import { useSession } from "@/lib/store";

// 運営の出品：「A&G企画株式会社」の販売者アカウント（審査済み・手数料0%）として登録する
export default function AgItemEdit() {
  const { id } = useParams();
  const { admin } = useSession();
  if (!["super", "admin"].includes(admin.role)) return <Forbidden />;
  return <ItemEditor key={id} itemId={id} sellerId="s0" basePath="/admin/items" />;
}
