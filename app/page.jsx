import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Products from "@/components/Products";
import Services from "@/components/Services";
import WhyMysoft from "@/components/WhyMysoft";
import Projects from "@/components/Projects";
import Trust from "@/components/Trust";
import FinalCTA from "@/components/FinalCTA";

export const metadata = {
  title: "Solutions technologiques",
  description:
    "Mysoft conçoit des solutions technologiques et accompagne les organisations dans leur transformation numérique.",
};

// Le contenu (services, projets) vient de Convex : page rendue à chaque visite.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Hero />

      <Stats />

      <Products />

      <Services />

      <WhyMysoft />

      <Projects />

      <Trust />

      <FinalCTA />
    </>
  );
}