'use client';
import Icon from '@/components/Icon';

export default function PrintButton() {
  return <button className="sbtn" onClick={() => window.print()}><Icon name="print" /> Print or save as PDF</button>;
}
