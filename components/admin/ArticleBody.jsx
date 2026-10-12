// Affiche le contenu d'un article en TEXTE (jamais en HTML brut : pas d'injection possible).
// Syntaxe : paragraphes séparés par une ligne vide ; « ## » en début de ligne = sous-titre.
export default function ArticleBody({ content }) {
  const blocks = content.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="space-y-5 leading-8 text-base-content/80">
      {blocks.map((block, i) =>
        block.startsWith("## ") ? (
          <h2 key={i} className="pt-4 text-2xl font-bold text-base-content">
            {block.slice(3)}
          </h2>
        ) : (
          <p key={i} className="whitespace-pre-wrap">
            {block}
          </p>
        ),
      )}
    </div>
  );
}
