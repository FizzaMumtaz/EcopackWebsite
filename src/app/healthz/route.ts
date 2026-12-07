export const dynamic = 'force-dynamic';

/** Health check for uptime monitors and deploy scripts. Exposes no secrets. */
export function GET() {
  return Response.json(
    {
      status: 'ok',
      version: process.env.APP_VERSION ?? 'dev',
      release: process.env.APP_RELEASE_ID ?? null,
      time: new Date().toISOString(),
    },
    { headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } },
  );
}
