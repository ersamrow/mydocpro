import FaqList from "./FaqList.js";
import { useLocale } from "./Locale.js";
export default function ResizeFaqs({ faqs, showHeading = true }) {
  const { t } = useLocale();
  return (
    <section aria-label={t("Frequently asked questions")}>
      {showHeading && <h2>{t("Frequently asked questions")}</h2>}
      <FaqList items={faqs} />
    </section>
  );
}
