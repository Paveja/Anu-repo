'use client';

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="grid min-h-svh place-items-center px-6 py-12">
      <section className="border-border bg-card w-full max-w-2xl rounded-[var(--radius-container)] border p-8 sm:p-12">
        <h1 className="font-heading text-card-foreground text-3xl font-semibold tracking-tight text-balance">
          Something went wrong.
        </h1>
        <p className="text-muted-foreground mt-4 text-base leading-7 text-pretty">
          Please try again.
        </p>
        <button
          className="bg-primary text-primary-foreground focus-visible:outline-ring mt-8 inline-flex min-h-11 items-center rounded-[var(--radius-control)] px-5 py-3 text-base font-medium transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]"
          onClick={reset}
          type="button"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
