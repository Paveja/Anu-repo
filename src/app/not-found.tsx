import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">
      <section className="border-border bg-card text-card-foreground w-full max-w-xl rounded-[var(--radius-container)] border p-6 shadow-sm sm:p-8">
        <h1 className="font-heading mb-2 text-3xl font-semibold tracking-tight text-balance">
          Page not found
        </h1>
        <p className="text-muted-foreground mb-6 text-base">
          The addition calculator is available from the home page.
        </p>
        <Link
          className="rounded-control bg-primary text-primary-foreground focus-visible:ring-ring focus-visible:ring-offset-card inline-flex min-h-12 items-center px-5 text-base font-semibold transition-transform hover:brightness-110 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98]"
          href="/"
        >
          Go to calculator
        </Link>
      </section>
    </main>
  );
}
