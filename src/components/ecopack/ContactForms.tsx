'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { submitInquiry, submitWhistle } from '@/app/(site)/actions';
import { Icon } from '@/components/Icon';
import { buttonClasses } from '@/components/ui/Button';
import { INITIAL_FORM_STATE, type FormState } from '@/lib/forms/formState';

const inputCls =
  'mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/25 aria-[invalid=true]:border-red-600';

function useFormChrome(state: FormState) {
  const startedRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  // Timestamp set on the client so cached HTML never carries a stale value.
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, [state.attempt]);
  useEffect(() => {
    if (state.status !== 'idle') statusRef.current?.focus();
  }, [state]);
  return { startedRef, statusRef };
}

function Status({ state, innerRef, id }: { state: FormState; innerRef: React.RefObject<HTMLDivElement | null>; id: string }) {
  if (state.status === 'idle' || !state.message) return null;
  const ok = state.status === 'success';
  return (
    <div
      id={id}
      ref={innerRef}
      tabIndex={-1}
      role={ok ? 'status' : 'alert'}
      className={`flex items-start gap-3 rounded-xl px-5 py-4 font-medium ${ok ? 'bg-brand-50 text-brand-800' : 'border border-red-300 bg-red-50 text-red-800'}`}
    >
      <Icon name={ok ? 'check-badge' : 'shield'} className="mt-0.5 size-5 shrink-0" />
      {state.message}
    </div>
  );
}

function AntiSpam({ startedRef, prefix }: { startedRef: React.RefObject<HTMLInputElement | null>; prefix: string }) {
  return (
    <>
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor={`${prefix}-website`}>Website</label>
        <input id={`${prefix}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />
    </>
  );
}

function Field({
  id,
  label,
  error,
  children,
  optional,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-ink">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : <span className="text-red-700"> *</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const aria = (id: string, error?: string) => ({
  id,
  'aria-invalid': error ? true : undefined,
  'aria-describedby': error ? `${id}-error` : undefined,
});

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClasses('primary', 'lg', 'w-full sm:w-auto')}>
      {pending ? 'Sending…' : label}
      {pending ? null : <Icon name="arrow-right" className="size-5" />}
    </button>
  );
}

/** "Customer Inquiries & Investor Grievance" form (original fields: name, email, subject, comments). */
export function InquiryForm() {
  const [state, action] = useActionState(submitInquiry, INITIAL_FORM_STATE);
  const { startedRef, statusRef } = useFormChrome(state);
  const v = (f: string) => state.values?.[f] ?? '';
  const e = state.fieldErrors ?? {};

  return (
    <form key={state.attempt} action={action} noValidate className="space-y-5">
      <Status state={state} innerRef={statusRef} id="inq-status" />
      <AntiSpam startedRef={startedRef} prefix="inq" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="inq-name" label="Name" error={e.name}>
          <input {...aria('inq-name', e.name)} name="name" required autoComplete="name" defaultValue={v('name')} className={inputCls} />
        </Field>
        <Field id="inq-email" label="Email" error={e.email}>
          <input {...aria('inq-email', e.email)} name="email" type="email" required autoComplete="email" defaultValue={v('email')} className={inputCls} />
        </Field>
      </div>
      <Field id="inq-subject" label="Subject" error={e.subject}>
        <input {...aria('inq-subject', e.subject)} name="subject" required defaultValue={v('subject')} className={inputCls} />
      </Field>
      <Field id="inq-comments" label="Comments" error={e.comments}>
        <textarea {...aria('inq-comments', e.comments)} name="comments" required rows={5} defaultValue={v('comments')} className={inputCls} />
      </Field>
      <Submit label="Submit your request" />
    </form>
  );
}

/** "Whistle Blowing" form — the sender may stay anonymous, as on the original form. */
export function WhistleForm() {
  const [state, action] = useActionState(submitWhistle, INITIAL_FORM_STATE);
  const { startedRef, statusRef } = useFormChrome(state);
  const v = (f: string) => state.values?.[f] ?? '';
  const e = state.fieldErrors ?? {};
  const [identity, setIdentity] = useState(v('identity') || 'named');
  const [method, setMethod] = useState(v('contactMethod') || 'email');

  return (
    <form key={state.attempt} action={action} noValidate className="space-y-5">
      <Status state={state} innerRef={statusRef} id="wb-status" />
      <AntiSpam startedRef={startedRef} prefix="wb" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Field id="wb-identity" label="Your identity" error={e.identity}>
            <select
              {...aria('wb-identity', e.identity)}
              name="identity"
              value={identity}
              onChange={(ev) => setIdentity(ev.target.value)}
              className={inputCls}
            >
              <option value="named">Give my name</option>
              <option value="anonymous">Stay anonymous</option>
            </select>
          </Field>
          {identity === 'named' ? (
            <div className="mt-3">
              <label htmlFor="wb-name" className="sr-only">
                Your name
              </label>
              <input
                {...aria('wb-name', e.name)}
                name="name"
                placeholder="Your name"
                autoComplete="name"
                defaultValue={v('name')}
                className={inputCls}
              />
              {e.name ? (
                <p id="wb-name-error" className="mt-1.5 text-sm font-medium text-red-700">
                  {e.name}
                </p>
              ) : null}
            </div>
          ) : (
            <input type="hidden" name="name" value="" />
          )}
        </div>

        <div>
          <Field id="wb-method" label="How may we contact you?" error={e.contactMethod}>
            <select
              {...aria('wb-method', e.contactMethod)}
              name="contactMethod"
              value={method}
              onChange={(ev) => setMethod(ev.target.value)}
              className={inputCls}
            >
              <option value="email">Email</option>
              <option value="mobile">Mobile number</option>
              <option value="anonymous">Anonymous — do not contact me</option>
            </select>
          </Field>
          {method !== 'anonymous' ? (
            <div className="mt-3">
              <label htmlFor="wb-contact" className="sr-only">
                {method === 'email' ? 'Your email' : 'Your mobile number'}
              </label>
              <input
                {...aria('wb-contact', e.contact)}
                name="contact"
                type={method === 'email' ? 'email' : 'tel'}
                placeholder={method === 'email' ? 'Your email' : 'Your mobile number'}
                autoComplete={method === 'email' ? 'email' : 'tel'}
                defaultValue={v('contact')}
                className={inputCls}
              />
              {e.contact ? (
                <p id="wb-contact-error" className="mt-1.5 text-sm font-medium text-red-700">
                  {e.contact}
                </p>
              ) : null}
            </div>
          ) : (
            <input type="hidden" name="contact" value="" />
          )}
        </div>
      </div>

      <Field id="wb-subject" label="Subject" error={e.subject}>
        <input {...aria('wb-subject', e.subject)} name="subject" required defaultValue={v('subject')} className={inputCls} />
      </Field>
      <Field id="wb-comments" label="Comments" error={e.comments}>
        <textarea {...aria('wb-comments', e.comments)} name="comments" required rows={5} defaultValue={v('comments')} className={inputCls} />
      </Field>
      <Submit label="Submit your report" />
    </form>
  );
}
