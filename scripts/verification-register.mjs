import { readFileSync, writeFileSync } from "node:fs";
import { exams } from "../src/data/exams.js";
import { articles } from "../src/data/guides.js";
import { sizeEditorial } from "../src/size-editorial.js";
const lines = new Set();
function visit(value) {
  if (typeof value === "string" && value.includes("TODO(verify)"))
    lines.add(value);
  else if (Array.isArray(value)) value.forEach(visit);
  else if (value && typeof value === "object")
    Object.values(value).forEach(visit);
}
visit(exams);
visit(articles);
visit(sizeEditorial);
for (const exam of exams) {
  if (!exam.lastVerified)
    lines.add(
      `TODO(verify): ${exam.shortName} verification date pending — ${exam.officialSite}`,
    );
  if (!exam.scaffold)
    for (const doc of exam.documents) {
      const fields = Object.entries(doc)
        .filter(
          ([key, value]) =>
            typeof value === "number" ||
            key === "format" ||
            key === "physicalSize",
        )
        .map(([key, value]) => `${key}=${value}`)
        .join(", ");
      lines.add(
        `TODO(verify): ${exam.shortName} ${doc.label}: ${fields} — ${exam.officialSite}`,
      );
    }
}
const plan = readFileSync("ADSENSE_PLAN.md", "utf8");
const heading = "\n## Complete rendered verification register";
const start = plan.indexOf(heading);
const end = start < 0 ? -1 : plan.indexOf("\n## ", start + heading.length);
const before = start < 0 ? plan : plan.slice(0, start);
const after = end < 0 ? "" : plan.slice(end);
writeFileSync(
  "ADSENSE_PLAN.md",
  before +
    heading +
    "\nGenerated from current editorial records; repeated aliases are deduplicated. Numeric values below are existing presets to verify, not newly established official requirements.\n\n" +
    [...lines].map((s) => "- " + s).join("\n") +
    "\n" +
    after,
);
