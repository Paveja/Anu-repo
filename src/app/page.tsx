export default function Home() {
  return (
    <main className="grid min-h-svh place-items-center px-6 py-12">
      <section className="border-border bg-card w-full max-w-2xl rounded-[var(--radius-container)] border p-8 shadow-sm sm:p-12">
        <div aria-hidden="true" className="bg-primary mb-8 h-1 w-12 rounded-full" />
        <h1 className="font-heading text-card-foreground text-5xl leading-tight font-semibold tracking-tight text-balance">
          Hello, world.
        </h1>
        <p className="text-muted-foreground mt-4 max-w-prose text-base leading-7 text-pretty">
          Your new app is ready for its next idea.
        </p>
      </section>
    </main>
  );
}
