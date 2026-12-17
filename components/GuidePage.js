import styles from "./GuidePage.module.css";
import Link from "next/link";
import SeoHead from "./SeoHead.js";
import { Card, ToolLayout } from "./ui.js";
import { guideSeo } from "../src/guide-seo.js";
export default function GuidePage({ article }) {
  return (
    <>
      <SeoHead meta={guideSeo(article.slug)} />
      <ToolLayout className="workspace information-page">
        <Card as="article" className="tool-guide">
          <nav className={styles.navigation} aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/guides">Guides</Link> /{" "}
            {article.title}
          </nav>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
          <p>
            Published by {article.publisher} on{" "}
            <time dateTime={article.published}>{article.published}</time> ·
            Updated <time dateTime={article.updated}>{article.updated}</time>
          </p>
          {article.shortcuts && (
            <ul className="related-tools">
              {article.shortcuts.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          )}
          <nav className={styles.navigation} aria-label="Table of contents">
            <h2>On this page</h2>
            <ol>
              {article.sections.map(([title], i) => (
                <li key={title}>
                  <a href={`#section-${i + 1}`}>{title}</a>
                </li>
              ))}
            </ol>
          </nav>
          {article.sections.map(([title, text], i) => (
            <section key={title} id={`section-${i + 1}`}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
          <aside>
            <h2>Related tools</h2>
            <ul>
              {article.tools.map((id) => (
                <li key={id}>
                  <Link href={`/${id}`}>{id.replaceAll("-", " ")}</Link>
                </li>
              ))}
            </ul>
            {article.exams.length > 0 && (
              <>
                <h2>Application checklists</h2>
                <ul>
                  {article.exams.map((id) => (
                    <li key={id}>
                      <Link href={`/exam-photo/${id}`}>
                        {id.replaceAll("-", " ")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        </Card>
      </ToolLayout>
    </>
  );
}
