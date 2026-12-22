import Link from "next/link";
import { Card } from "./ui.js";
import ExamLinks from "./ExamLinks.js";
import WhatsAppChannel from "./WhatsAppChannel.js";
import PhotoSizeLinks from "./PhotoSizeLinks.js";
import { useLocale } from "./Locale.js";
import {
  Files,
  ShieldCheck,
  Check,
  CircleCheck,
  Zap,
  ArrowUpRight,
  Search,
  Grid2x2,
  Image,
  FileText,
  Sparkles,
  Minimize2,
  Expand,
  Replace,
  Crop,
  Scissors,
  FileDown,
  FileImage,
  ContactRound,
  PenLine,
  LayoutGrid,
  Images,
  Layers,
  Type,
  Combine,
  Sun,
  ArrowLeft,
  Upload,
  WandSparkles,
  Menu,
  Trash2,
  ScanFace,
  FileSignature,
  ScanLine,
  X,
} from "lucide-react";
const icons = {
  Menu,
  Files,
  ShieldCheck,
  Check,
  CircleCheck,
  Zap,
  ArrowUpRight,
  Search,
  Grid2x2,
  Image,
  FileText,
  Sparkles,
  Minimize2,
  Expand,
  Replace,
  Crop,
  Scissors,
  FileDown,
  FileImage,
  ContactRound,
  PenLine,
  LayoutGrid,
  Images,
  Layers,
  Type,
  Combine,
  Sun,
  ArrowLeft,
  Upload,
  WandSparkles,
  Trash2,
  ScanFace,
  FileSignature,
  ScanLine,
  X,
};
export function Icon({ name }) {
  const Component =
    icons[name.replace(/(^|-)(\w)/g, (_, dash, c) => c.toUpperCase())] || Files;
  return <Component aria-hidden="true" />;
}
export function Logo() {
  const { t, href } = useLocale();
  return (
    <Link className="brand" href={href("/")} aria-label={t("MyDocPro home")}>
      <img
        className="brand-logo"
        src="/icons/icon.svg"
        width="48"
        height="48"
        alt={t("MyDocPro logo")}
      />
      <span>
        MyDoc<span>Pro</span>
      </span>
    </Link>
  );
}
export function ContentLinks() {
  const { locale, t } = useLocale();
  return (
    <>
      {[
        ["about", "About"],
        ["guides", "Guides"],
        ["help", "Help"],
        ["privacy", "Privacy"],
        ["terms", "Terms"],
        ["contact", "Contact"],
        ["updates", "Updates"],
      ].map(([id, name]) => (
        <Link key={id} href={"/" + id}>
          {t(name)}
          {locale === "hi" ? " (English)" : ""}
        </Link>
      ))}
    </>
  );
}
export function Breadcrumb({ title }) {
  const { t, href } = useLocale();
  return (
    <nav className="breadcrumbs" aria-label={t("Breadcrumb")}>
      <Link href={href("/")}>MyDocPro</Link>
      <span aria-hidden="true"> / </span>
      <span aria-current="page">{title}</span>
    </nav>
  );
}
export function Footer({ examLinks, pageId }) {
  const { t } = useLocale();
  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <Logo />
        <p>{t("Made for your everyday paperwork. Built for your privacy.")}</p>
        <p>
          {t(
            "MyDocPro is free to use. No account, no watermark, and your files stay on your device.",
          )}
        </p>
        <WhatsAppChannel />
        <a
          className="google-source"
          href="https://www.google.com/preferences/favorites?q=mydocpro.co.in"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/brand/google-source.svg"
            width="293"
            height="55"
            loading="lazy"
            alt={t("Add MyDocPro to your favorite sources on Google")}
          />
        </a>
      </div>
      <nav aria-labelledby="footer-projects">
        <h2 id="footer-projects">{t("Our Products")}</h2>
        <div className="footer-projects">
          <Card as="a" href="https://greetlo.in/">
            <strong>
              <span className="footer-product-brand">
                <img
                  src="/brand/greetlo-logo.webp"
                  alt={t("Greetlo logo")}
                  width="640"
                  height="234"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <ArrowUpRight aria-hidden="true" />
            </strong>
            <span>{t("Create and share personalized greeting cards.")}</span>
          </Card>
          <Card as="a" href="https://myledgerpro.in/">
            <strong>
              <span className="footer-product-brand">
                <img
                  src="/brand/myledgerpro-logo.png"
                  alt={t("MyLedgerPro logo")}
                  width="512"
                  height="512"
                  loading="lazy"
                  decoding="async"
                />
                <span aria-hidden="true">MyLedgerPro</span>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </strong>
            <span>{t("Track customer balances, loans, and repayments.")}</span>
          </Card>
        </div>
      </nav>
      <ExamLinks exams={examLinks} footer />
      <PhotoSizeLinks compact={pageId !== "resize-image"} />
      <div className="footer-bottom">
        <nav className="foot-links" aria-label={t("MyDocPro information")}>
          <ContentLinks />
        </nav>
        <small>© {new Date().getFullYear()} MyDocPro</small>
      </div>
    </footer>
  );
}
