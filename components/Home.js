import { Button, Card } from "./ui.js";
import ResizeFaqs from "./ResizeFaqs.js";
import { homeFaqs } from "../src/tool-faqs.js";
import TrustBadges from "./TrustBadges.js";
import ExamLinks from "./ExamLinks.js";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { Icon } from "./Shared.js";
import ToolCards from "./ToolCards.js";
import { tools } from "../src/tools.js";
import { photoSizes, photoSizeHref } from "../src/photo-sizes.js";
const featured = [
  "compress-image",
  "resize-image",
  "merge-pdf",
  "compress-pdf",
  "jpg-to-pdf",
  "signature",
];
const catalog = [
  ...featured.map((id) => tools.find((t) => t[0] === id)),
  ...tools.filter((t) => !featured.includes(t[0])),
];
function category([id, , , group]) {
  return ["signature", "sign-pdf"].includes(id) ? "signature" : group;
}
export default function Home({ cards, examLinks }) {
  const router = useRouter();
  const [recent, setRecent] = useState([]);
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem("mdp-recent") || "[]");
      setRecent(
        ids
          .map((id) => tools.find((t) => t[0] === id))
          .filter(Boolean)
          .slice(0, 4),
      );
    } catch {}
  }, []);
  const [filter, setFilter] = useState("all"),
    [search, setSearch] = useState("");
  useEffect(() => {
    // Keep text entered into the prerendered input before React was ready.
    const value = document.getElementById("search")?.value;
    if (value) setSearch(value);
  }, []);
  useEffect(() => {
    const hash = router.asPath.split("#")[1];
    setFilter(["image", "pdf"].includes(hash) ? hash : "all");
    if (hash) document.getElementById("tools")?.scrollIntoView();
  }, [router.asPath]);
  const shown = catalog.filter(
    (t) =>
      (filter === "all" || category(t) === filter) &&
      `${t[1]} ${t[2]}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <section className="hero">
        <div>
          <h1>Free image & PDF tools</h1>
          <p>Prepare photos, signatures and documents for online forms.</p>
          <div className="search">
            <Icon name="search" />
            <input
              id="search"
              aria-label="Search tools"
              type="search"
              placeholder="Search tools, e.g. resize or merge"
              onKeyDown={(e) => {
                if (e.key === "Enter")
                  document.querySelector("#grid .card")?.focus();
              }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <Button
                type="button"
                className="clear-search"
                aria-label="Clear search"
                onClick={() => {
                  setSearch("");
                  document.getElementById("search")?.focus();
                }}
              >
                ×
              </Button>
            )}
          </div>
          <TrustBadges toolId="" />
        </div>
        <div className="art" aria-hidden="true">
          <div className="orbit" />
          <div className="paper">
            <div className="paper-badge">PDF</div>
            <hr />
            <hr />
            <hr />
            <hr />
          </div>
          <div className="photo">
            <div className="landscape">
              <div className="sun" />
              <div className="hill" />
              <div className="hill second" />
            </div>
            <small>just the right size ✦</small>
          </div>
          <span className="float done">
            <Icon name="circle-check" /> Ready to upload
          </span>
          <span className="float safe">
            <Icon name="shield-check" /> Stays on your device
          </span>
          <span className="spark">✧</span>
        </div>
      </section>
      <main className="main" id="tools">
        {recent.length > 0 && !search && (
          <div className="recent-tools">
            <strong>Recently used</strong>
            {recent.map(([id, title]) => (
              <Link href={"/" + id} key={id}>
                {title}
              </Link>
            ))}
            <Button
              className="secondary"
              onClick={() => {
                setRecent([]);
                try {
                  localStorage.removeItem("mdp-recent");
                } catch {}
              }}
            >
              Clear history
            </Button>
          </div>
        )}
        <div className="section-head">
          <div>
            <h2>{search ? "Search results" : "Browse tools"}</h2>
          </div>
        </div>
        <div className="filters">
          {[
            ["all", "All tools", "grid2x2"],
            ["image", "Image tools", "image"],
            ["pdf", "PDF tools", "file-text"],
            ["special", "Exam photos", "sparkles"],
            ["signature", "Signatures", "pen-line"],
          ].map(([id, label, icon]) => (
            <Button
              key={id}
              aria-pressed={filter === id}
              className={"filter " + (filter === id ? "active" : "")}
              onClick={() => setFilter(id)}
            >
              <Icon name={icon} />
              {label}
              <span className="count">
                {id === "all"
                  ? tools.length
                  : tools.filter((t) => category(t) === id).length}
              </span>
            </Button>
          ))}
          <span className="result-count" role="status">
            {shown.length} {shown.length === 1 ? "tool" : "tools"} available
          </span>
        </div>
        <ToolCards shown={shown} cards={cards}>
          {!shown.length && (
            <div className="empty">
              <h3>No matching tools</h3>
              <p>Try “photo” or “PDF”, or browse the full toolkit.</p>
              <Button
                className="secondary"
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                  document.getElementById("search")?.focus();
                }}
              >
                Show all tools
              </Button>
            </div>
          )}
        </ToolCards>
        <ExamLinks exams={examLinks} />
        <div className="quick">
          <Icon name="zap" />
          <strong>IN A HURRY?</strong>
          <div className="quick-links">
            {[
              ["compress-image?kb=20", "Photo under 20 KB"],
              ["compress-image?kb=50", "Photo under 50 KB"],
              ["resize-image", "Resize in cm"],
              ...photoSizes.map((size) => [
                photoSizeHref(size).slice(1),
                size.label,
              ]),
              ["cm-to-pixels", "CM to pixels"],
              ["merge-pdf", "Merge PDFs"],
              ["passport-sheet", "Passport photos"],
            ].map(([id, label]) => (
              <Link
                prefetch={
                  id.startsWith("resize-image/") || id === "cm-to-pixels"
                    ? false
                    : undefined
                }
                className="chip"
                key={id}
                href={"/" + id}
              >
                {label}
              </Link>
            ))}
          </div>
          <span className="arrow">
            <Icon name="arrow-up-right" />
          </span>
        </div>

        <Card className="tool-guide">
          <h2>Choose a tool for your application documents</h2>
          <ul>
            <li>
              <Link href="/cm-to-pixels">Convert cm to pixels</Link> at the DPI
              on your form, then{" "}
              <Link href="/resize-image">
                resize the photo to fit a KB limit
              </Link>
              . For a 35 × 45 mm portrait, start with the{" "}
              <Link href="/resize-image/3-5x4-5-cm" prefetch={false}>
                3.5 × 4.5 cm photo preset
              </Link>{" "}
              and check your form’s requirements.
            </li>
            <li>
              Use the <Link href="/scan-pdf">online document scanner</Link> to
              turn paper certificates into a PDF. If the pages are out of order,{" "}
              <Link href="/organize-pdf">rearrange or rotate PDF pages</Link>{" "}
              before submitting.
            </li>
            <li>
              <Link href="/merge-pdf">Combine PDFs and images</Link> when the
              form allows one attachment. Check page order and file size before
              uploading the final copy.
            </li>
            <li>
              <Link href="/join-images">
                Join Aadhaar front and back for A4 printing
              </Link>{" "}
              with the matching preset. Adjust the margins and check that both
              sides are readable.
            </li>
          </ul>
          <p>
            For other applications, browse the{" "}
            <Link href="/exam-photo">photo presets and upload checklists</Link>.
          </p>
        </Card>
        <div className="trust">
          <span className="tool-icon">
            <Icon name="shield-check" />
          </span>
          <div>
            <h3>Your documents are personal. Let’s keep them that way.</h3>
            <p>
              Every file is processed right in your browser. No uploads, no
              accounts, no files stored on our servers.
            </p>
          </div>
          <span className="badge">Private by design</span>
        </div>
        <Card className="tool-guide">
          <ResizeFaqs faqs={homeFaqs} />
        </Card>
      </main>
    </>
  );
}
