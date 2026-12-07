'use client';

/** Last-resort boundary for errors inside the root layout itself. Must render its own <html>/<body>. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', textAlign: 'center', padding: '4rem 1.25rem' }}>
        <h1>Something went wrong</h1>
        <p>Please refresh the page or try again in a moment.</p>
        <button type="button" onClick={reset} style={{ marginTop: '1.5rem', padding: '0.75rem 1.5rem' }}>
          Try again
        </button>
      </body>
    </html>
  );
}
