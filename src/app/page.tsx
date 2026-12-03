'use client';

import { useState } from 'react';

export default function Home() {
  const [hasGreeted, setHasGreeted] = useState(false);

  return (
    <main className="grid min-h-svh place-items-center px-6 py-12">
      <section className="border-border bg-card w-full max-w-2xl rounded-[var(--radius-container)] border p-8 shadow-sm sm:p-12">
        <div aria-hidden="true" className="bg-primary mb-8 h-1 w-12 rounded-full" />
        <h1 className="font-heading text-card-foreground text-5xl leading-tight font-semibold tracking-tight text-balance">
          {hasGreeted ? 'Hello again, world.' : 'Hello, world.'}
        </h1>
        <p className="text-muted-foreground mt-4 max-w-prose text-base leading-7 text-pretty">
          Your new app is ready for its next idea.
        </p>
        <button
          className="bg-primary text-primary-foreground focus-visible:ring-ring mt-8 min-h-11 rounded-[var(--radius-control)] px-5 py-3 font-medium transition duration-150 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98]"
          onClick={() => setHasGreeted(true)}
          type="button"
        >
          {hasGreeted ? 'Hello again' : 'Say hello'}
        </button>
        <p aria-live="polite" className="text-muted-foreground mt-4 min-h-6 text-base">
          {hasGreeted ? 'Thanks for saying hello.' : ''}
        </p>
      </section>
    </main>
  );
}
