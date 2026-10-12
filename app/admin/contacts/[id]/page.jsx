import ContactDetail from "@/components/admin/ContactDetail";

export default async function AdminContactPage({ params }) {
  const { id } = await params;
  return <ContactDetail id={id} />;
}
