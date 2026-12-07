'use client';

import { useEffect } from 'react';

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="section-y">
      <div className="container-page max-w-2xl text-center">
        <h1 className="text-h2">Something went wrong</h1>
        <p className="mt-4">Please try again. If the problem continues, contact us.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex min-h-11 items-center rounded-full bg-brand-500 px-6 font-semibold text-white hover:bg-brand-600"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
