import { Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/contact';

export default function CallButton({ label = 'Ring', className = '' }: { label?: string; className?: string }) {
  return (
    <a href={PHONE_HREF} className={`btn-call ${className}`} aria-label={`Ring Otto på ${PHONE_DISPLAY}`}>
      <Phone className="w-4 h-4" aria-hidden="true" />
      <span>
        {label} <span className="tabular-nums">{PHONE_DISPLAY}</span>
      </span>
    </a>
  );
}
