"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="home">
      <section className="hero" role="alert">
        <h1>Something went wrong</h1>
        <p>We couldn’t load this page. Try again.</p>
        <button className="retry" onClick={() => reset()}>
          Try again
        </button>
      </section>
    </main>
  );
}

