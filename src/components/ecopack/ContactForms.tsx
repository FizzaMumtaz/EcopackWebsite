'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { submitInquiry, submitWhistle } from '@/app/(site)/actions';
import { Icon } from '@/components/Icon';
import { buttonClasses } from '@/components/ui/Button';
import type { Lang } from '@/content/i18n';
import { INITIAL_FORM_STATE, type FormState } from '@/lib/forms/formState';

/** Form wording in both languages (server messages are translated in lib/forms/contactForms). */
const T = {
  name: { en: 'Name', ur: 'نام' },
  email: { en: 'Email', ur: 'ای میل' },
  subject: { en: 'Subject', ur: 'موضوع' },
  comments: { en: 'Comments', ur: 'تفصیل' },
  optional: { en: '(optional)', ur: '(اختیاری)' },
  sending: { en: 'Sending…', ur: 'بھیجا جا رہا ہے…' },
  submitRequest: { en: 'Submit your request', ur: 'اپنی درخواست بھیجیں' },
  submitReport: { en: 'Submit your report', ur: 'اپنی رپورٹ بھیجیں' },
  identity: { en: 'Your identity', ur: 'آپ کی شناخت' },
  giveName: { en: 'Give my name', ur: 'میرا نام ظاہر کریں' },
  anonymous: { en: 'Stay anonymous', ur: 'گمنام رہیں' },
  yourName: { en: 'Your name', ur: 'آپ کا نام' },
  how: { en: 'How may we contact you?', ur: 'ہم آپ سے کیسے رابطہ کریں؟' },
  byEmail: { en: 'Email', ur: 'ای میل' },
  byMobile: { en: 'Mobile number', ur: 'موبائل نمبر' },
  noContact: { en: 'Anonymous — do not contact me', ur: 'گمنام — مجھ سے رابطہ نہ کریں' },
  yourEmail: { en: 'Your email', ur: 'آپ کی ای میل' },
  yourMobile: { en: 'Your mobile number', ur: 'آپ کا موبائل نمبر' },
} as const;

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

function AntiSpam({ startedRef, prefix, lang }: { startedRef: React.RefObject<HTMLInputElement | null>; prefix: string; lang: Lang }) {
  return (
    <>
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor={`${prefix}-website`}>Website</label>
        <input id={`${prefix}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />
      <input type="hidden" name="lang" value={lang} />
    </>
  );
}

function Field({
  id,
  label,
  error,
  children,
  optional,
  lang,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-ink">
        {label}
        {optional ? <span className="font-normal text-muted"> {T.optional[lang]}</span> : <span className="text-red-700"> *</span>}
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

function Submit({ label, lang }: { label: string; lang: Lang }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClasses('primary', 'lg', 'w-full sm:w-auto')}>
      {pending ? T.sending[lang] : label}
      {pending ? null : <Icon name="arrow-right" className="size-5 rtl:rotate-180" />}
    </button>
  );
}

/** "Customer Inquiries & Investor Grievance" form (original fields: name, email, subject, comments). */
export function InquiryForm({ lang = 'en' }: { lang?: Lang }) {
  const [state, action] = useActionState(submitInquiry, INITIAL_FORM_STATE);
  const { startedRef, statusRef } = useFormChrome(state);
  const v = (f: string) => state.values?.[f] ?? '';
  const e = state.fieldErrors ?? {};

  return (
    <form key={state.attempt} action={action} noValidate className="space-y-5">
      <Status state={state} innerRef={statusRef} id="inq-status" />
      <AntiSpam startedRef={startedRef} prefix="inq" lang={lang} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="inq-name" label={T.name[lang]} error={e.name} lang={lang}>
          <input {...aria('inq-name', e.name)} name="name" required autoComplete="name" defaultValue={v('name')} className={inputCls} />
        </Field>
        <Field id="inq-email" label={T.email[lang]} error={e.email} lang={lang}>
          <input {...aria('inq-email', e.email)} name="email" type="email" dir="ltr" required autoComplete="email" defaultValue={v('email')} className={inputCls} />
        </Field>
      </div>
      <Field id="inq-subject" label={T.subject[lang]} error={e.subject} lang={lang}>
        <input {...aria('inq-subject', e.subject)} name="subject" required defaultValue={v('subject')} className={inputCls} />
      </Field>
      <Field id="inq-comments" label={T.comments[lang]} error={e.comments} lang={lang}>
        <textarea {...aria('inq-comments', e.comments)} name="comments" required rows={5} defaultValue={v('comments')} className={inputCls} />
      </Field>
      <Submit label={T.submitRequest[lang]} lang={lang} />
    </form>
  );
}

/** "Whistle Blowing" form — the sender may stay anonymous, as on the original form. */
export function WhistleForm({ lang = 'en' }: { lang?: Lang }) {
  const [state, action] = useActionState(submitWhistle, INITIAL_FORM_STATE);
  const { startedRef, statusRef } = useFormChrome(state);
  const v = (f: string) => state.values?.[f] ?? '';
  const e = state.fieldErrors ?? {};
  const [identity, setIdentity] = useState(v('identity') || 'named');
  const [method, setMethod] = useState(v('contactMethod') || 'email');

  return (
    <form key={state.attempt} action={action} noValidate className="space-y-5">
      <Status state={state} innerRef={statusRef} id="wb-status" />
      <AntiSpam startedRef={startedRef} prefix="wb" lang={lang} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Field id="wb-identity" label={T.identity[lang]} error={e.identity} lang={lang}>
            <select
              {...aria('wb-identity', e.identity)}
              name="identity"
              value={identity}
              onChange={(ev) => setIdentity(ev.target.value)}
              className={inputCls}
            >
              <option value="named">{T.giveName[lang]}</option>
              <option value="anonymous">{T.anonymous[lang]}</option>
            </select>
          </Field>
          {identity === 'named' ? (
            <div className="mt-3">
              <label htmlFor="wb-name" className="sr-only">
                {T.yourName[lang]}
              </label>
              <input
                {...aria('wb-name', e.name)}
                name="name"
                placeholder={T.yourName[lang]}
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
          <Field id="wb-method" label={T.how[lang]} error={e.contactMethod} lang={lang}>
            <select
              {...aria('wb-method', e.contactMethod)}
              name="contactMethod"
              value={method}
              onChange={(ev) => setMethod(ev.target.value)}
              className={inputCls}
            >
              <option value="email">{T.byEmail[lang]}</option>
              <option value="mobile">{T.byMobile[lang]}</option>
              <option value="anonymous">{T.noContact[lang]}</option>
            </select>
          </Field>
          {method !== 'anonymous' ? (
            <div className="mt-3">
              <label htmlFor="wb-contact" className="sr-only">
                {method === 'email' ? T.yourEmail[lang] : T.yourMobile[lang]}
              </label>
              <input
                {...aria('wb-contact', e.contact)}
                name="contact"
                type={method === 'email' ? 'email' : 'tel'}
                placeholder={method === 'email' ? T.yourEmail[lang] : T.yourMobile[lang]}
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

      <Field id="wb-subject" label={T.subject[lang]} error={e.subject} lang={lang}>
        <input {...aria('wb-subject', e.subject)} name="subject" required defaultValue={v('subject')} className={inputCls} />
      </Field>
      <Field id="wb-comments" label={T.comments[lang]} error={e.comments} lang={lang}>
        <textarea {...aria('wb-comments', e.comments)} name="comments" required rows={5} defaultValue={v('comments')} className={inputCls} />
      </Field>
      <Submit label={T.submitReport[lang]} lang={lang} />
    </form>
  );
}
