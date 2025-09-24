 import React from 'react';

type FloatingWhatsAppProps = {
  phone?: string; // in international format without +, e.g., 919999999999
  message?: string;
};

const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  phone = '7902081350',
  message = "Hi! I'm interested in your interior design services.",
}) => {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Chat"
      className="fixed z-50 right-4 bottom-4 md:right-6 md:bottom-6 group"
    >
      <div className="relative">
        <span className="absolute -inset-2 rounded-full bg-green-500/30 blur-md opacity-0 group-hover:opacity-100 transition-smooth" />
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-500 flex items-center justify-center shadow-glow hover:scale-105 transition-luxury">
          {/* WhatsApp SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            width="26"
            height="26"
            aria-hidden="true"
            className="fill-white"
          >
            <path d="M19.1 17.6c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.2-1.4-.8-.7-1.4-1.6-1.6-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2.1-.4 0-.6-.1-.1-.7-1.6-.9-2.1-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.3 2.2 3.4 5.4 4.7.8.4 1.5.6 2 .8.8.2 1.6.2 2.2.1.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1 0-.3-.1-.6-.2z" />
            <path d="M26.7 5.3C24 2.6 20.6 1 17 1 9.4 1 3.3 7.1 3.3 14.7c0 2.4.6 4.6 1.7 6.7L3 29l7.8-2c2 1.1 4.3 1.7 6.6 1.7 7.6 0 13.7-6.1 13.7-13.7.1-3.6-1.4-7-4.1-9.7zM17.4 26.3c-2.1 0-4.2-.6-6-1.6l-.4-.2-4.6 1.2 1.2-4.5-.2-.5c-1.1-1.8-1.7-3.9-1.7-6.1 0-6.3 5.1-11.4 11.4-11.4 3 0 5.8 1.2 7.9 3.3s3.3 4.9 3.3 7.9c-.1 6.1-5.2 11.4-11.9 11.9z" />
          </svg>
        </div>
      </div>
    </a>
  );  
};

export default FloatingWhatsApp;


