'use client';

import { useState, type FormEvent } from 'react';

/* The central forms service (github.com/ghanithan/forms): it stores the message
   and emails it to me. Only this site's origins may post to this address. */
const ENDPOINT = 'https://forms.ghanithan.com/v1/ghanithan/contact';

type Status = { kind: 'idle' | 'sending' | 'ok' | 'bad'; text: string };

const field =
  'w-full rounded-[3px] border border-rule bg-transparent px-3 py-2 text-[15px] text-ink placeholder:text-muted/70 focus:border-signal focus:outline-none';
const label = 'flex flex-col gap-1.5 text-sm font-medium';
const hint = 'font-normal text-muted';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle', text: '' });

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    data.page = location.href;
    setStatus({ kind: 'sending', text: 'Sending…' });
    try {
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (r.ok) {
        form.reset();
        setStatus({ kind: 'ok', text: 'Thanks, your message was sent. I’ll reply by email.' });
      } else if (r.status === 429) {
        setStatus({ kind: 'bad', text: 'Too many messages from here just now. Please try again in a few minutes.' });
      } else {
        const body = (await r.json().catch(() => ({}))) as { error?: string };
        setStatus({ kind: 'bad', text: `That didn’t go through${body.error ? `: ${body.error}` : ''}.` });
      }
    } catch {
      setStatus({ kind: 'bad', text: 'Couldn’t reach the server. Check your connection, or use email instead.' });
    }
  }

  return (
    <form onSubmit={send} noValidate className="mt-5 grid max-w-2xl gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Name
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <label className={label}>
        <span>
          Mobile number <span className={hint}>(optional)</span>
        </span>
        <input
          name="mobile"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={30}
          pattern="\+?[\d \.\-\(\)]{7,30}"
          placeholder="+[country code] [phone number]"
          className={`${field} sm:max-w-[calc(50%-0.5rem)]`}
        />
      </label>
      <label className={label}>
        Message
        <textarea name="message" required minLength={2} maxLength={5000} rows={6} className={field} />
      </label>
      {/* Left empty by people; bots fill it in. */}
      <label className="absolute -left-[9999px]" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === 'sending'}
          className="rounded-[3px] bg-signal px-4 py-2 text-sm font-medium text-ground disabled:opacity-60"
        >
          Send
        </button>
        <p
          role="status"
          className={`text-sm ${status.kind === 'bad' ? 'font-medium text-ink' : status.kind === 'ok' ? 'text-signal' : 'text-muted'}`}
        >
          {status.text}
        </p>
      </div>
    </form>
  );
}
