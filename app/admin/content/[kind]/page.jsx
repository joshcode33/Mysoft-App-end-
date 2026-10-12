import ContentManager from "@/components/admin/ContentManager";

export default async function AdminContentPage({ params }) {
  const { kind } = await params;
  return <ContentManager kind={kind} />;
}
