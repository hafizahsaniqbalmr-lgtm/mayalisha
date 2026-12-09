import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ phone, label = 'Chat with us' }) {
  const href = `https://wa.me/${phone}`;
  return (
    <a className="whatsapp-float" href={href} target="_blank" rel="noreferrer" aria-label="Chat with MAYALISHA on WhatsApp">
      <MessageCircle size={19} />
      <span>{label}</span>
      <b>WhatsApp</b>
    </a>
  );
}
