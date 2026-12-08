'use client';
import { useEffect, useState } from 'react';

export default function ReadProgress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setW(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
    };
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return <div className="progress noprint" style={{ width: `${w}%` }} role="presentation" />;
}
