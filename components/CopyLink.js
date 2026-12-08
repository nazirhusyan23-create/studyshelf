'use client';
import { useState } from 'react';
import Icon from '@/components/Icon';

export default function CopyLink() {
  const [ok, setOk] = useState(false);
  return (
    <button className="sbtn" onClick={() => { navigator.clipboard?.writeText(window.location.href); setOk(true); setTimeout(() => setOk(false), 2000); }}>
      <Icon name={ok ? 'check' : 'link'} /> {ok ? 'Link copied' : 'Copy link'}
    </button>
  );
}
