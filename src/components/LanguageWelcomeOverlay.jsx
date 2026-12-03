import React, { useEffect, useState } from 'react';
import { Globe, ArrowRight } from 'lucide-react';
import { useLanguage, AVAILABLE_LANGUAGES } from '../i18n/LanguageContext';

const LANGUAGE_TITLES = {
  fr: 'Choisissez votre langue',
  en: 'Choose your language',
  pt: 'Escolha o seu idioma'
};

const LANGUAGE_NAMES = {
  fr: 'Français',
  en: 'English',
  pt: 'Português (Brasil)'
};

export function LanguageWelcomeOverlay({ currentPage }) {
  const { hasSelectedLang, setLang, lang } = useLanguage();
  const [hoveredLang, setHoveredLang] = useState(null);

  const shouldShow = !hasSelectedLang && currentPage !== 'studio';

  useEffect(() => {
    if (!shouldShow) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldShow]);

  if (!shouldShow) return null;

  const activeTitleLang = hoveredLang || lang;
  const activeTitle = LANGUAGE_TITLES[activeTitleLang] || LANGUAGE_TITLES.fr;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeTitle}
      className="lang-welcome-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        backgroundColor: 'rgba(15, 23, 42, 0.38)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        animation: 'langWelcomeFadeIn 0.35s ease-out'
      }}
    >
      <div
        className="lang-welcome-panel"
        style={{
          width: '100%',
          maxWidth: '460px',
          borderRadius: '28px',
          padding: '34px 28px',
          backgroundColor: 'rgba(255, 255, 255, 0.16)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          border: '1px solid rgba(255, 255, 255, 0.32)',
          boxShadow: '0 24px 64px rgba(15, 23, 42, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
          color: '#ffffff',
          textAlign: 'center'
        }}
      >
        {/* Dynamic Title translated on hover */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '26px',
            minHeight: '36px'
          }}
        >
          <Globe size={22} color="#5eead4" style={{ flexShrink: 0 }} />
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.3rem, 3vw, 1.65rem)',
              fontWeight: '800',
              color: '#ffffff',
              margin: 0,
              lineHeight: 1.25,
              textShadow: '0 2px 12px rgba(15, 23, 42, 0.3)',
              transition: 'opacity 0.15s ease'
            }}
          >
            {activeTitle}
          </h1>
        </div>

        {/* Minimal Language Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {AVAILABLE_LANGUAGES.map((l) => {
            const isHighlighted = hoveredLang ? hoveredLang === l.code : l.code === lang;

            return (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                onMouseEnter={() => setHoveredLang(l.code)}
                onMouseLeave={() => setHoveredLang(null)}
                onFocus={() => setHoveredLang(l.code)}
                onBlur={() => setHoveredLang(null)}
                className="lang-welcome-option"
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  padding: '15px 18px',
                  borderRadius: '18px',
                  border: isHighlighted
                    ? '1.5px solid rgba(94, 234, 212, 0.85)'
                    : '1px solid rgba(255, 255, 255, 0.25)',
                  backgroundColor: isHighlighted
                    ? 'rgba(13, 148, 136, 0.34)'
                    : 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  color: '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: isHighlighted
                    ? '0 10px 26px rgba(13, 148, 136, 0.25)'
                    : '0 4px 16px rgba(15, 23, 42, 0.14)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{ fontSize: '1.75rem', lineHeight: 1 }}>{l.flag}</span>
                  <span style={{ fontSize: '1.05rem', fontWeight: '800', color: '#ffffff' }}>
                    {LANGUAGE_NAMES[l.code] || l.label}
                  </span>
                </div>

                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <ArrowRight size={16} color="#ffffff" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes langWelcomeFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .lang-welcome-option:hover {
          transform: translateY(-2px) scale(1.01);
        }
        @media (max-width: 520px) {
          .lang-welcome-panel {
            padding: 26px 18px !important;
            border-radius: 22px !important;
          }
        }
      `}</style>
    </div>
  );
}
