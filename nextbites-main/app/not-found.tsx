import Link from "next/link";

export default function NotFound() {
  return (
    <main className="home">
      <section className="hero">
        <h1>Recipe not found</h1>
        <p>That recipe may have moved or may not exist.</p>
        <p>
          <Link href="/" className="back">
            ← Browse all recipes
          </Link>
        </p>
      </section>
    </main>
  );
}

