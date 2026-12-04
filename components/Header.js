import { Button } from "./ui.js";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Logo, Icon } from "./Shared.js";
import { tools } from "../src/tools.js";
import PwaControls from "./PwaControls.js";
import { useLocale } from "./Locale.js";
import { isHindiRoute, localizeHref } from "../src/localization.js";
import styles from "./LocaleSwitch.module.css";
export default function Header({ id }) {
  const router = useRouter();
  const { locale, t, href } = useLocale();
  const category = tools.find((tool) => tool[0] === id)?.[3];
  const [hash, setHash] = useState("");
  const [currentPath, setCurrentPath] = useState("/" + (id || ""));
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (router.isReady) setCurrentPath(router.asPath);
  }, [router.isReady, router.asPath]);
  useEffect(() => setHash(router.asPath.split("#")[1] || ""), [router.asPath]);
  useEffect(() => setMenuOpen(false), [router.asPath]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  const active =
    category || (["image", "pdf"].includes(hash) ? hash : !id ? "all" : null);
  const hasHindi = typeof id === "string" && isHindiRoute(id);
  const navigation =
    locale === "hi"
      ? [
          ["all", href("/#tools"), "All tools", "grid2x2"],
          ["image", href("/resize-image"), "Images", "image"],
          ["pdf", "/#pdf", "PDF tools (English)", "file-text"],
          ["special", href("/#photo-sizes"), "Photo presets", "contact-round"],
        ]
      : [
          ["all", "/#tools", "All tools", "grid2x2"],
          ["image", "/#image", "Images", "image"],
          ["pdf", "/#pdf", "PDF tools", "file-text"],
          ["special", "/exam-photo", "Photo presets", "contact-round"],
        ];
  return (
    <header className={`site-header${hasHindi ? ` ${styles.header}` : ""}`}>
      <div className="header-identity">
        <Logo />
        <span className="header-tagline">{t("A little less paperwork.")}</span>
      </div>
      <Button
        type="button"
        className="mobile-menu-toggle"
        aria-label={t(
          menuOpen ? "Close navigation menu" : "Open navigation menu",
        )}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((v) => !v)}
      >
        <Icon name={menuOpen ? "x" : "menu"} />
        <span>{t("Menu")}</span>
      </Button>
      {menuOpen && (
        <button
          type="button"
          className="nav-scrim"
          aria-label={t("Close navigation menu")}
          tabIndex={-1}
          onClick={() => setMenuOpen(false)}
        />
      )}
      <nav
        id="main-navigation"
        className={menuOpen ? "mobile-nav-open" : ""}
        aria-label={t("Main navigation")}
      >
        <Link href="/guides">Guides</Link>
        {navigation.map(([key, path, label, icon]) => (
          <Link
            key={key}
            href={path}
            className={active === key ? "nav-active" : undefined}
            aria-current={active === key ? "location" : undefined}
          >
            <Icon name={icon} />
            <span>{t(label)}</span>
          </Link>
        ))}
      </nav>
      {hasHindi && (
        <div
          className={styles.switcher}
          role="group"
          aria-label={t("Language")}
        >
          {[
            ["en", "English"],
            ["hi", "हिन्दी"],
          ].map(([language, label]) => (
            <Link
              key={language}
              href={localizeHref(currentPath, language)}
              hrefLang={!id ? language : undefined}
              lang={language}
              aria-current={locale === language ? "true" : undefined}
              prefetch={false}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
      <PwaControls />
    </header>
  );
}
