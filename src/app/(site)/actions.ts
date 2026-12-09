'use server';

import { headers } from 'next/headers';
import { processForm, type FormKind } from '@/lib/forms/contactForms';
import type { FormState } from '@/lib/forms/formState';
import { sendLead } from '@/lib/mail/sendLead';

const SUCCESS: Record<FormKind, string> = {
  inquiry: 'Thank you — your request has been sent. Our team will get back to you.',
  whistle: 'Thank you — your report has been received and will be handled confidentially.',
};

async function submit(form: FormKind, prev: FormState, formData: FormData): Promise<FormState> {
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown';

  const outcome = processForm(form, formData, prev, { ip });
  if (outcome.kind === 'error') return outcome.state;

  if (outcome.kind === 'ok') {
    try {
      await sendLead(outcome.lead);
    } catch (err) {
      console.error(`[${form}] delivery failed`, err);
      return {
        status: 'error',
        message: 'Sorry — we could not send your message just now. Please try again shortly, or email inquiry@ecopack.com.pk.',
        values: outcome.values,
        attempt: prev.attempt + 1,
      };
    }
  }

  return { status: 'success', message: SUCCESS[form], attempt: prev.attempt + 1 };
}

export async function submitInquiry(prev: FormState, formData: FormData) {
  return submit('inquiry', prev, formData);
}

export async function submitWhistle(prev: FormState, formData: FormData) {
  return submit('whistle', prev, formData);
}
