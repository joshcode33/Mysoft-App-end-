import Image from "next/image";
import Link from "next/link";
import { api } from "../../convex/_generated/api";
import { fetchPublished } from "@/lib/content";

export const dynamic = "force-dynamic";
import member_1 from "@/public/team/member-1.jpeg"
import member_2 from "@/public/team/member-2.jpeg"
import member_3 from "@/public/team/member-3.jpeg"



const defaultTeam = [
  {
    id: "member-1",
    name: "Josue AKILIMALI",
    role: "Developpeur Frontend, DATA ANALYST",
    image: member_1,
  },
  {
    id: "member-2",
    name: "Merdi MBAZI",
    role: "Communication et Management",
    image: member_2,
  },
  {
    id: "member-3",
    name: "Veron NZOLA",
    role: "Développement backend ( Django), conception de systèmes embarqués robuste et IOT",
    image: member_3,
  },
  {
    id: "member-4",
    name: "Veron NZOLA",
    role: "Développement backend ( Django), conception de systèmes embarqués robuste et IOT",
    image: member_3,
  },
];

function PersonCard({ person, founder = false }) {
  return (
    <div
      className={`group overflow-hidden rounded-[2rem] border border-base-300 bg-base-100 ${
        founder ? "p-4" : ""
      }`}
    >
      {/* PHOTO */}
      <div className="relative aspect-[4/4.5] overflow-hidden rounded-[1.5rem] bg-base-200">
        {person.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={person.photoUrl} alt={person.name} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : person.image ? (
          <Image src={person.image} alt={person.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl font-black text-base-content/20">{person.name.slice(0, 1)}</div>
        )}
      </div>

      {/* INFORMATIONS */}
      <div className="p-5">
        <p className="text-sm font-semibold text-base-content/40">
          {person.role}
        </p>

        <h3 className="mt-2 text-2xl font-black">
          {person.name}
        </h3>

        {person.bio && (
          <p className="mt-3 leading-7 text-base-content/60">
            {person.bio}
          </p>
        )}

        {person.linkedin && (
          <a href={person.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm mt-4 px-0">
            LinkedIn →
          </a>
        )}
      </div>
    </div>
  );
}
export const metadata = {
  title: "Notre équipe",
  description:
    "Découvrez l'équipe de Mysoft et les différents profils qui participent au développement de ses projets et solutions.",
};

export default async function TeamPage() {
  const published = await fetchPublished(api.team.listPublished);
  const team = published.length > 0
    ? published.map((m) => ({
        id: m._id,
        name: m.name,
        role: m.role,
        bio: m.bio,
        linkedin: m.links?.[0]?.url,
        photoUrl: m.photoUrl,
      }))
    : defaultTeam;

  return (
    <div className="bg-base-100">
      {/* =========================
          HERO
      ========================= */}
      <section className="bg-neutral text-neutral-content">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">
            <span className="badge badge-outline border-white/20 px-4 py-3 text-white">
              Notre équipe
            </span>

            <h1 className="mt-8 text-5xl font-black tracking-tight md:text-7xl">
              Les personnes derrière Mysoft.
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-9 text-white/60">
              Une équipe qui réunit plusieurs compétences pour transformer
              des idées en solutions numériques.
            </p>
          </div>
        </div>
      </section>

      {/* =========================
          FONDATEURS
      ========================= */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
            Fondateurs
          </span>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            À l'origine de Mysoft.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-base-content/60">
            Deux étudiants de l'Université Protestante au Congo à l'origine
            de l'idée qui a donné naissance à Mysoft.
          </p>
        </div>

        <div className="mt-12 rounded-[2rem] border border-dashed border-base-300 bg-base-200/40 p-8 md:p-10">
          <h3 className="text-2xl font-black">Profils des fondateurs à compléter</h3>
          <p className="mt-4 max-w-2xl leading-7 text-base-content/60">
            Les noms, biographies, photos et liens professionnels des fondateurs n’ont pas été fournis dans les contenus disponibles. Ils seront ajoutés après validation par Mysoft.
          </p>
        </div>
      </section>

      {/* =========================
          ÉQUIPE
      ========================= */}
      <section className="bg-base-200/50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              L'équipe
            </span>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Des compétences complémentaires.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-base-content/60">
              Des profils complémentaires réunis autour d'une même ambition :
              construire des solutions numériques utiles.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((person) => (
              <PersonCard
                key={person.id}
                person={person}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          DÉPARTEMENTS
      ========================= */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
            Nos pôles
          </span>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Une équipe organisée autour de plusieurs expertises.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {/* WEB */}
          <div className="rounded-[2rem] border border-base-300 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral text-lg font-black text-neutral-content">
              W
            </div>

            <h3 className="mt-8 text-2xl font-black">
              Web & Software
            </h3>

            <p className="mt-4 leading-7 text-base-content/60">
              Conception et développement de solutions et applications
              numériques.
            </p>
          </div>

          {/* IA */}
          <div className="rounded-[2rem] border border-base-300 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral text-lg font-black text-neutral-content">
              AI
            </div>

            <h3 className="mt-8 text-2xl font-black">
              Intelligence artificielle
            </h3>

            <p className="mt-4 leading-7 text-base-content/60">
              Exploration et intégration de l'intelligence artificielle dans
              les produits et projets.
            </p>
          </div>

          {/* COMMUNICATION */}
          <div className="rounded-[2rem] border border-base-300 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral text-lg font-black text-neutral-content">
              C
            </div>

            <h3 className="mt-8 text-2xl font-black">
              Communication
            </h3>

            <p className="mt-4 leading-7 text-base-content/60">
              Communication et valorisation des projets et initiatives de
              Mysoft.
            </p>
          </div>
        </div>
      </section>

      {/* =========================
          CTA
      ========================= */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="rounded-[2rem] bg-base-200 p-8 text-center md:p-16">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
            Collaboration
          </span>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Vous souhaitez travailler avec Mysoft ?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-base-content/60">
            Parlons de votre projet, de votre besoin ou d'une éventuelle
            collaboration.
          </p>

          <Link
            href="/contact"
            className="btn btn-neutral mt-8"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </div>
  );
}
