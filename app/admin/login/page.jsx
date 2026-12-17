"use client";

import { useRouter } from "next/navigation";
import { AuthCard } from "@/components/auth";
import { translate } from "@/lib/i18n";
import { useStore } from "@/lib/store";

const ROLE = { super: "スーパー管理者", admin: "管理者", accounting: "経理", operator: "オペレーター" };

export default function AdminLogin() {
  const { state, dispatch } = useStore();
  const router = useRouter();
  const accounts = state.adminStaff.filter((a) => a.status === "active").map((a) => ({ id: a.id, email: a.email, label: `${a.name}・${ROLE[a.role]}` }));
  return (
    <div className="login-wrap" style={{ background: "#0F172A" }}>
      <AuthCard
        mode="login"
        app="admin"
        sub="A&G管理"
        title="A&Gスタッフ ログイン"
        t={(k) => translate("ja", k)}
        demoAccounts={accounts}
        links={{}}
        onLogin={(id) => {
          dispatch({ type: "adminLogin", id });
          router.push("/admin");
        }}
      />
    </div>
  );
}
