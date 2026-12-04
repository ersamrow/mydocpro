import GuidePage from "../../components/GuidePage.js";
import { articles } from "../../src/data/guides.js";
import { examLinks } from "../../src/routes.js";
export default GuidePage;
export function getStaticPaths() {
  return {
    paths: articles.map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  const article = articles.find((a) => a.slug === params.slug);
  return article
    ? { props: { article, id: "guides/" + article.slug, examLinks } }
    : { notFound: true };
}
