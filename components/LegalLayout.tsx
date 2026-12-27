import React from 'react';
import Link from 'next/link';
import { FileText, Shield, Mail, ArrowRight } from 'lucide-react';

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  content: React.ReactNode;
}

interface LegalLayoutProps {
  activePage: 'terms' | 'privacy';
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  effectiveDate: string;
  summary: React.ReactNode;
  sections: LegalSection[];
}

export default function LegalLayout({
  activePage,
  eyebrow,
  title,
  subtitle,
  lastUpdated,
  effectiveDate,
  summary,
  sections,
}: LegalLayoutProps) {
  const isTerms = activePage === 'terms';

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '56px 0 96px 0' }}>
      <div className="container">
        {/* Header */}
        <header style={{ marginBottom: '36px', maxWidth: '820px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '4px 10px',
              background: 'var(--bg-soft)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '16px',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.04em',
              color: 'var(--text-body)',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 6px)',
                gridTemplateRows: 'repeat(2, 6px)',
                gap: '2px',
                flexShrink: 0,
              }}
            >
              <div style={{ background: '#f25022', borderRadius: '1px' }} />
              <div style={{ background: '#7fba00', borderRadius: '1px' }} />
              <div style={{ background: '#00a4ef', borderRadius: '1px' }} />
              <div style={{ background: '#ffb900', borderRadius: '1px' }} />
            </div>
            <span>{eyebrow}</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(30px, 5vw, 42px)',
              fontWeight: 600,
              color: 'var(--text-strong)',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              marginBottom: '12px',
            }}
          >
            {title}
          </h1>

          <p
            style={{
              fontSize: 'clamp(15px, 2vw, 17px)',
              color: 'var(--text-muted)',
              lineHeight: 1.6,
              marginBottom: '20px',
            }}
          >
            {subtitle}
          </p>

          {/* Meta & Switcher Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '14px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                fontSize: '12.5px',
                color: 'var(--text-muted)',
              }}
            >
              <span>
                <strong style={{ color: 'var(--text-strong)', fontWeight: 600 }}>Effective:</strong>{' '}
                {effectiveDate}
              </span>
              <span>
                <strong style={{ color: 'var(--text-strong)', fontWeight: 600 }}>Last updated:</strong>{' '}
                {lastUpdated}
              </span>
            </div>

            <nav aria-label="Legal documents" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Link
                href="/terms"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 12px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  border: `1px solid ${isTerms ? 'var(--brand)' : 'var(--border)'}`,
                  background: isTerms ? 'var(--brand-soft)' : 'var(--surface)',
                  color: isTerms ? 'var(--brand)' : 'var(--text-body)',
                }}
              >
                <FileText size={13} /> Terms of use
              </Link>
              <Link
                href="/privacy"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 12px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  border: `1px solid ${!isTerms ? 'var(--brand)' : 'var(--border)'}`,
                  background: !isTerms ? 'var(--brand-soft)' : 'var(--surface)',
                  color: !isTerms ? 'var(--brand)' : 'var(--text-body)',
                }}
              >
                <Shield size={13} /> Privacy policy
              </Link>
            </nav>
          </div>
        </header>

        {/* Key Summary Callout */}
        <div
          style={{
            background: 'var(--bg-tinted)',
            border: '1px solid var(--border)',
            borderLeft: '3px solid var(--brand)',
            borderRadius: 'var(--radius-sm)',
            padding: '16px 20px',
            marginBottom: '40px',
            fontSize: '13.5px',
            lineHeight: 1.65,
            color: 'var(--text-body)',
          }}
        >
          {summary}
        </div>

        {/* Two-column Document Grid */}
        <div className="legal-layout">
          {/* Sticky Table of Contents */}
          <aside className="legal-toc" aria-label="On this page">
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                padding: '16px',
                boxShadow: 'var(--shadow-rest)',
              }}
            >
              <span
                style={{
                  display: 'block',
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--text-muted)',
                  marginBottom: '12px',
                }}
              >
                On this page
              </span>
              <ol
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  margin: 0,
                  padding: 0,
                }}
              >
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="legal-toc-link"
                    >
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          color: 'var(--text-muted)',
                          minWidth: '20px',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {section.number}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* Main Legal Content */}
          <article className="legal-content">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                style={{
                  scrollMarginTop: '72px',
                  paddingTop: idx === 0 ? '0' : '28px',
                  paddingBottom: '28px',
                  borderBottom: idx === sections.length - 1 ? 'none' : '1px solid var(--border)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '10px',
                    marginBottom: '12px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: 'var(--brand)',
                      background: 'var(--brand-soft)',
                      padding: '2px 7px',
                      borderRadius: 'var(--radius-sm)',
                      fontVariantNumeric: 'tabular-nums',
                      flexShrink: 0,
                    }}
                  >
                    {section.number}
                  </span>
                  <h2
                    style={{
                      fontSize: '20px',
                      fontWeight: 600,
                      color: 'var(--text-strong)',
                      letterSpacing: '-0.01em',
                      margin: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="legal-prose">{section.content}</div>
              </section>
            ))}

            {/* Bottom Contact / Cross-Link Card */}
            <div
              style={{
                marginTop: '16px',
                padding: '24px',
                background: 'var(--bg-soft)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 4px 0' }}>
                  Questions about this policy?
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                  Reach out to the Microsoft Student Community chapter leads at SRM University-AP.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a
                  href="mailto:msc.community@srmap.edu.in"
                  className="fluent-btn fluent-btn-primary"
                  style={{ fontSize: '13px', padding: '8px 16px' }}
                >
                  <Mail size={14} /> Contact us
                </a>
                <Link
                  href={isTerms ? '/privacy' : '/terms'}
                  className="fluent-btn fluent-btn-secondary"
                  style={{ fontSize: '13px', padding: '8px 16px' }}
                >
                  {isTerms ? 'Read Privacy Policy' : 'Read Terms of Use'} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
