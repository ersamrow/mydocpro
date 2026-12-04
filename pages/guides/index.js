import Link from "next/link";
import { Card, ToolLayout } from "../../components/ui.js";
import SeoHead from "../../components/SeoHead.js";
import { articles } from "../../src/data/guides.js";
import { guideSeo } from "../../src/guide-seo.js";
import { examLinks } from "../../src/routes.js";
export default function Guides() {
  return (
    <>
      <SeoHead meta={guideSeo()} />
      <ToolLayout className="workspace information-page">
        <Card as="article" className="tool-guide">
          <h1>Practical photo and PDF guides</h1>
          <p>
            Choose a guide by the problem you are solving. These articles
            explain how the tools change your files and what to inspect before
            submitting an application. They separate general image and document
            techniques from official application rules, which must be checked
            against the current notice.
          </p>
          <h2>Prepare a clearer attachment</h2>
          <p>
            Start with the original photo or scan and keep it unchanged. For an
            image, decide the crop and required dimensions before applying the
            final compression. For a PDF, arrange the pages before trying to
            reduce its size. A downloaded file can look different from an
            enlarged editing preview, so open the export and check the smallest
            important details.
          </p>
          <ul>
            {articles.map((a) => (
              <li key={a.slug}>
                <h2>
                  <Link href={`/guides/${a.slug}`}>{a.title}</Link>
                </h2>
                <p>{a.description}</p>
              </li>
            ))}
          </ul>
          <h2>Use requirements from the receiving organisation</h2>
          <p>
            A preset is a convenient starting point, not an approval
            certificate. Check the attachment field for its format, width,
            height, minimum bytes and maximum bytes. Live capture instructions
            are separate from saved-photo instructions. Our exam checklists link
            to official sources and show their verification status; a TODO means
            that claim still needs a source check.
          </p>
          <p>
            If an article is unclear, send its URL and the sentence you want
            clarified through <Link href="/contact">Contact</Link>. Include the
            official notice link for a requirement correction, without attaching
            your personal documents. The <Link href="/updates">update log</Link>{" "}
            records changes to the site and its guidance.
          </p>
        </Card>
      </ToolLayout>
    </>
  );
}
export function getStaticProps() {
  return { props: { id: "guides", examLinks } };
}
