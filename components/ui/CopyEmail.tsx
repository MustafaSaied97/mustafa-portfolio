'use client';
import { useEffect, useRef, useState } from 'react';
const email = 'mustafasaied749@gmail.com';
export function CopyEmail() {
  const [status, setStatus] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Email copied.');
    } catch {
      setStatus(email);
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(''), 5000);
  }
  return (
    <>
      <button
        className="copy-email"
        aria-label="Copy email address"
        onClick={copy}
      >
        Copy email <span>+</span>
      </button>
      <span className="copy-status" role="status" aria-live="polite">
        {status}
      </span>
    </>
  );
}
