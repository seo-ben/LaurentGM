import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CONTACT_INFO } from '../data/content';

export function FloatingWhatsApp({ onOpenBooking }) {
  const { lang } = useLanguage();
  const [showTooltip, setShowTooltip] = useState(false);

  const texts = {
    fr: {
      tooltipBold: "Défi tech ou IA ?",
      tooltipText: " Consultation stratégique avec nos experts (règlement Stripe sécurisé).",
      bookingSubject: "Consultation Stratégique (90 $)",
      whatsappGreeting: "Bonjour Monsieur Laurent, je vous contacte depuis votre site pour discuter de mon projet.",
      ariaLabel: "Discuter avec Monsieur Laurent sur WhatsApp",
      closeLabel: "Fermer"
    },
    en: {
      tooltipBold: "Tech or AI challenge?",
      tooltipText: " Strategic consultation with our senior advisors (secure Stripe checkout).",
      bookingSubject: "Strategic Consultation ($90)",
      whatsappGreeting: "Hello Mr. Laurent, I am reaching out from your website to discuss my project.",
      ariaLabel: "Chat with Mr. Laurent on WhatsApp",
      closeLabel: "Close"
    },
    pt: {
      tooltipBold: "Desafio tech ou IA?",
      tooltipText: " Consultoria estratégica com nossos especialistas (pagamento seguro via Stripe).",
      bookingSubject: "Consultoria Estratégica (US$ 90)",
      whatsappGreeting: "Olá Sr. Laurent, entro em contato pelo seu site para conversar sobre meu projeto.",
      ariaLabel: "Conversar com o Sr. Laurent no WhatsApp",
      closeLabel: "Fechar"
    }
  }[lang] || {
    tooltipBold: "Défi tech ou IA ?",
    tooltipText: " Consultation stratégique avec nos experts (règlement Stripe sécurisé).",
    bookingSubject: "Consultation Stratégique (90 $)",
    whatsappGreeting: "Bonjour Monsieur Laurent, je vous contacte depuis votre site pour discuter de mon projet.",
    ariaLabel: "Discuter avec Monsieur Laurent sur WhatsApp",
    closeLabel: "Fermer"
  };

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(texts.whatsappGreeting)}`;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '8px'
      }}
    >
      {/* Floating high-converting hook pill */}
      {showTooltip && (
        <div
          onClick={() => onOpenBooking(texts.bookingSubject)}
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            padding: '12px 16px',
            boxShadow: 'var(--shadow-xl)',
            border: '1px solid rgba(13, 148, 136, 0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '0.84rem',
            maxWidth: '310px',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.borderColor = 'var(--color-brand-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.borderColor = 'rgba(13, 148, 136, 0.25)';
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-whatsapp)',
              boxShadow: '0 0 6px rgba(37, 211, 102, 0.8)',
              flexShrink: 0
            }}
          />
          <div style={{ flex: 1, color: 'var(--text-primary)', lineHeight: 1.35 }}>
            <strong>{texts.tooltipBold}</strong>{texts.tooltipText}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            aria-label={texts.closeLabel}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-light)',
              cursor: 'pointer',
              padding: '2px',
              display: 'flex',
              alignItems: 'center',
              flexShrink: 0
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Main floating action button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp"
        aria-label={texts.ariaLabel}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(37, 211, 102, 0.45)',
          transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          position: 'relative',
          textDecoration: 'none'
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        {/* Glowing pulse ring */}
        <span
          className="pulse-circle"
          style={{
            position: 'absolute',
            inset: '-4px',
            borderRadius: '50%',
            border: '2px solid var(--color-whatsapp)',
            pointerEvents: 'none'
          }}
        />
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="#ffffff"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>
    </div>
  );
}
