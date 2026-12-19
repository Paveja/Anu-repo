'use client';

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">
      <section className="border-border bg-card text-card-foreground w-full max-w-xl rounded-[var(--radius-container)] border p-6 shadow-sm sm:p-8">
        <h1 className="font-heading mb-2 text-3xl font-semibold tracking-tight text-balance">
          The calculator hit a snag
        </h1>
        <p className="text-muted-foreground mb-6 text-base text-pretty">
          Try again to return to the addition form.
        </p>
        <button
          className="rounded-control bg-primary text-primary-foreground focus-visible:ring-ring focus-visible:ring-offset-card min-h-12 px-5 text-base font-semibold transition-transform hover:brightness-110 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98]"
          onClick={reset}
          type="button"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
