'use client';

import { useState } from 'react';
import { ArrowRight, CheckIcon } from './icons';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setDone(true);
  }

  if (done) {
    return (
      <div className="flex items-center gap-3 text-ink">
        <CheckIcon className="h-5 w-5 text-gold" />
        <p className="text-sm">Спасибо. Мы на связи.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="group relative max-w-sm">
      <label htmlFor="newsletter-email" className="sr-only">
        Электронная почта
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Ваш e-mail"
        className="field pr-10"
        autoComplete="email"
      />
      <button
        type="submit"
        aria-label="Подписаться"
        className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-ink-soft transition-colors hover:text-ink"
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </form>
  );
}
