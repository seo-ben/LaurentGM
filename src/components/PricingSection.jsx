import React, { useState } from 'react';
import { Tag, Check, Star, ShieldCheck, MessageSquare, Info, Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function PricingSection({ onOpenBooking }) {
  const { annualPlans, spotPlans, t, lang } = useLanguage();
  const [billingTab, setBillingTab] = useState('annual'); // 'annual' or 'spot'

  const rulesData = {
    fr: {
      title: "Les 5 règles d'or pour bien choisir votre consultant (Conseils du Cabinet)",
      rules: [
        {
          num: "1. Expertise transversale :",
          text: "Privilégiez un profil qui maîtrise aussi les domaines voisins (électricité, data, organisation), évitant d’embaucher 3 prestataires distincts."
        },
        {
          num: "2. Pluralité d'approches :",
          text: "Un bon consultant propose plusieurs scénarios de résolution, pour ne pas répéter une méthode déjà tentée sans succès."
        },
        {
          num: "3. Preuves concrètes vs CV :",
          text: "Les cas réels et les témoignages de terrain valent infiniment mieux qu’un diplôme théorique sans application."
        },
        {
          num: "4. Disponibilité exclusive :",
          text: "Vérifiez la charge de travail réelle du consultant pour garantir son immersion pleine sur votre dossier."
        },
        {
          num: "5. Clarté des honoraires (TJM) :",
          text: "Ce qui compte est la valeur nette dégagée pour le prix payé. Tout doit être cadré avant de signer."
        }
      ]
    },
    en: {
      title: "5 Golden Rules for Choosing the Right Advisor (Cabinet Advisory)",
      rules: [
        {
          num: "1. Cross-Disciplinary Expertise:",
          text: "Favor a profile with mastery over adjacent fields (cloud, data, organization), avoiding hiring multiple fragmented contractors."
        },
        {
          num: "2. Plurality of Approaches:",
          text: "A solid advisor structures multiple resolution scenarios, avoiding repeating paths already tried unsuccessfully."
        },
        {
          num: "3. Tangible Outcomes vs. Theory:",
          text: "Verifiable field case studies and proven client outcomes carry far greater weight than theoretical slide decks."
        },
        {
          num: "4. Dedicated Availability:",
          text: "Verify the advisor's actual bandwidth to ensure complete immersion on your strategic mandate."
        },
        {
          num: "5. Transparent Fee Structures:",
          text: "What matters is net enterprise value delivered for the fee paid. Everything must be contractualized upfront."
        }
      ]
    },
    pt: {
      title: "As 5 regras de ouro para escolher a consultoria certa (Recomendações do Gabinete)",
      rules: [
        {
          num: "1. Expertise Transversal:",
          text: "Priorize um perfil que domine disciplinas correlatas (nuvem, dados, organização), evitando contratar múltiplos prestadores dispersos."
        },
        {
          num: "2. Diversidade de Abordagens:",
          text: "Bons consultores propõem diferentes caminhos de solução, para não repetir métodos já tentados sem êxito."
        },
        {
          num: "3. Resultados Reais vs. Teoria:",
          text: "Casos práticos e histórico de campo comprovado têm muito mais valor do que diplomas sem aplicação real."
        },
        {
          num: "4. Disponibilidade Dedicada:",
          text: "Avalie a dedicação real da equipe sênior para garantir foco total no seu projeto estratégico."
        },
        {
          num: "5. Clareza nos Honorários:",
          text: "O que importa é o valor líquido gerado pelo investimento realizado. Tudo deve ser formalizado previamente."
        }
      ]
    }
  }[lang] || {
    title: "Les 5 règles d'or pour bien choisir votre consultant (Conseils du Cabinet)",
    rules: [
      {
        num: "1. Expertise transversale :",
        text: "Privilégiez un profil qui maîtrise aussi les domaines voisins (électricité, data, organisation), évitant d’embaucher 3 prestataires distincts."
      },
      {
        num: "2. Pluralité d'approches :",
        text: "Un bon consultant propose plusieurs scénarios de résolution, pour ne pas répéter une méthode déjà tentée sans succès."
      },
      {
        num: "3. Preuves concrètes vs CV :",
        text: "Les cas réels et les témoignages de terrain valent infiniment mieux qu’un diplôme théorique sans application."
      },
      {
        num: "4. Disponibilité exclusive :",
        text: "Vérifiez la charge de travail réelle du consultant pour garantir son immersion pleine sur votre dossier."
      },
      {
        num: "5. Clarté des honoraires (TJM) :",
        text: "Ce qui compte est la valeur nette dégagée pour le prix payé. Tout doit être cadré avant de signer."
      }
    ]
  };

  return (
    <section id="tarifs" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-center reveal-on-scroll">
          <h2 className="section-title">
            {t('pricingSection.title')}
          </h2>
          <p className="section-subtitle">
            {t('pricingSection.subtitle')}
          </p>

          {/* Toggle between Annual Mentoring & Spot Consulting */}
          <div
            style={{
              display: 'inline-flex',
              padding: '4px',
              backgroundColor: '#f1f5f9',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-subtle)',
              marginBottom: '48px'
            }}
          >
            <button
              onClick={() => setBillingTab('annual')}
              style={{
                padding: '10px 24px',
                borderRadius: 'var(--radius-full)',
                fontFamily: 'var(--font-body)',
                fontWeight: '700',
                fontSize: '0.9rem',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backgroundColor: billingTab === 'annual' ? '#ffffff' : 'transparent',
                color: billingTab === 'annual' ? 'var(--color-brand-primary)' : 'var(--text-muted)',
                boxShadow: billingTab === 'annual' ? 'var(--shadow-sm)' : 'none'
              }}
            >
              {t('pricingSection.annualTab')}
            </button>
            <button
              onClick={() => setBillingTab('spot')}
              style={{
                padding: '10px 24px',
                borderRadius: 'var(--radius-full)',
                fontFamily: 'var(--font-body)',
                fontWeight: '700',
                fontSize: '0.9rem',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backgroundColor: billingTab === 'spot' ? '#ffffff' : 'transparent',
                color: billingTab === 'spot' ? 'var(--color-brand-primary)' : 'var(--text-muted)',
                boxShadow: billingTab === 'spot' ? 'var(--shadow-sm)' : 'none'
              }}
            >
              {t('pricingSection.spotTab')}
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid-3" style={{ marginBottom: '56px' }}>
          {(billingTab === 'annual' ? annualPlans : spotPlans).map((plan) => {
            return (
              <div
                key={plan.id}
                className="card reveal-on-scroll"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: '#ffffff',
                  border: plan.recommended ? '2px solid var(--color-brand-primary)' : '1px solid var(--border-subtle)',
                  boxShadow: plan.recommended ? 'var(--shadow-xl)' : 'var(--shadow-sm)',
                  position: 'relative'
                }}
              >
                {/* Recommended Top Accent */}
                {plan.recommended && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: 'linear-gradient(90deg, #0d9488, #10b981)',
                      borderTopLeftRadius: 'var(--radius-lg)',
                      borderTopRightRadius: 'var(--radius-lg)'
                    }}
                  />
                )}

                <div style={{ position: 'relative' }}>
                  {/* DIRECT TITLE - ZERO LABELS ABOVE IT */}
                  <h3
                    style={{
                      fontSize: '1.4rem',
                      fontWeight: '800',
                      color: 'var(--text-primary)',
                      marginBottom: '6px',
                      lineHeight: 1.25,
                      minHeight: '38px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    {plan.name}
                  </h3>

                  {/* Subtitle / Category below title */}
                  <div
                    style={{
                      minHeight: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      marginBottom: '12px',
                      fontSize: '0.84rem',
                      fontWeight: '700',
                      color: plan.recommended ? 'var(--color-brand-primary)' : 'var(--text-muted)'
                    }}
                  >
                    {plan.recommended ? (
                      <>
                        <Star size={14} fill="var(--color-brand-primary)" color="var(--color-brand-primary)" />
                        <span>
                          {lang === 'en'
                            ? `Most requested package ${plan.badge ? `(${plan.badge})` : ''}`
                            : lang === 'pt'
                            ? `Fórmula mais solicitada ${plan.badge ? `(${plan.badge})` : ''}`
                            : `Formule la plus sollicitée ${plan.badge ? `(${plan.badge})` : ''}`}
                        </span>
                      </>
                    ) : (
                      <span>
                        {plan.badge || (lang === 'en' ? 'Entrepreneurial Package' : lang === 'pt' ? 'Pacote Empreendedor' : 'Formule Entrepreneuriale')}
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '20px', minHeight: '44px' }}>
                    {plan.summary}
                  </p>

                  {/* Price Block */}
                  <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '2.4rem',
                          fontWeight: '800',
                          color: 'var(--text-primary)',
                          lineHeight: 1
                        }}
                      >
                        {plan.price}
                      </span>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        / {plan.period}
                      </span>
                    </div>

                    {plan.duration && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--color-brand-primary)', marginTop: '8px', fontWeight: '600' }}>
                        <Clock size={14} />
                        <span>{plan.duration}</span>
                      </div>
                    )}
                  </div>

                  {/* Features List */}
                  <div style={{ marginBottom: '28px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
                      {lang === 'en' ? "What's included:" : lang === 'pt' ? 'O que está incluído:' : 'Ce qui est inclus :'}
                    </div>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {plan.features.map((feat) => (
                        <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem' }}>
                          <Check size={16} color="var(--color-emerald)" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span style={{ color: 'var(--text-secondary)' }}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Direct Clear-Purpose WhatsApp Booking CTA */}
                <div>
                  <button
                    onClick={() => onOpenBooking({
                      plan: plan,
                      planName: plan.name,
                      planPrice: plan.price,
                      planPeriod: plan.period,
                      planDuration: plan.duration,
                      badge: plan.badge,
                      whatsappPayload: plan.whatsappPayload,
                      summary: plan.summary
                    })}
                    className={`btn btn-block ${plan.recommended ? 'btn-whatsapp' : 'btn-outline'}`}
                  >
                    <MessageSquare size={16} />
                    <span>{plan.ctaText}</span>
                  </button>
                  <p style={{ textAlign: 'center', fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                    {lang === 'en'
                      ? 'Paid strategic consultation • Stripe'
                      : lang === 'pt'
                      ? 'Consultoria estratégica remunerada • Stripe'
                      : 'Prise de rendez-vous & consultation payantes • Stripe'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Advisory Checklist: How to choose a consultant (From Synthesis document) */}
        <div
          className="card reveal-on-scroll"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid var(--border-subtle)',
            padding: '32px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <Info size={20} color="var(--color-brand-primary)" />
            <h4 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-primary)' }}>
              {rulesData.title}
            </h4>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px',
              fontSize: '0.88rem',
              color: 'var(--text-secondary)'
            }}
          >
            {rulesData.rules.map((rule, idx) => (
              <div key={idx}>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>
                  {rule.num}
                </strong>
                {rule.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
