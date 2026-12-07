'use client';
import { useEffect, useState } from 'react';

export default function DownloadWait({ href, seconds = 5 }) {
  const [n, setN] = useState(seconds);
  useEffect(() => {
    if (n <= 0) return;
    const t = setTimeout(() => setN(n - 1), 1000);
    return () => clearTimeout(t);
  }, [n]);
  return n > 0
    ? <p className="muted">Your download will be ready in {n} second{n === 1 ? '' : 's'}…</p>
    : <a className="btn" href={href}>Download PDF now</a>;
}
