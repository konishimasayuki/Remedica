"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { ManageShell } from "@/components/shell";
import { useSession, useStore } from "@/lib/store";

const ROLE_JA = { owner: "オーナー", manager: "マネージャー", staff: "スタッフ" };

export default function SellerLayout({ children }) {
  const { state, dispatch } = useStore();
  const { staff, seller } = useSession();
  const path = usePathname();
  const router = useRouter();
  const open = path === "/seller/login" || path === "/seller/signup" || path === "/seller/reset";

  useEffect(() => {
    if (!open && !staff) router.replace("/seller/login");
  }, [open, staff, router]);

  if (open) return children;
  if (!staff) return null;

  const role = staff.role;
  const sid = seller.id;
  const waitQuote = state.deals.filter((d) => d.sellerId === sid && d.status === "requested").length;
  const waitShip = state.deals.filter((d) => d.sellerId === sid && d.status === "payment_confirmed").length;
  const inq = state.inquiries.filter((q) => q.sellerId === sid && !q.replied).length;

  const nav = [
    { href: "/seller", label: "ダッシュボード" },
    { href: "/seller/items", label: "商品" },
    { href: "/seller/deals", label: "取引", count: waitQuote + waitShip },
    { href: "/seller/inquiries", label: "問い合わせ", count: inq },
    ...(role !== "staff" ? [{ href: "/seller/payouts", label: "売上・支払い" }] : []),
    ...(role === "owner" ? [{ href: "/seller/profile", label: "会社情報・販売者ページ" }] : []),
    ...(role === "owner" ? [{ href: "/seller/apply", label: "審査書類" }] : []),
    ...(role === "owner" ? [{ href: "/seller/staff", label: "スタッフ" }] : []),
    ...(role !== "staff" ? [{ href: "/seller/blocks", label: "通報・ブロック" }] : []),
  ];

  return (
    <ManageShell
      sub="販売者管理"
      home="/seller"
      nav={nav}
      user={`${seller.name}｜${staff.name}（${ROLE_JA[role]}）`}
      onLogout={() => {
        dispatch({ type: "sellerLogout" });
        router.replace("/seller/login");
      }}
    >
      {seller.status !== "approved" ? (
        <div className="notice notice-warn">
          審査中です。承認されると商品の出品ができます（下書きの登録はできます）。
        </div>
      ) : null}
      {children}
    </ManageShell>
  );
}
