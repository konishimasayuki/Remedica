"use client";

import { useRouter } from "next/navigation";
import { AuthCard } from "@/components/auth";
import { translate } from "@/lib/i18n";
import { useStore } from "@/lib/store";

const ROLE = { owner: "オーナー", manager: "マネージャー", staff: "スタッフ" };

export default function Page() {
  const { state, dispatch } = useStore();
  const router = useRouter();
  const accounts = state.sellerStaff
    .filter((s) => s.status === "active" && s.sellerId !== "s0")
    .map((s) => ({ id: s.id, email: s.email, label: `${state.sellers.find((x) => x.id === s.sellerId)?.name}・${ROLE[s.role]}` }));
  return (
    <div className="login-wrap">
      <AuthCard
        mode="signup"
        app="seller"
        sub="販売者管理"
        title={"販売者登録"}
        t={(k) => translate("ja", k)}
        demoAccounts={accounts.filter((a) => a.id === "ss6")}
        links={{ login: "/seller/login", signup: "/seller/signup", reset: "/seller/reset" }}
        onLogin={(id, isNew) => {
          dispatch({ type: "sellerLogin", id });
          router.push(isNew ? "/seller/apply" : "/seller");
        }}
      />
    </div>
  );
}
