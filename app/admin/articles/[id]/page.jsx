import ArticleEditor from "@/components/admin/ArticleEditor";

export default async function AdminArticlePage({ params }) {
  const { id } = await params;
  return <ArticleEditor id={id} />;
}
