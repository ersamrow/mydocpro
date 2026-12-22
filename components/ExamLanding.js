import { Fragment } from "react";
import { Card, ToolLayout } from "./ui.js";
import { examSeo } from "../src/exam-seo.js";
import {
  formatExamDimensions,
  formatExamFileRange,
} from "../src/exam-requirements.js";
import ExamDocumentTool from "./ExamDocumentTool.js";
import ExamChecker from "./ExamChecker.js";
import Disclosure from "./Disclosure.js";
import FaqList from "./FaqList.js";
import SeoHead from "./SeoHead.js";
import TrustBadges from "./TrustBadges.js";
import WhatsAppChannel from "./WhatsAppChannel.js";
import styles from "./ExamLanding.module.css";

const relatedTools = [
  ["/compress-image", "Compress an image"],
  ["/signature", "Clean up a signature"],
  ["/white-background", "Whiten a light photo background"],
  ["/name-date", "Add a name and date"],
];

function Requirements({ exam }) {
  return (
    <section aria-labelledby="requirements-title">
      <h2 id="requirements-title">{exam.shortName} document requirements</h2>
      <div className={styles.tableFrame}>
        <table className={styles.table} aria-labelledby="requirements-title">
          <thead>
            <tr>
              {[
                "Document",
                "Format",
                "File size",
                "Dimensions",
                "Key rules",
              ].map((label) => (
                <th key={label} scope="col">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {exam.documents.map((doc) => (
              <tr key={doc.type}>
                <th scope="row">{doc.label}</th>
                <td>
                  <span className={styles.cellLabel} aria-hidden="true">
                    Format
                  </span>
                  {doc.format}
                </td>
                <td>
                  <span className={styles.cellLabel} aria-hidden="true">
                    File size
                  </span>
                  <div>
                    {formatExamFileRange(doc)}
                    {doc.rangeNote && <div>{doc.rangeNote}</div>}
                  </div>
                </td>
                <td>
                  <span className={styles.cellLabel} aria-hidden="true">
                    Dimensions
                  </span>
                  <div>
                    {formatExamDimensions(doc).map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </td>
                <td>
                  <span className={styles.cellLabel} aria-hidden="true">
                    Key rules
                  </span>
                  <ul>
                    {doc.rules.map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {exam.notes?.map((note) => (
        <p key={note}>{note}</p>
      ))}
    </section>
  );
}

export default function ExamLanding({ exam, relatedExams }) {
  const meta = examSeo(exam);
  const { shortName, livePhoto } = exam;
  const checked = exam.lastVerified;
  const hasDay = checked?.length === 10;
  return (
    <>
      <SeoHead meta={meta} />
      <ToolLayout className={`workspace tool-workspace ${styles.page}`}>
        <div className="tool-heading">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            {meta.breadcrumbs.map(({ name, path }, i) => (
              <Fragment key={path}>
                {i > 0 && <span aria-hidden="true">›</span>}
                {i === meta.breadcrumbs.length - 1 ? (
                  <span aria-current="page">{name}</span>
                ) : (
                  <a href={path}>{name}</a>
                )}
              </Fragment>
            ))}
          </nav>
          <h1>{exam.h1}</h1>
          <p className="intro">{exam.intro}</p>
          <TrustBadges toolId="exam-photo" />
        </div>

        {!exam.scaffold && (
          <div id="exam-prepare">
            <div className="exam-source">
              <strong>
                {checked
                  ? "Requirements checked on " + checked
                  : "General guidance"}
              </strong>
              <a href={exam.sources[0].url}>Read the official notice ↗</a>
              <a href="#ec-title">Check existing files ↓</a>
            </div>
            <ExamDocumentTool key={exam.slug} exam={exam} />
          </div>
        )}
        {!exam.scaffold && (
          <ExamChecker key={"check-" + exam.slug} exam={exam} />
        )}
        {exam.scaffold && (
          <p>
            <a className="button" href="/resize-image">
              Open custom dimensions (confirm values first)
            </a>
          </p>
        )}

        <Card as="article" className={styles.guide}>
          {checked ? (
            <p>
              Requirements checked against{" "}
              <a href={exam.sources[0].url}>{exam.sources[0].label}</a>{" "}
              {hasDay ? "on" : "in"}{" "}
              <time dateTime={checked}>
                {new Date(checked).toLocaleDateString("en-GB", {
                  day: hasDay ? "numeric" : undefined,
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </time>
              . Confirm the rules for your application before submitting.
            </p>
          ) : (
            <p>
              Check the <a href={exam.officialSite}>{shortName} website</a> for
              the current instructions. This checklist has no verified size
              preset.
            </p>
          )}
          <p>Conducting body: {exam.conductingBody}.</p>

          <section className={styles.live} aria-labelledby="live-photo-title">
            <h2 id="live-photo-title">
              {livePhoto.required
                ? `Photo is captured live in the ${shortName} portal`
                : `${shortName} photo capture`}
            </h2>
            <p>{livePhoto.note}</p>
            {livePhoto.tips?.length > 0 && (
              <ul>
                {livePhoto.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            )}
          </section>

          {!exam.scaffold && <Requirements exam={exam} />}
          <WhatsAppChannel />

          <section>
            <h2>How to resize for {shortName}</h2>
            <ol>
              {exam.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
          <Disclosure
            title="Common rejection reasons"
            hint="Avoid these mistakes"
          >
            <ul>
              {exam.rejectionReasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </Disclosure>
          <section id="faq" className={styles.faq}>
            <h2>Frequently asked questions</h2>
            <FaqList
              items={exam.faqs.map(({ question, answer }) => [
                question,
                answer,
              ])}
            />
          </section>
          <Disclosure
            title="Official requirements"
            hint="View source documents"
            className={styles.sources}
          >
            {exam.sources?.length > 0 && (
              <ul>
                {exam.sources.map(({ label, url }) => (
                  <li key={url}>
                    <a href={url} rel="nofollow noopener">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Disclosure>
          <section className={styles.related} aria-labelledby="related-title">
            <h2 id="related-title">Related exams and tools</h2>
            <p>
              <a href="/guides/exam-photo-rejected">
                Diagnose photo rejections
              </a>{" "}
              ·{" "}
              <a href="/guides/photo-vs-signature">
                Prepare photos and signatures separately
              </a>
            </p>
            <ul>
              {relatedExams.map(({ slug, shortName: name }) => (
                <li key={slug}>
                  <a href={`/exam-photo/${slug}`}>{name}</a>
                </li>
              ))}
            </ul>
            <ul>
              {relatedTools.map(([href, name]) => (
                <li key={href}>
                  <a href={href}>{name}</a>
                </li>
              ))}
            </ul>
          </section>
        </Card>
      </ToolLayout>
    </>
  );
}
