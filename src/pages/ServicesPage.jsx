import React, { useState } from 'react';
import { MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function ServicesPage({ onOpenBooking }) {
  const { services, pillars, lang } = useLanguage();
  const [activePillar, setActivePillar] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const pageTexts = {
    fr: {
      title: "12 Domaines d’Intervention Technologique & R&D",
      desc: "Une approche pragmatique « locale dans une démarche globale », structurée autour de 3 pôles d'excellence : Innovation & R&D, Performance Industrielle, Digitalisation & Data Science.",
      domainPrefix: "Domaine",
      viewDeliverables: "Voir les livrables",
      lessDetails: "Moins de détails",
      deliverableLabel: "Livrable & Méthode :",
      targetLabel: "Public recommandé :",
      bookBtn: "Prendre Rendez-vous",
      bookTitle: "Prendre rendez-vous avec notre cabinet"
    },
    en: {
      title: "12 Technology & R&D Practice Areas",
      desc: "A pragmatic 'think global, act local' framework structured around 3 pillars: Innovation & R&D, Industrial Performance, Digitalization & Data Science.",
      domainPrefix: "Practice",
      viewDeliverables: "View deliverables",
      lessDetails: "Less details",
      deliverableLabel: "Deliverable & Method:",
      targetLabel: "Target Audience:",
      bookBtn: "Book an Appointment",
      bookTitle: "Book an advisory consultation with our firm"
    },
    pt: {
      title: "12 Áreas de Intervenção Tecnológica e P&D",
      desc: "Uma abordagem pragmática 'pensar global, agir local' estruturada em 3 pilares de excelência: Inovação & P&D, Performance Industrial, Digitalização & Ciência de Dados.",
      domainPrefix: "Área",
      viewDeliverables: "Ver entregáveis",
      lessDetails: "Menos detalhes",
      deliverableLabel: "Entregável & Método:",
      targetLabel: "Público Recomendado:",
      bookBtn: "Agendar Reunião",
      bookTitle: "Agendar consultoria com nossos especialistas"
    }
  };

  const currentTexts = pageTexts[lang] || pageTexts.fr;

  const filteredServices = activePillar === 'all'
    ? services
    : services.filter((s) => s.pillar === activePillar);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div>
      {/* Page Header (NO LABELS ABOVE TITLE) */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">
            {currentTexts.title}
          </h1>
          <p className="page-description">
            {currentTexts.desc}
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '90px' }}>
        {/* Filter Switcher */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '40px'
          }}
        >
          {pillars.map((p) => {
            const isActive = activePillar === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActivePillar(p.id)}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.88rem',
                  fontWeight: '600',
                  padding: '10px 20px',
                  borderRadius: 'var(--radius-full)',
                  border: isActive
                    ? '1px solid var(--color-brand-primary)'
                    : '1px solid var(--border-subtle)',
                  backgroundColor: isActive ? 'var(--color-brand-primary)' : '#ffffff',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? '0 4px 12px rgba(13, 148, 136, 0.25)' : 'var(--shadow-sm)'
                }}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        {/* 12 Services Detailed Grid (NO LABELS ABOVE TITLES) */}
        <div className="grid-3">
          {filteredServices.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                className="card reveal-on-scroll"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: '#ffffff'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: '800', color: 'var(--color-brand-primary)' }}>
                      {currentTexts.domainPrefix} {service.id < 10 ? `0${service.id}` : service.id}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {service.tag}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: '1.2rem',
                      fontWeight: '800',
                      color: 'var(--text-primary)',
                      marginBottom: '12px',
                      lineHeight: 1.3
                    }}
                  >
                    {service.title}
                  </h3>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
                    {service.shortDesc}
                  </p>

                  {isExpanded && (
                    <div
                      style={{
                        padding: '14px',
                        backgroundColor: '#f8fafc',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        marginBottom: '16px',
                        fontSize: '0.85rem'
                      }}
                    >
                      <div style={{ marginBottom: '10px' }}>
                        <strong style={{ color: 'var(--text-primary)' }}>{currentTexts.deliverableLabel}</strong>
                        <p style={{ marginTop: '4px', color: 'var(--text-secondary)' }}>{service.deliverable}</p>
                      </div>
                      <div>
                        <strong style={{ color: 'var(--text-primary)' }}>{currentTexts.targetLabel}</strong>
                        <p style={{ marginTop: '4px', color: 'var(--text-secondary)' }}>{service.target}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <button
                      onClick={() => toggleExpand(service.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        fontSize: '0.82rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '6px 0'
                      }}
                    >
                      <span>{isExpanded ? currentTexts.lessDetails : currentTexts.viewDeliverables}</span>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>

                    <button
                      onClick={() => onOpenBooking(`${currentTexts.domainPrefix} N°${service.id} : ${service.title}`)}
                      className="btn btn-whatsapp btn-sm"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        whiteSpace: 'nowrap'
                      }}
                      title={currentTexts.bookTitle}
                    >
                      <MessageSquare size={14} />
                      <span>{currentTexts.bookBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
