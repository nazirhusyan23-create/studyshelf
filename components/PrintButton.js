'use client';
export default function PrintButton() {
  return <button className="btn alt noprint" onClick={() => window.print()}>Print or save as PDF</button>;
}
