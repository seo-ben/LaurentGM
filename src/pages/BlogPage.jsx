import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  X,
  Calendar,
  Clock,
  MessageSquare,
  ArrowRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { BLOG_CATEGORIES_BY_LANG } from '../data/defaultBlogs';
import { getStoredBlogs } from '../utils/slidesStorage';

export function BlogPage({ onOpenBooking }) {
  const { lang, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [articles, setArticles] = useState(() => getStoredBlogs(lang));
  const [expandedIds, setExpandedIds] = useState({});

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    setArticles(getStoredBlogs(lang));
    const handleBlogsUpdate = () => setArticles(getStoredBlogs(lang));
    window.addEventListener('lgm_blogs_updated', handleBlogsUpdate);
    return () => window.removeEventListener('lgm_blogs_updated', handleBlogsUpdate);
  }, [lang]);

  const isEn = lang === 'en';
  const isPt = lang === 'pt';

  const categories = BLOG_CATEGORIES_BY_LANG[lang] || BLOG_CATEGORIES_BY_LANG.fr;

  // Filter and search
  const filteredArticles = useMemo(() => {
    return articles.filter((art) => {
      const matchesCategory = selectedCategory === 'all' || art.categoryKey === selectedCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const query = searchQuery.toLowerCase();
      return (
        (art.title || '').toLowerCase().includes(query) ||
        (art.intro || '').toLowerCase().includes(query) ||
        (art.abstract || '').toLowerCase().includes(query) ||
        (art.category || '').toLowerCase().includes(query) ||
        (art.keyTakeaway || '').toLowerCase().includes(query) ||
        (art.sectors || '').toLowerCase().includes(query)
      );
    });
  }, [articles, searchQuery, selectedCategory]);

  const handleOpenArticleBooking = (art) => {
    onOpenBooking({
      subject: `Discussion sur l'article : ${art.title}`,
      planName: `Veille & Recherche : ${art.category}`,
      initialPrice: "Consultance Stratégique",
      whatsappPayload: art.whatsappPayload
    });
  };

  const leadArticle = (!searchQuery && selectedCategory === 'all')
    ? articles.find((a) => a.lead)
    : null;

  const standardArticles = leadArticle
    ? filteredArticles.filter((a) => a.id !== leadArticle.id)
    : filteredArticles;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      {/* Page Header */}
      <div className="page-header" style={{ marginBottom: '32px' }}>
        <div className="container">
          <h1 className="page-title">
            {isEn
              ? 'Strategic Research & Technology Analyses'
              : isPt
              ? 'Pesquisas Estratégicas & Artigos Tecnológicos'
              : 'Analyses & Recherches Stratégiques'}
          </h1>
          <p className="page-description">
            {isEn
              ? 'Policy briefings, technology state-of-the-art reports, and empirical field feedback from our advisory practice.'
              : isPt
              ? 'Notas de orientação, estudos do estado da arte e análises práticas de campo da nossa consultoria.'
              : "Notes d'orientation, états de l'art technologiques et retours d'expérience terrain de notre cabinet."}
          </p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '1040px', paddingBottom: '90px' }}>
        {/* Minimalist Search & Filter Navigation */}
        <div style={{ marginBottom: '40px' }}>
          <div className="editorial-search-bar">
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '18px',
                color: 'var(--text-muted)',
                pointerEvents: 'none'
              }}
            />
            <input
              type="text"
              className="editorial-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? "Search by concept, keyword, or technology (AI, Bitcoin, profitability, eustress)..."
                  : isPt
                  ? "Pesquisar por conceito, palavra-chave ou tecnologia (IA, Bitcoin, rentabilidade, eustress)..."
                  : "Rechercher par concept, mot-clé ou technologie (IA, Bitcoin, rentabilité, eustress)..."
              }
              aria-label={isEn ? "Search publications" : isPt ? "Pesquisar publicações" : "Rechercher dans les publications"}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '16px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center'
                }}
                title={isEn ? "Clear" : isPt ? "Limpar" : "Effacer"}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Minimalist Topic Selector */}
          <div className="editorial-filter-pills">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`editorial-pill ${isActive ? 'active' : ''}`}
                >
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Search Summary */}
          {(searchQuery || selectedCategory !== 'all') && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '16px',
                borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
                fontSize: '0.88rem',
                color: 'var(--text-secondary)'
              }}
            >
              <span>
                <strong>{filteredArticles.length}</strong>{' '}
                {isEn
                  ? `publication${filteredArticles.length > 1 ? 's' : ''} found`
                  : isPt
                  ? `publicaç${filteredArticles.length > 1 ? 'ões' : 'ão'} encontrada${filteredArticles.length > 1 ? 's' : ''}`
                  : `publication${filteredArticles.length > 1 ? 's' : ''} trouvée${filteredArticles.length > 1 ? 's' : ''}`}
                {searchQuery && <span> {isEn ? 'for' : isPt ? 'para' : 'pour'} « <em>{searchQuery}</em> »</span>}
              </span>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-brand-primary)',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.84rem'
                }}
              >
                {isEn ? 'Reset filter' : isPt ? 'Redefinir' : 'Réinitialiser'}
              </button>
            </div>
          )}
        </div>

        {/* Zero Results State */}
        {filteredArticles.length === 0 && (
          <div
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              borderTop: '1px solid rgba(15, 23, 42, 0.08)',
              borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
              marginBottom: '48px'
            }}
          >
            <h2 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px' }}>
              {isEn
                ? `No publication matches « ${searchQuery} »`
                : isPt
                ? `Nenhum artigo corresponde a « ${searchQuery} »`
                : `Aucune étude ne correspond à « ${searchQuery} »`}
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              {isEn
                ? 'Try a different keyword or request a custom executive study directly for your organization.'
                : isPt
                ? 'Tente outra palavra-chave ou solicite um estudo personalizado para sua empresa.'
                : 'Essayez un autre mot-clé ou sollicitez directement une étude sur-mesure pour votre organisation.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="btn btn-outline btn-sm"
            >
              {isEn ? 'View all publications' : isPt ? 'Ver todas as publicações' : 'Voir toutes les publications'}
            </button>
          </div>
        )}

        {/* Featured Editorial Lead Paper */}
        {leadArticle && (
          <section style={{ marginBottom: '56px' }}>
            <div className="editorial-lead">
              {/* Left Column: Narrative & Business Impact */}
              <div>
                <h2
                  style={{
                    fontSize: 'clamp(1.75rem, 2.7vw, 2.3rem)',
                    fontWeight: '800',
                    color: 'var(--text-primary)',
                    marginBottom: '12px',
                    lineHeight: 1.25,
                    letterSpacing: '-0.025em'
                  }}
                >
                  {leadArticle.title}
                </h2>

                {/* Metadata strictly BELOW title */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px',
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                    marginBottom: '18px'
                  }}
                >
                  <span style={{ fontWeight: '700', color: 'var(--color-brand-primary)' }}>
                    {leadArticle.category}
                  </span>
                  <span>•</span>
                  <span>{leadArticle.date}</span>
                  <span>•</span>
                  <span>{leadArticle.readTime}</span>
                  <span>•</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
                    {isEn ? 'LGM Senior Advisory Team' : isPt ? 'Equipe de Consultoria LGM' : 'Équipe de Recherche LGM'}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: '1.02rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    marginBottom: '18px'
                  }}
                >
                  {leadArticle.showReadMore === false || expandedIds[leadArticle.id]
                    ? (leadArticle.abstract || leadArticle.intro)
                    : (leadArticle.intro || leadArticle.abstract)}
                </p>

                {(leadArticle.showReadMore === false || expandedIds[leadArticle.id]) && (
                  <>
                    {leadArticle.fullContent && (
                      <p
                        style={{
                          fontSize: '0.96rem',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.75,
                          marginBottom: '20px',
                          whiteSpace: 'pre-line'
                        }}
                      >
                        {leadArticle.fullContent}
                      </p>
                    )}

                    {/* Chronology List */}
                    {Array.isArray(leadArticle.history) && leadArticle.history.length > 0 && (
                      <div style={{ marginBottom: '24px' }}>
                        <div style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '10px' }}>
                          {isEn ? 'Historical AI Milestones:' : isPt ? 'Marcos Históricos da IA:' : "Jalons historiques de l'IA :"}
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {leadArticle.history.map((h) => (
                            <li key={h.year} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                              <span style={{ color: 'var(--color-brand-primary)', fontWeight: '800', minWidth: '42px' }}>{h.year}</span>
                              <span>{h.desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Subtle Takeaway Quote */}
                    {leadArticle.keyTakeaway && (
                      <div
                        style={{
                          borderLeft: '3px solid var(--color-brand-primary)',
                          paddingLeft: '16px',
                          marginBottom: '24px',
                          fontSize: '0.92rem',
                          color: 'var(--text-primary)',
                          lineHeight: 1.6,
                          fontStyle: 'italic'
                        }}
                      >
                        « {leadArticle.keyTakeaway} »
                      </div>
                    )}
                  </>
                )}

                {/* Action CTAs */}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
                  {leadArticle.showReadMore !== false && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(leadArticle.id)}
                      className="btn btn-outline btn-sm"
                    >
                      <span>
                        {expandedIds[leadArticle.id]
                          ? (isEn ? 'Show less' : isPt ? 'Mostrar menos' : 'Réduire')
                          : (isEn ? 'Read more' : isPt ? 'Ler mais' : 'Lire plus')}
                      </span>
                      <ArrowRight size={15} />
                    </button>
                  )}

                  <button
                    onClick={() => handleOpenArticleBooking(leadArticle)}
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageSquare size={16} />
                    <span>{isEn ? 'Discuss this research' : isPt ? 'Conversar sobre este tema' : 'Échanger sur ce sujet'}</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Clean Editorial Visual */}
              <div>
                <img
                  src={leadArticle.image}
                  alt={leadArticle.title}
                  style={{
                    width: '100%',
                    height: '380px',
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-lg)',
                    display: 'block',
                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)'
                  }}
                />
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid rgba(15, 23, 42, 0.08)', margin: '48px 0 36px' }} />
          </section>
        )}

        {/* Section Heading for other analyses */}
        {standardArticles.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h2
              style={{
                fontSize: '1.45rem',
                fontWeight: '800',
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                margin: 0
              }}
            >
              {leadArticle
                ? (isEn ? "Strategic Reports & Briefings" : isPt ? "Relatórios & Notas de Orientação" : "Dossiers & Notes d'Orientation")
                : (isEn ? "Matching Publications" : isPt ? "Publicações Correspondentes" : "Publications Correspondantes")}
            </h2>
          </div>
        )}

        {/* Editorial Feed */}
        <div style={{ marginBottom: '60px' }}>
          {standardArticles.map((art) => (
            <article
              key={art.id}
              className="editorial-row"
            >
              {/* Left: Text & Content */}
              <div style={{ flex: 1 }}>
                <h3 className="editorial-row-title">
                  {art.title}
                </h3>

                {/* Metadata strictly BELOW title */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    marginBottom: '12px'
                  }}
                >
                  <span style={{ fontWeight: '700', color: 'var(--color-brand-primary)' }}>
                    {art.category}
                  </span>
                  <span>•</span>
                  <span>{art.date}</span>
                  <span>•</span>
                  <span>{art.readTime}</span>
                </div>

                <p
                  style={{
                    fontSize: '0.94rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: '14px'
                  }}
                >
                  {art.showReadMore === false || expandedIds[art.id]
                    ? (art.abstract || art.intro)
                    : (art.intro || art.abstract)}
                </p>

                {(art.showReadMore === false || expandedIds[art.id]) && (
                  <>
                    {art.fullContent && (
                      <p
                        style={{
                          fontSize: '0.92rem',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.7,
                          marginBottom: '14px',
                          whiteSpace: 'pre-line'
                        }}
                      >
                        {art.fullContent}
                      </p>
                    )}

                    {Array.isArray(art.history) && art.history.length > 0 && (
                      <div style={{ marginBottom: '14px' }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' }}>
                          {isEn ? 'Key Historical Milestones:' : isPt ? 'Marcos Históricos Chave:' : 'Jalons historiques clés :'}
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          {art.history.map((h) => (
                            <li key={h.year} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                              <span style={{ color: 'var(--color-brand-primary)', fontWeight: '800', minWidth: '40px' }}>{h.year}</span>
                              <span>{h.desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Single concrete takeaway line */}
                    {art.keyTakeaway && (
                      <div
                        style={{
                          fontSize: '0.86rem',
                          color: 'var(--text-primary)',
                          marginBottom: '14px',
                          lineHeight: 1.5
                        }}
                      >
                        <strong style={{ color: 'var(--color-brand-primary)' }}>
                          {isEn ? 'Key Takeaway: ' : isPt ? 'Síntese: ' : 'Synthèse : '}
                        </strong>
                        {art.keyTakeaway}
                      </div>
                    )}
                  </>
                )}

                {/* Sectors and CTA */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                    paddingTop: '8px'
                  }}
                >
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <strong>{isEn ? 'Sectors: ' : isPt ? 'Setores: ' : 'Secteurs : '}</strong>{art.sectors}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                    {art.showReadMore !== false && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(art.id)}
                        style={{
                          background: 'rgba(13, 148, 136, 0.08)',
                          border: '1px solid rgba(13, 148, 136, 0.25)',
                          borderRadius: '999px',
                          padding: '6px 14px',
                          color: '#0f766e',
                          fontWeight: '700',
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}
                      >
                        <span>
                          {expandedIds[art.id]
                            ? (isEn ? 'Show less' : isPt ? 'Mostrar menos' : 'Réduire')
                            : (isEn ? 'Read more' : isPt ? 'Ler mais' : 'Lire plus')}
                        </span>
                      </button>
                    )}

                    <button
                      onClick={() => handleOpenArticleBooking(art)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        color: 'var(--color-brand-primary)',
                        fontWeight: '700',
                        fontSize: '0.86rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      <span>{isEn ? 'Discuss this paper' : isPt ? 'Conversar sobre este tema' : 'Échanger sur ce dossier'}</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Clean Thumbnail */}
              <div
                style={{
                  width: '210px',
                  height: '140px',
                  flexShrink: 0,
                  overflow: 'hidden',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: '#f1f5f9'
                }}
              >
                <img
                  src={art.image}
                  alt={art.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Minimalist Executive Study Callout */}
        <div
          style={{
            backgroundColor: '#0f172a',
            color: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            padding: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '32px',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ maxWidth: '620px' }}>
            <h2
              style={{
                fontSize: '1.45rem',
                fontWeight: '800',
                color: '#ffffff',
                marginBottom: '8px',
                lineHeight: 1.3
              }}
            >
              {isEn
                ? "Need a Custom Executive Study or Dedicated Technology Benchmark?"
                : isPt
                ? "Necessita de um Estudo Tecnológico Dedicado ou Monitoramento Setorial?"
                : "Besoin d'un État de l'Art ou d'une Veille Stratégique Dédiée ?"}
            </h2>
            <p
              style={{
                fontSize: '0.94rem',
                color: '#cbd5e1',
                lineHeight: 1.6,
                margin: 0
              }}
            >
              {isEn
                ? "Our firm produces confidential prospective studies, architecture benchmarks, and board-level technology roadmaps."
                : isPt
                ? "Nossa consultoria elabora estudos prospectivos confidenciais, auditorias comparativas e roadmaps para diretorias executivas."
                : "Le cabinet réalise des études prospectives et des benchmarks confidentiels pour les conseils d'administration et comités de direction."}
            </p>
          </div>

          <button
            onClick={() => onOpenBooking({
              subject: isEn
                ? "Request for Dedicated Strategic Benchmark / Study"
                : isPt
                ? "Solicitação de Estudo Tecnológico ou Monitoramento Setorial"
                : "Commande d'une Étude ou Veille Stratégique Dédiée",
              planName: isEn ? "Executive Technology Study" : isPt ? "Estudo Tecnológico Executivo" : "Étude Technologique / Veille Dédiée",
              initialPrice: isEn ? "Custom Scope" : isPt ? "Sob Medida" : "Sur Devis Personnalisé",
              whatsappPayload: isEn
                ? "Hello, we would like to commission a dedicated technology benchmark / strategic briefing for our organization. Can we discuss scope and deliverables?"
                : isPt
                ? "Olá, gostaríamos de solicitar um estudo tecnológico detalhado / relatório estratégico setorial para nossa empresa. Podemos alinhar o escopo?"
                : "Bonjour, nous souhaitons solliciter votre cabinet pour une étude technologique approfondie / note de veille stratégique dédiée à notre secteur. Pouvons-nous échanger sur le cahier des charges ?"
            })}
            className="btn btn-whatsapp"
          >
            <MessageSquare size={16} />
            <span>{isEn ? 'Request an executive study' : isPt ? 'Solicitar estudo executivo' : 'Solliciter une étude directement'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
