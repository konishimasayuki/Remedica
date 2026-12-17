"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon, Logo, LogoMark } from "@/components/ui";
import { LANGS } from "@/lib/data";
import { useSession, useStore, useT } from "@/lib/store";

export default function BuyerLayout({ children }) {
  const { state, dispatch } = useStore();
  const { t, lang } = useT();
  const { buyer } = useSession();
  const path = usePathname();
  const router = useRouter();
  const [q, setQ] = useState("");

  useEffect(() => {
    const rtl = LANGS.find((l) => l.id === lang)?.rtl;
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    return () => {
      document.documentElement.dir = "ltr";
    };
  }, [lang]);

  // 下メニュー：真ん中がホーム（丸いボタン）
  const nav = [
    { href: "/items", icon: "search", label: t("nav_search") },
    { href: "/favorites", icon: "heart", label: t("nav_fav") },
    { href: "/", icon: "home", label: t("nav_home"), center: true },
    { href: "/deals", icon: "chat", label: t("nav_deals") },
    { href: buyer ? "/mypage" : "/login", icon: "user", label: buyer ? t("nav_mypage") : t("login") },
  ];
  const isOn = (href) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));
  const topNav = [nav[2], nav[0], nav[1], nav[3], nav[4]];

  return (
    <>
      <header className="b-header">
        <div className="b-header-in">
          <div className="b-header-top">
            <Logo href="/" />
            <div className="row" style={{ gap: 4 }}>
              <select aria-label={t("language")} className="lang-select" value={lang} onChange={(e) => dispatch({ type: "lang", lang: e.target.value })}>
                {LANGS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
              <button type="button" className="btn-icon" aria-label="Notifications" onClick={() => dispatch({ type: "toast", text: state.announcements[0]?.title })}>
                <Icon name="bell" size={22} />
              </button>
            </div>
          </div>
          <form
            className="b-search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/items?q=${encodeURIComponent(q)}`);
            }}
          >
            <Icon name="search" size={18} />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search_ph")} aria-label={t("search_ph")} />
          </form>
          <nav className="b-topnav" aria-label="Main">
            {topNav.map((n) => (
              <Link key={n.href} href={n.href} className={isOn(n.href) ? "on" : ""}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="b-main">{children}</main>
      <footer className="b-main" style={{ paddingTop: 0 }}>
        <div className="row small sub" style={{ justifyContent: "center", gap: 16 }}>
          <Link href="/terms">{t("terms")}</Link>
          <Link href="/terms#privacy">{t("privacy")}</Link>
          <Link href="/terms#tokushoho">{t("tokushoho")}</Link>
          <span>© A&amp;G PLANNING CO.,LTD</span>
        </div>
      </footer>
      <nav className="b-bottomnav" aria-label="Main">
        {nav.map((n) =>
          n.center ? (
            <Link key={n.href} href={n.href} className={isOn(n.href) ? "center on" : "center"}>
              <span className="center-btn">
                <LogoMark size={52} />
              </span>
              {n.label}
            </Link>
          ) : (
            <Link key={n.href} href={n.href} className={isOn(n.href) ? "on" : ""}>
              <Icon name={n.icon} size={22} />
              {n.label}
            </Link>
          ),
        )}
      </nav>
    </>
  );
}
