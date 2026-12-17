"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth";
import { useStore, useT } from "@/lib/store";

function Inner() {
  const { state, dispatch } = useStore();
  const { t } = useT();
  const router = useRouter();
  const next = useSearchParams().get("next") || "/mypage";
  const accounts = state.buyers
    .filter((b) => b.status === "active")
    .slice(0, 3)
    .map((b) => ({ id: b.id, email: b.email, label: `${b.name}（${b.company || "個人"}）` }));
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "24px 0" }}>
      <AuthCard
        mode="signup"
        app="buyer"
        title={t("signup")}
        t={t}
        demoAccounts={accounts}
        links={{ login: "/login", signup: "/signup", reset: "/reset" }}
        onLogin={(id) => {
          dispatch({ type: "buyerLogin", id });
          router.push(next);
        }}
      />
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
