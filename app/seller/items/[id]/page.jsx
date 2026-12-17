"use client";

import { useParams } from "next/navigation";
import { ItemEditor } from "@/components/items";
import { useSession } from "@/lib/store";

export default function SellerItemEdit() {
  const { id } = useParams();
  const { seller } = useSession();
  return <ItemEditor key={id} itemId={id} sellerId={seller.id} basePath="/seller/items" />;
}
