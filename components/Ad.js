'use client';
import { useEffect } from 'react';

const CLIENT = 'ca-pub-2006445566626425';

// Shows an ad banner once NEXT_PUBLIC_AD_SLOT is set in Vercel. Renders nothing until then.
export default function Ad() {
  const slot = process.env.NEXT_PUBLIC_AD_SLOT;
  useEffect(() => {
    if (!slot) return;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }, [slot]);
  if (!slot) return null;
  return (
    <div className="adbox">
      <small>Advertisement</small>
      <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={CLIENT}
        data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    </div>
  );
}
