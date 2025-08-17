import { Link } from "react-router-dom";

export default function ArticleListPage({ articles }) {
  if (!articles || articles.length === 0) {
    return <p>No articles found.</p>;
  }

  return (
    <div>
      {articles.map((a) => (
        <article key={a.name} style={{ marginBottom: "1.5rem" }}>
          <Link to={`/articles/${a.name}`} style={{ textDecoration: "none", color: "inherit" }}>
            <h3>{a.title}</h3>
            <p>
              {a.content[0].length > 150
                ? a.content[0].substring(0, 150) + "..."
                : a.content[0]}
            </p>
          </Link>
        </article>
      ))}
    </div>
  );
}
