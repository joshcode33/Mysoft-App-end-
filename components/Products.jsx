import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import { api } from "../convex/_generated/api";
import { fetchPublished, pad } from "@/lib/content";

const defaultProducts = [
  {
    number: "01",
    name: "Probs",
    category: "Produit",
    description:
      "Une plateforme intelligente dédiée à la gestion des plaintes et réclamations.",
    href: "/solutions/probs",
  },
  {
    number: "02",
    name: "Mysoft Academia",
    category: "Formation",
    description:
      "Un programme destiné au développement des compétences numériques et technologiques.",
    href: "/solutions/academia",
  },
];

export default async function Products() {
  const published = await fetchPublished(api.solutions.listPublished);
  const products = published.length > 0
    ? published.map((p, i) => ({
        number: pad(i),
        name: p.name,
        category: p.category || p.badge || "Solution",
        description: p.tagline,
        href: `/solutions/${p.slug}`,
      }))
    : defaultProducts;

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">

        <SectionHeading
          eyebrow="Nos solutions"
          title="Des produits conçus pour avoir un impact concret."
          description="Nous développons nos propres solutions pour répondre à des problématiques réelles."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {products.map((product) => (
            <ProductCard
              key={product.name}
              {...product}
            />
          ))}
        </div>

      </div>
    </section>
  );
}