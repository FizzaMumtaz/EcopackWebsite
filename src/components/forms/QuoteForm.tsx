'use client';

import { Suspense, useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useSearchParams } from 'next/navigation';
import { submitQuote } from '@/app/(site)/request-a-quote/actions';
import { Icon } from '@/components/Icon';
import { buttonClasses } from '@/components/ui/Button';
import { findItem, formatCapacity } from '@/content/catalogue';
import { COUNTRIES, INDUSTRY_OPTIONS, NECK_OPTIONS, PRODUCT_TYPES, UPLOAD } from '@/content/quote';
import { INITIAL_QUOTE_STATE, type QuoteState, type TextField } from '@/lib/forms/quoteState';

const inputCls =
  'mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 aria-[invalid=true]:border-red-600';

type FieldErrors = NonNullable<QuoteState['fieldErrors']>;

function Field({
  name,
  label,
  required,
  hint,
  errors,
  children,
}: {
  name: keyof FieldErrors;
  label: string;
  required?: boolean;
  hint?: string;
  errors?: FieldErrors;
  children: React.ReactNode;
}) {
  const error = errors?.[name];
  return (
    <div>
      <label htmlFor={`q-${name}`} className="block font-semibold text-ink">
        {label}
        {required ? <span className="text-red-700"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {hint && !error ? (
        <p id={`q-${name}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`q-${name}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** aria wiring for an input whose wrapper is a <Field>. */
function a11y(name: keyof FieldErrors, errors?: FieldErrors, hint = false) {
  const invalid = Boolean(errors?.[name]);
  const describedBy = invalid ? `q-${name}-error` : hint ? `q-${name}-hint` : undefined;
  return { id: `q-${name}`, name, 'aria-invalid': invalid || undefined, 'aria-describedby': describedBy };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClasses('primary', 'lg', 'w-full sm:w-auto')}>
      {pending ? 'Sending…' : 'Send quote request'}
      {pending ? null : <Icon name="arrow-right" className="size-5" />}
    </button>
  );
}

/**
 * Prefills the form from links such as /request-a-quote?product=<slug> or ?industry=<slug>.
 * Lives in its own Suspense boundary so the form itself still renders on the server.
 */
function Prefill({ formRef, onProduct }: { formRef: React.RefObject<HTMLFormElement | null>; onProduct: (slug: string) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const set = (name: string, value: string) => {
      const el = form.elements.namedItem(name);
      if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) {
        if (!el.value) el.value = value;
      } else if (el instanceof RadioNodeList) {
        if (!el.value) el.value = value;
      }
    };
    const industry = params.get('industry');
    if (industry && INDUSTRY_OPTIONS.some((o) => o.value === industry)) set('industry', industry);
    const item = findItem(params.get('product') ?? '');
    if (item) {
      onProduct(item.slug);
      set('product', item.slug);
      set('productType', item.kind === 'bottle' ? 'bottles' : 'preforms');
      set('neck', item.neck);
      if (item.kind === 'bottle') set('capacity', formatCapacity(item.capacityMl));
      else set('preformWeight', `${item.weightG} g`);
    }
    if (params.get('type') === 'export') set('delivery', 'Export — ');
    // Run once per URL; the visitor's own edits take over afterwards.
  }, [params, formRef, onProduct]);
  return null;
}

export function QuoteForm() {
  const [state, action] = useActionState(submitQuote, INITIAL_QUOTE_STATE);
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef<HTMLInputElement>(null);
  const [productSlug, setProductSlug] = useState('');
  const errorRef = useRef<HTMLDivElement>(null);

  // Timestamp is set on the client so cached HTML never carries a stale value.
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, [state.attempt]);
  useEffect(() => {
    if (state.status === 'error') errorRef.current?.focus();
  }, [state]);

  const v = (f: TextField) => state.values?.[f] ?? '';
  const e = state.fieldErrors;
  const product = productSlug ? findItem(productSlug) : undefined;

  return (
    <form
      ref={formRef}
      key={state.attempt}
      action={action}
      noValidate
      className="space-y-8"
      aria-describedby={state.status === 'error' ? 'quote-error' : undefined}
    >
      <Suspense fallback={null}>
        <Prefill formRef={formRef} onProduct={setProductSlug} />
      </Suspense>

      {state.status === 'error' && state.message ? (
        <div
          id="quote-error"
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-5 py-4 font-medium text-red-800"
        >
          {state.message}
        </div>
      ) : null}

      {product ? (
        <p className="flex items-center gap-3 rounded-xl bg-brand-50 px-5 py-4 text-ink">
          <Icon name={product.kind === 'bottle' ? 'bottle' : 'preform'} className="size-6 text-brand-600" />
          <span>
            Quoting for: <strong>{product.name}</strong>
          </span>
        </p>
      ) : null}

      {/* Anti-spam: hidden honeypot + fill-time stamp */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="q-website">Website</label>
        <input id="q-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />
      <input type="hidden" name="product" defaultValue={v('product')} />

      <fieldset className="space-y-6">
        <legend className="font-display text-xl font-semibold text-ink">1. Your details</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field name="company" label="Company name" required errors={e}>
            <input {...a11y('company', e)} required autoComplete="organization" defaultValue={v('company')} className={inputCls} />
          </Field>
          <Field name="name" label="Your name" required errors={e}>
            <input {...a11y('name', e)} required autoComplete="name" defaultValue={v('name')} className={inputCls} />
          </Field>
          <Field name="email" label="Business email" required errors={e}>
            <input {...a11y('email', e)} type="email" required autoComplete="email" defaultValue={v('email')} className={inputCls} />
          </Field>
          <Field name="phone" label="Phone / WhatsApp" required errors={e} hint="Include the country code, e.g. +92">
            <input {...a11y('phone', e, true)} type="tel" required autoComplete="tel" defaultValue={v('phone')} className={inputCls} />
          </Field>
          <Field name="country" label="Country" required errors={e}>
            <select {...a11y('country', e)} required defaultValue={v('country') || 'Pakistan'} className={inputCls}>
              {COUNTRIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field name="industry" label="Industry" errors={e}>
            <select {...a11y('industry', e)} defaultValue={v('industry')} className={inputCls}>
              <option value="">Select an industry</option>
              {INDUSTRY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
              <option value="other">Other</option>
            </select>
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="font-display text-xl font-semibold text-ink">2. What you need</legend>
        <fieldset aria-describedby={e?.productType ? 'q-productType-error' : undefined}>
          <legend className="font-semibold text-ink">
            Product type<span className="text-red-700"> *</span>
          </legend>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PRODUCT_TYPES.map((p) => (
              <label
                key={p.value}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-3 font-medium text-ink has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50"
              >
                <input type="radio" name="productType" value={p.value} defaultChecked={v('productType') === p.value} className="size-4 accent-brand-600" />
                {p.label}
              </label>
            ))}
          </div>
          {e?.productType ? (
            <p id="q-productType-error" className="mt-1.5 text-sm font-medium text-red-700">
              {e.productType}
            </p>
          ) : null}
        </fieldset>
        <div className="grid gap-6 sm:grid-cols-3">
          <Field name="capacity" label="Bottle capacity" errors={e} hint="e.g. 500 ml, 1.5 L">
            <input {...a11y('capacity', e, true)} defaultValue={v('capacity')} className={inputCls} />
          </Field>
          <Field name="preformWeight" label="Preform weight" errors={e} hint="e.g. 23 g">
            <input {...a11y('preformWeight', e, true)} defaultValue={v('preformWeight')} className={inputCls} />
          </Field>
          <Field name="neck" label="Neck finish" errors={e}>
            <select {...a11y('neck', e)} defaultValue={v('neck')} className={inputCls}>
              <option value="">Select a neck finish</option>
              {NECK_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field name="quantity" label="Estimated quantity" required errors={e} hint="e.g. 200,000 pieces per month">
            <input {...a11y('quantity', e, true)} required defaultValue={v('quantity')} className={inputCls} />
          </Field>
          <Field name="application" label="Product to be filled" errors={e} hint="e.g. carbonated drink, mineral water, cooking oil">
            <input {...a11y('application', e, true)} defaultValue={v('application')} className={inputCls} />
          </Field>
        </div>
        <Field name="delivery" label="Delivery location" errors={e} hint="City and country, or port for export orders">
          <input {...a11y('delivery', e, true)} defaultValue={v('delivery')} className={inputCls} />
        </Field>
        <Field name="details" label="Additional requirements" errors={e} hint="Colour, shape, closure, labelling, delivery schedule, samples needed…">
          <textarea {...a11y('details', e, true)} rows={5} defaultValue={v('details')} className={inputCls} />
        </Field>
        <Field
          name="drawing"
          label="Technical drawing or specification"
          errors={e}
          hint={`${UPLOAD.extensions.join(', ').toUpperCase()} — up to ${UPLOAD.maxBytes / 1024 / 1024} MB`}
        >
          <input
            {...a11y('drawing', e, true)}
            type="file"
            accept={UPLOAD.extensions.map((x) => `.${x}`).join(',')}
            className={`${inputCls} file:mr-4 file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:font-semibold file:text-brand-700`}
          />
        </Field>
      </fieldset>

      <div>
        <label className="flex items-start gap-3 text-ink">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={Boolean(e?.consent) || undefined}
            aria-describedby={e?.consent ? 'q-consent-error' : undefined}
            className="mt-1 size-5 shrink-0 accent-brand-600"
          />
          <span>
            I agree that EcoPack may use these details to respond to my request.<span className="text-red-700"> *</span>
          </span>
        </label>
        {e?.consent ? (
          <p id="q-consent-error" className="mt-1.5 text-sm font-medium text-red-700">
            {e.consent}
          </p>
        ) : null}
      </div>

      <SubmitButton />
    </form>
  );
}
