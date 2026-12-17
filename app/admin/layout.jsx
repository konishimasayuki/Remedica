"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { ManageShell } from "@/components/shell";
import { useSession, useStore } from "@/lib/store";

const ADMIN_ROLE_JA = { super: "スーパー管理者", admin: "管理者", accounting: "経理", operator: "オペレーター" };

export default function AdminLayout({ children }) {
  const { state, dispatch } = useStore();
  const { admin } = useSession();
  const path = usePathname();
  const router = useRouter();
  const open = path === "/admin/login";

  useEffect(() => {
    if (!open && !admin) router.replace("/admin/login");
  }, [open, admin, router]);

  if (open) return children;
  if (!admin) return null;
  const r = admin.role;
  const mgr = ["super", "admin"].includes(r);
  const acc = ["super", "accounting"].includes(r);

  const nav = [
    { href: "/admin", label: "ダッシュボード" },
    ...(mgr ? [{ href: "/admin/sellers", label: "販売者・審査", count: state.sellers.filter((s) => s.status === "pending").length }] : []),
    ...(mgr ? [{ href: "/admin/buyers", label: "購入者" }] : []),
    { href: "/admin/items", label: "商品・運営の出品" },
    { href: "/admin/deals", label: "取引・チャット" },
    { href: "/admin/reports", label: "通報", count: state.reports.filter((x) => x.status === "open").length },
    ...(acc ? [{ href: "/admin/payments", label: "入金確認・支払い", count: state.deals.filter((d) => d.status === "awaiting_payment" && d.buyerPaidAt).length }] : []),
    ...(acc ? [{ href: "/admin/sales", label: "売上・手数料" }] : []),
    ...(mgr ? [{ href: "/admin/announcements", label: "お知らせ配信" }] : []),
    ...(r === "super" ? [{ href: "/admin/staff", label: "スタッフ" }, { href: "/admin/logs", label: "操作ログ" }, { href: "/admin/settings", label: "設定" }] : []),
  ];

  return (
    <ManageShell
      dark
      sub="A&G管理"
      home="/admin"
      nav={nav}
      user={`株式会社A&G企画｜${admin.name}（${ADMIN_ROLE_JA[r]}）`}
      onLogout={() => {
        dispatch({ type: "adminLogout" });
        router.replace("/admin/login");
      }}
    >
      {children}
    </ManageShell>
  );
}
