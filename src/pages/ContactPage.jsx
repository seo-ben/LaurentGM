import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Calendar, Clock, ExternalLink, ShieldCheck, CreditCard } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';
import { LinkedinIcon, FacebookIcon, TwitterXIcon, WhatsappIcon } from '../components/SocialIcons';
import { getStripeConfig } from '../utils/stripeConfig';
import {
  getStoredPricing,
  getStoredAvailableSlots,
  getStoredAppointments,
  getStoredBlockedSlots,
  isSlotPast,
  isSlotUnavailable,
  reserveAppointmentSlot
} from '../utils/slidesStorage';
import { PaymentConfirmationModal } from '../components/PaymentConfirmationModal';
import { useLanguage } from '../i18n/LanguageContext';

export function ContactPage({ prefillData = null }) {
  const { lang, t } = useLanguage();
  const [stripeConfig, setStripeConfig] = useState(() => getStripeConfig());
  const [pricing, setPricing] = useState(() => getStoredPricing());

  const [appointments, setAppointments] = useState(() => getStoredAppointments());
  const [blockedSlots, setBlockedSlots] = useState(() => getStoredBlockedSlots());
  const [availableSlots, setAvailableSlots] = useState(() => getStoredAvailableSlots());

  useEffect(() => {
    const refreshPricing = () => setPricing(getStoredPricing());
    const refreshStripe = () => setStripeConfig(getStripeConfig());
    const refreshAppointments = () => {
      setAppointments(getStoredAppointments());
      setBlockedSlots(getStoredBlockedSlots());
      setAvailableSlots(getStoredAvailableSlots());
    };
    window.addEventListener('lgm_pricing_updated', refreshPricing);
    window.addEventListener('lgm_stripe_updated', refreshStripe);
    window.addEventListener('lgm_appointments_updated', refreshAppointments);
    return () => {
      window.removeEventListener('lgm_pricing_updated', refreshPricing);
      window.removeEventListener('lgm_stripe_updated', refreshStripe);
      window.removeEventListener('lgm_appointments_updated', refreshAppointments);
    };
  }, []);

  const isEn = lang === 'en';
  const isPt = lang === 'pt';
  const currencySymbol = stripeConfig.currencySymbol || '$';

  const formatAmount = (amount) => {
    const num = Number(amount);
    if (!Number.isFinite(num)) return amount;
    return isEn
      ? num.toLocaleString('en-US')
      : isPt
      ? num.toLocaleString('pt-BR')
      : num.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ');
  };

  const formatPriceTag = (amount, suffix = '') => {
    const formatted = formatAmount(amount);
    return isEn
      ? `${currencySymbol}${formatted}${suffix}`
      : `${formatted} ${currencySymbol}${suffix}`;
  };

  const consultPrice = stripeConfig.appointmentPrice ?? 90;
  const pmePrice = pricing['annuel-pme'] ?? 600;
  const startupPrice = pricing['annuel-startup'] ?? 200;
  const individuPrice = pricing['annuel-individu'] ?? 100;
  const businessPrice = pricing['consult-business'] ?? 490;
  const basicPrice = pricing['consult-basic'] ?? 90;
  const premiumPrice = pricing['consult-premium'] ?? 2000;

  const subjectOptions = [
    {
      id: 'cadrage',
      price: consultPrice,
      isAnnual: false,
      label: isEn
        ? `Strategic Consultation (${formatPriceTag(consultPrice)})`
        : isPt
        ? `Consulta Estratégica (${formatPriceTag(consultPrice)})`
        : `Consultation Stratégique de Cadrage (${formatPriceTag(consultPrice)})`
    },
    {
      id: 'annuel-pme',
      price: pmePrice,
      isAnnual: true,
      label: isEn
        ? `Annual Advisory - SME (${formatPriceTag(pmePrice, '/yr')}) — Recommended`
        : isPt
        ? `Acompanhamento PME (${formatPriceTag(pmePrice, '/ano')}) — Recomendado`
        : `Suivi Moral PME (${formatPriceTag(pmePrice, '/an')}) — Recommandé`
    },
    {
      id: 'annuel-startup',
      price: startupPrice,
      isAnnual: true,
      label: isEn
        ? `Annual Advisory - Small Business (${formatPriceTag(startupPrice, '/yr')})`
        : isPt
        ? `Acompanhamento Pequena Empresa (${formatPriceTag(startupPrice, '/ano')})`
        : `Suivi Moral Petite Entreprise (${formatPriceTag(startupPrice, '/an')})`
    },
    {
      id: 'annuel-individu',
      price: individuPrice,
      isAnnual: true,
      label: isEn
        ? `Annual Advisory - Individual (${formatPriceTag(individuPrice, '/yr')})`
        : isPt
        ? `Acompanhamento Individual (${formatPriceTag(individuPrice, '/ano')})`
        : `Suivi Physique Individu (${formatPriceTag(individuPrice, '/an')})`
    },
    {
      id: 'consult-business',
      price: businessPrice,
      isAnnual: false,
      label: isEn
        ? `Business Consultation (${formatPriceTag(businessPrice)})`
        : isPt
        ? `Consultoria Empresarial (${formatPriceTag(businessPrice)})`
        : `Consultance Business (${formatPriceTag(businessPrice)})`
    },
    {
      id: 'consult-basic',
      price: basicPrice,
      isAnnual: false,
      label: isEn
        ? `Basic Consultation (${formatPriceTag(basicPrice)})`
        : isPt
        ? `Consultoria Básica (${formatPriceTag(basicPrice)})`
        : `Consultance Basic (${formatPriceTag(basicPrice)})`
    },
    {
      id: 'consult-premium',
      price: premiumPrice,
      isAnnual: false,
      label: isEn
        ? `Premium Advisory (${formatPriceTag(premiumPrice)})`
        : isPt
        ? `Consultoria Premium (${formatPriceTag(premiumPrice)})`
        : `Consultance Premium (${formatPriceTag(premiumPrice)})`
    },
    {
      id: 'custom',
      price: consultPrice,
      isAnnual: false,
      label: isEn
        ? 'General Inquiry / Tailored Project'
        : isPt
        ? 'Demanda Geral / Projeto Personalizado'
        : 'Question générale / Projet sur-mesure'
    }
  ];

  const getTodayLocalStr = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };
  const todayStr = getTodayLocalStr();

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSubjectId, setSelectedSubjectId] = useState('cadrage');
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [selectedTime, setSelectedTime] = useState(() => {
    const initialApts = getStoredAppointments();
    const initialBlocked = getStoredBlockedSlots();
    const initialSlots = getStoredAvailableSlots();
    return initialSlots.find((tSlot) => !isSlotUnavailable(todayStr, tSlot, initialApts, initialBlocked)) || '';
  });
  const [slotError, setSlotError] = useState('');
  const [isReserving, setIsReserving] = useState(false);
  const [note, setNote] = useState('');
  const [rgpdConsent, setRgpdConsent] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [modalDetails, setModalDetails] = useState(null);

  // Si la date change ou un créneau devient pris, ajuster l'heure sélectionnée si besoin
  useEffect(() => {
    if (showPaymentModal) return;
    if (!selectedTime || isSlotUnavailable(selectedDate, selectedTime, appointments, blockedSlots) || !availableSlots.includes(selectedTime)) {
      const nextFree = availableSlots.find((tSlot) => !isSlotUnavailable(selectedDate, tSlot, appointments, blockedSlots)) || '';
      setSelectedTime(nextFree);
    }
  }, [selectedDate, selectedTime, appointments, blockedSlots, availableSlots, showPaymentModal]);

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return '';
    try {
      const [y, m, d] = dateStr.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      return dt.toLocaleDateString(isEn ? 'en-US' : isPt ? 'pt-BR' : 'fr-FR', {
        weekday: 'short',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const formatLocalTimeFromGmt = (dateStr, timeStr) => {
    if (!dateStr || !timeStr) return '';
    try {
      const [y, m, d] = dateStr.split('-').map(Number);
      const [hh, mm] = timeStr.split(':').map(Number);
      if (!y || !m || !d || Number.isNaN(hh)) return '';
      const dt = new Date(Date.UTC(y, m - 1, d, hh, mm || 0, 0));
      return dt.toLocaleTimeString(isEn ? 'en-US' : isPt ? 'pt-BR' : 'fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch {
      return '';
    }
  };

  const isNonGmtVisitor = typeof window !== 'undefined' && new Date().getTimezoneOffset() !== 0;

  const selectedLocalTime = selectedDate && selectedTime
    ? formatLocalTimeFromGmt(selectedDate, selectedTime)
    : '';

  const slot = selectedDate && selectedTime
    ? `${formatDateDisplay(selectedDate)} — ${selectedTime} GMT${isNonGmtVisitor && selectedLocalTime ? ` (${selectedLocalTime} ${isEn ? 'local' : isPt ? 'horário local' : 'heure locale'})` : ''}`
    : '';

  // Pré-remplir automatiquement le formulaire quand on arrive depuis un bouton (Tarifs, Services, Blog, etc.)
  useEffect(() => {
    if (!prefillData) return;

    const validPlanIds = [
      'annuel-individu',
      'annuel-startup',
      'annuel-pme',
      'consult-basic',
      'consult-business',
      'consult-premium'
    ];

    let isCadrageSubject = false;
    if (prefillData.plan?.id && validPlanIds.includes(prefillData.plan.id)) {
      setSelectedSubjectId(prefillData.plan.id);
    } else if (prefillData.subject) {
      const lower = prefillData.subject.toLowerCase();
      if (lower.includes('cadrage') || lower.includes('consultation stratégique') || lower.includes('strategic consultation') || lower.includes('consulta estratégica')) {
        setSelectedSubjectId('cadrage');
        isCadrageSubject = true;
      } else {
        setSelectedSubjectId('custom');
      }
    }

    if (prefillData.whatsappPayload) {
      setNote(prefillData.whatsappPayload);
    } else if (prefillData.summary) {
      setNote(prefillData.summary);
    } else if (prefillData.subject && !isCadrageSubject) {
      setNote(prefillData.subject);
    } else {
      setNote('');
    }
  }, [prefillData]);

  const selectedOption = subjectOptions.find((opt) => opt.id === selectedSubjectId) || subjectOptions[0];
  const selectedPrice = selectedOption.price;
  const selectedPriceLabel = formatPriceTag(
    selectedPrice,
    selectedOption.isAnnual ? (isEn ? '/yr' : isPt ? '/ano' : '/an') : ''
  );

  const handleOpenPayment = async (e) => {
    e.preventDefault();
    setSlotError('');
    if (!selectedDate || !selectedTime) {
      setSlotError(
        isEn
          ? 'Please select an available date and time slot.'
          : isPt
          ? 'Por favor, selecione uma data e um horário disponível.'
          : 'Veuillez sélectionner une date et une heure disponible.'
      );
      return;
    }
    setIsReserving(true);
    const res = await reserveAppointmentSlot({
      date: selectedDate,
      time: selectedTime,
      name,
      company,
      phone,
      subject: selectedOption.label,
      note,
      price: selectedPrice
    });
    setIsReserving(false);
    if (!res.ok) {
      setAppointments(getStoredAppointments());
      setBlockedSlots(getStoredBlockedSlots());
      setSlotError(
        isEn
          ? 'This time slot has just been booked. Please select another hour.'
          : isPt
          ? 'Este horário acabou de ser reservado. Por favor, escolha outro.'
          : 'Ce créneau vient d’être réservé. Veuillez choisir une autre heure.'
      );
      return;
    }
    setModalDetails({
      planId: selectedSubjectId,
      subject: selectedOption.label,
      name,
      company,
      phone,
      slot,
      note,
      price: selectedPrice
    });
    setAppointments(getStoredAppointments());
    setShowPaymentModal(true);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">
            {isEn
              ? 'Book an Appointment & Contact our Firm'
              : isPt
              ? 'Agendar Consulta & Contatar a Consultoria'
              : 'Prendre Rendez-vous & Contacter le Cabinet'}
          </h1>
          <p className="page-description">
            {isEn
              ? 'All strategic scoping appointments are paid sessions, with immediate online confirmation. Pay online to lock your priority slot, or prepare your details below to discuss on WhatsApp first.'
              : isPt
              ? 'Todas as sessões de alinhamento estratégico são consultas remuneradas, com confirmação online imediata. Pague online para garantir seu horário prioritário ou preencha abaixo para falar primeiro no WhatsApp.'
              : 'Toutes les prises de rendez-vous et sessions de cadrage stratégique sont payantes, avec confirmation et règlement sécurisé en ligne. Réglez directement en ligne pour bloquer votre créneau en priorité, ou préparez vos disponibilités ci-dessous pour échanger d\'abord sur WhatsApp.'}
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '90px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '48px',
            alignItems: 'start'
          }}
          className="contact-layout-grid"
        >
          {/* Left Column: Direct WhatsApp Interactive Booking Form */}
          <div
            className="card reveal-left"
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--border-subtle)',
              padding: '36px'
            }}
          >
            <h2 style={{ fontSize: '1.45rem', fontWeight: '800', marginBottom: '8px', textAlign: 'center' }}>
              {isEn ? 'Appointment Booking Form' : isPt ? 'Formulário de Agendamento' : 'Formulaire de Prise de Rendez-vous'}
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '24px', textAlign: 'center' }}>
              {isEn
                ? 'Your request is formatted for an immediate, high-priority scoping session with our advisory team.'
                : isPt
                ? 'Suas informações são estruturadas para um alinhamento direto e ágil com nossa consultoria.'
                : 'Vos informations sont préparées pour un cadrage direct et instantané avec le cabinet.'}
            </p>

            <form onSubmit={handleOpenPayment}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: '700', marginBottom: '6px' }}>
                    {t('bookingModal.subjectLabel')} *
                  </label>
                  <select
                    value={selectedSubjectId}
                    onChange={(e) => setSelectedSubjectId(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-subtle)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.92rem',
                      backgroundColor: '#f8fafc'
                    }}
                  >
                    {subjectOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: '700', marginBottom: '6px' }}>
                      {t('bookingModal.nameLabel')} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Paul Lawson"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '0.92rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: '700', marginBottom: '6px' }}>
                      {t('bookingModal.companyLabel')}
                    </label>
                    <input
                      type="text"
                      placeholder={isEn ? "E.g. Global Tech Partners" : isPt ? "Ex: Tech Soluções" : "Ex: Société Générale de Commerce"}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '0.92rem'
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: '700', marginBottom: '6px' }}>
                      {isEn ? 'Phone number with country code' : isPt ? 'Número de telefone com DDI' : 'Numéro de téléphone avec indicatif pays'}
                    </label>
                    <input
                      type="tel"
                      placeholder="Ex: +228 90 00 00 00"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '0.92rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: '700', marginBottom: '6px' }}>
                      {isEn ? 'Appointment Date *' : isPt ? 'Data da Consulta *' : 'Date du rendez-vous *'}
                    </label>
                    <input
                      type="date"
                      required
                      min={todayStr}
                      value={selectedDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value);
                        setSlotError('');
                      }}
                      style={{
                        width: '100%',
                        padding: '11px 14px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '0.92rem',
                        backgroundColor: '#ffffff'
                      }}
                    />
                  </div>
                </div>

                {/* Sélection de l'heure exacte (blocage anti-doublon) */}
                <div>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: '700', marginBottom: '8px' }}>
                    <span>
                      {isEn ? 'Available Time Slots (GMT) *' : isPt ? 'Horários Disponíveis (GMT) *' : 'Heure du rendez-vous (GMT) *'}
                    </span>
                    <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#64748b' }}>
                      {isEn ? 'Real-time availability' : isPt ? 'Disponibilidade em tempo real' : 'Disponibilité en temps réel'}
                    </span>
                  </label>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))',
                      gap: '8px'
                    }}
                  >
                    {availableSlots.map((timeStr) => {
                      const past = isSlotPast(selectedDate, timeStr);
                      const unavailable = isSlotUnavailable(selectedDate, timeStr, appointments, blockedSlots);
                      const isSelected = !unavailable && selectedTime === timeStr;
                      const localTimeStr = isNonGmtVisitor ? formatLocalTimeFromGmt(selectedDate, timeStr) : '';
                      return (
                        <button
                          key={timeStr}
                          type="button"
                          disabled={unavailable}
                          onClick={() => {
                            setSelectedTime(timeStr);
                            setSlotError('');
                          }}
                          style={{
                            padding: '10px 8px',
                            borderRadius: '10px',
                            border: isSelected
                              ? '1.5px solid #0d9488'
                              : unavailable
                              ? '1px solid #e2e8f0'
                              : '1px solid #cbd5e1',
                            backgroundColor: isSelected
                              ? '#0d9488'
                              : unavailable
                              ? '#f1f5f9'
                              : '#ffffff',
                            color: isSelected
                              ? '#ffffff'
                              : unavailable
                              ? '#94a3b8'
                              : '#0f172a',
                            fontWeight: '700',
                            fontSize: '0.86rem',
                            cursor: unavailable ? 'not-allowed' : 'pointer',
                            textDecoration: unavailable ? 'line-through' : 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '2px',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          <span>{timeStr} GMT</span>
                          {unavailable ? (
                            <span style={{ fontSize: '0.65rem', fontWeight: '600', textDecoration: 'none' }}>
                              {past
                                ? (isEn ? 'Past' : isPt ? 'Passado' : 'Passé')
                                : (isEn ? 'Booked' : isPt ? 'Ocupado' : 'Réservé')}
                            </span>
                          ) : (
                            localTimeStr && (
                              <span
                                style={{
                                  fontSize: '0.66rem',
                                  fontWeight: '600',
                                  color: isSelected ? 'rgba(255,255,255,0.9)' : '#64748b'
                                }}
                              >
                                {localTimeStr} {isEn ? 'local' : isPt ? 'local' : 'chez vous'}
                              </span>
                            )
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {slotError && (
                    <p style={{ margin: '8px 0 0 0', fontSize: '0.82rem', color: '#dc2626', fontWeight: '700' }}>
                      {slotError}
                    </p>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: '700', marginBottom: '6px' }}>
                    {t('bookingModal.noteLabel')}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={
                      isEn
                        ? "Briefly outline your goals, technical constraints, or key questions..."
                        : isPt
                        ? "Descreva resumidamente seus objetivos, restrições técnicas ou dúvidas..."
                        : "Précisez brièvement vos objectifs, contraintes techniques ou questions..."
                    }
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: '0.92rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                {/* RGPD Checkbox */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="checkbox"
                    id="consent"
                    checked={rgpdConsent}
                    onChange={(e) => setRgpdConsent(e.target.checked)}
                    required
                    style={{ cursor: 'pointer' }}
                  />
                  <label htmlFor="consent" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    {isEn
                      ? 'I agree that my contact information will be used exclusively to arrange this consultation (GDPR / LGPD compliant).'
                      : isPt
                      ? 'Concordo que meus dados de contato sejam utilizados exclusivamente para agendar esta consulta (em conformidade com a LGPD).'
                      : "J'accepte que mes coordonnées soient utilisées exclusivement pour convenir de ce rendez-vous (conformité RGPD)."}
                  </label>
                </div>

                {/* Carte de Paiement Direct en bas du formulaire */}
                <div
                  style={{
                    backgroundColor: '#f8fafc',
                    border: '1.5px solid rgba(13, 148, 136, 0.35)',
                    borderRadius: '16px',
                    padding: '18px 20px',
                    boxShadow: '0 4px 16px rgba(13, 148, 136, 0.08)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: 'rgba(13, 148, 136, 0.12)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        <CreditCard size={18} color="#0d9488" />
                      </div>
                      <div>
                        <span style={{ fontSize: '0.94rem', fontWeight: '800', color: '#0f172a' }}>
                          {isEn
                            ? `Direct session checkout (${selectedPriceLabel})`
                            : isPt
                            ? `Pagamento direto da consulta (${selectedPriceLabel})`
                            : `Paiement direct du rendez-vous (${selectedPriceLabel})`}
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ fontSize: '0.65rem', fontWeight: '800', padding: '2px 5px', borderRadius: '4px', backgroundColor: '#e2e8f0', color: '#1e293b' }}>CB</span>
                      <span style={{ fontSize: '0.65rem', fontWeight: '800', padding: '2px 5px', borderRadius: '4px', backgroundColor: '#e0e7ff', color: '#1e40af' }}>VISA</span>
                      <span style={{ fontSize: '0.65rem', fontWeight: '800', padding: '2px 5px', borderRadius: '4px', backgroundColor: '#ffedd5', color: '#c2410c' }}>MASTERCARD</span>
                      <span style={{ fontSize: '0.65rem', fontWeight: '800', padding: '2px 5px', borderRadius: '4px', backgroundColor: '#ccfbf1', color: '#0f766e' }}>PIX</span>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.82rem', color: '#475569', margin: '0 0 14px 0', lineHeight: 1.5 }}>
                    {t('bookingModal.directPayDesc')}
                  </p>

                  <button
                    type="submit"
                    className="btn btn-primary btn-block"
                    style={{
                      backgroundColor: '#0d9488',
                      borderColor: '#0d9488',
                      fontWeight: '800',
                      fontSize: '0.94rem',
                      padding: '13px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 14px rgba(13, 148, 136, 0.25)',
                      borderRadius: '10px',
                      cursor: 'pointer'
                    }}
                  >
                    <CreditCard size={18} />
                    <span>
                      {isEn
                        ? `Pay consultation directly (${selectedPriceLabel})`
                        : isPt
                        ? `Pagar consulta diretamente (${selectedPriceLabel})`
                        : `Payer directement le rendez-vous (${selectedPriceLabel})`}
                    </span>
                    <ExternalLink size={16} />
                  </button>
                </div>

                <div
                  style={{
                    textAlign: 'center',
                    fontSize: '0.78rem',
                    color: '#64748b',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <ShieldCheck size={14} color="#0d9488" />
                  <span>
                    {isEn
                      ? `Selected plan (${selectedPriceLabel}) • Secure online card payment`
                      : isPt
                      ? `Plano selecionado (${selectedPriceLabel}) • Pagamento seguro por cartão online`
                      : `Formule sélectionnée (${selectedPriceLabel}) • Règlement sécurisé par carte en ligne`}
                  </span>
                </div>
              </div>
            </form>
          </div>

          {/* Right Column: Direct Coordinates & Calendly */}
          <div className="reveal-right" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Direct Info Card */}
            <div
              className="card"
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-subtle)',
                padding: '32px'
              }}
            >
              <h2 style={{ fontSize: '1.35rem', fontWeight: '800', marginBottom: '20px', textAlign: 'center' }}>
                {isEn ? 'Official Coordinates' : isPt ? 'Canais Oficiais' : 'Coordonnées Officielles'}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <MapPin size={22} color="var(--color-brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block' }}>
                      {isEn ? 'Physical Address:' : isPt ? 'Endereço Comercial:' : 'Adresse Physique :'}
                    </strong>
                    <span style={{ color: 'var(--text-secondary)' }}>{CONTACT_INFO.address}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <Phone size={22} color="var(--color-brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block' }}>
                      {isEn ? 'Telephone Lines:' : isPt ? 'Linhas Telefônicas:' : 'Lignes Téléphoniques :'}
                    </strong>
                    <span style={{ color: 'var(--text-secondary)' }}>{CONTACT_INFO.phoneDisplay}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <Mail size={22} color="var(--color-brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block' }}>
                      {isEn ? 'Official Email:' : isPt ? 'E-mail Oficial:' : 'Courriel Électronique :'}
                    </strong>
                    <a href={`mailto:${CONTACT_INFO.email}`} style={{ color: 'var(--color-brand-primary)', fontWeight: '600' }}>
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials Card */}
            <div
              className="card reveal-on-scroll"
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-subtle)',
                padding: '24px'
              }}
            >
              <h3 className="contact-social-title" style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '14px' }}>
                {isEn ? 'Official Profiles & Networks' : isPt ? 'Perfis & Redes Oficiais' : 'Profils & Réseaux Sociaux'}
              </h3>
              <div className="contact-social-row" style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                {[
                  { name: 'WhatsApp', icon: WhatsappIcon, url: CONTACT_INFO.socials.whatsapp, color: '#25d366', bg: 'rgba(37, 211, 102, 0.12)' },
                  { name: 'LinkedIn', icon: LinkedinIcon, url: CONTACT_INFO.socials.linkedin, color: '#0a66c2', bg: 'rgba(10, 102, 194, 0.1)' },
                  { name: 'Facebook', icon: FacebookIcon, url: CONTACT_INFO.socials.facebook, color: '#1877f2', bg: 'rgba(24, 119, 242, 0.1)' },
                  { name: 'Twitter (X)', icon: TwitterXIcon, url: CONTACT_INFO.socials.twitter, color: '#0f172a', bg: 'rgba(15, 23, 42, 0.08)' }
                ].map((s) => {
                  const IconComponent = s.icon;
                  return (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={s.name}
                      aria-label={s.name}
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#ffffff',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                        transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = s.bg;
                        e.currentTarget.style.color = s.color;
                        e.currentTarget.style.borderColor = s.color;
                        e.currentTarget.style.transform = 'translateY(-3px) scale(1.08)';
                        e.currentTarget.style.boxShadow = `0 6px 16px ${s.color}33`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#ffffff';
                        e.currentTarget.style.color = 'var(--text-primary)';
                        e.currentTarget.style.borderColor = 'var(--border-subtle)';
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
                      }}
                    >
                      <IconComponent size={22} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .contact-layout-grid {
            grid-template-columns: 1.25fr 0.85fr !important;
          }
        }
        @media (max-width: 768px) {
          .contact-social-title {
            text-align: center !important;
          }
          .contact-social-row {
            justify-content: center !important;
          }
        }
      `}</style>

      {/* Modal de Confirmation de Paiement & Rendez-vous */}
      <PaymentConfirmationModal
        isOpen={showPaymentModal}
        onClose={() => {
          setShowPaymentModal(false);
          setModalDetails(null);
        }}
        details={modalDetails || {
          planId: selectedSubjectId,
          subject: selectedOption.label,
          name,
          company,
          phone,
          slot,
          note,
          price: selectedPrice
        }}
      />
    </div>
  );
}
