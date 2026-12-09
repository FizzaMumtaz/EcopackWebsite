'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { ROUTES } from '@/content/routes';
import { processQuote, type QuoteState } from '@/lib/forms/quote';
import { sendLead } from '@/lib/mail/sendLead';

export async function submitQuote(prev: QuoteState, formData: FormData): Promise<QuoteState> {
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown';

  const outcome = await processQuote(formData, prev, { ip });
  if (outcome.kind === 'error') return outcome.state;

  if (outcome.kind === 'ok') {
    try {
      await sendLead(outcome.lead);
    } catch (err) {
      console.error('[quote] lead delivery failed', err);
      return {
        status: 'error',
        message:
          'Sorry — we could not send your request just now. Please try again in a few minutes, or contact our sales team directly.',
        values: outcome.values,
        attempt: prev.attempt + 1,
      };
    }
  }

  redirect(`${ROUTES.thankYou}?form=quote`);
}
