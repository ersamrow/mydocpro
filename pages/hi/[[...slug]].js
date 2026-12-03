import SeoHead from "../../components/SeoHead.js";
import HindiHome from "../../components/HindiHome.js";
import HindiPhotoGuide from "../../components/HindiPhotoGuide.js";
import HindiResizeGuide from "../../components/HindiResizeGuide.js";
import CmToPixels from "../../components/CmToPixels.js";
import Workspace from "../../components/Workspace.jsx";
import { ToolLayout, Card } from "../../components/ui.js";
import { hindiRouteIds, stripLocale } from "../../src/localization.js";
import { hindiPageSeo } from "../../src/localized-seo.js";
import { photoSizes, sizeSettings, sizePixels } from "../../src/photo-sizes.js";
import { tools } from "../../src/tools.js";
import { examLinks } from "../../src/routes.js";

export default function HindiPage({ id: routeId, size, examLinks }) {
  const id = stripLocale("/" + routeId).slice(1);
  const meta = hindiPageSeo(id);
  return (
    <>
      <SeoHead meta={meta} />
      {!id ? (
        <HindiHome />
      ) : id === "cm-to-pixels" ? (
        <CmToPixels />
      ) : (
        <>
          <Workspace
            key={id}
            tool={tools.find(([id]) => id === "resize-image")}
            examLinks={examLinks}
            metaOverride={meta}
            initialSettings={size ? sizeSettings(size) : undefined}
            headingExtra={
              size ? (
                <p>
                  300 DPI पर {sizePixels(size).join(" × ")} पिक्सेल · 200 DPI पर{" "}
                  {sizePixels(size, 200).join(" × ")} पिक्सेल
                </p>
              ) : undefined
            }
          />
          {size ? (
            <HindiPhotoGuide size={size} />
          ) : (
            <ToolLayout as="section">
              <Card className="tool-guide">
                <HindiResizeGuide />
              </Card>
            </ToolLayout>
          )}
        </>
      )}
    </>
  );
}
export function getStaticPaths() {
  return {
    paths: hindiRouteIds.map((id) => ({
      params: { slug: id ? id.split("/") : [] },
    })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  const id = (params.slug || []).join("/");
  const size =
    photoSizes.find(({ slug }) => id === `resize-image/${slug}`) || null;
  return {
    props: { id: "hi" + (id ? "/" + id : ""), size, examLinks, locale: "hi" },
  };
}
