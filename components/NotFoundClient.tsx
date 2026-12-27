'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  ArrowLeft,
  Calendar,
  Search,
  Users,
  Ticket,
  Code2,
  BookOpen,
  Image as ImageIcon,
  Info,
  FileText,
  Shield,
  LogIn,
  X,
  ArrowUpRight,
} from 'lucide-react';

interface Destination {
  label: string;
  description: string;
  href: string;
  keywords: string;
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  featured?: boolean;
}

const DESTINATIONS: Destination[] = [
  {
    label: 'Events',
    description: 'Upcoming sessions and registrations',
    href: '/events',
    keywords: 'events schedule register upcoming calendar',
    icon: Calendar,
    featured: true,
  },
  {
    label: 'Workshops',
    description: 'Hands-on cloud, AI, and dev labs',
    href: '/workshops',
    keywords: 'workshops labs azure learning training',
    icon: BookOpen,
    featured: true,
  },
  {
    label: 'Hackathons',
    description: 'Build sprints and competitions',
    href: '/hackathons',
    keywords: 'hackathons synora sprint competition teams',
    icon: Code2,
    featured: true,
  },
  {
    label: 'Find ticket',
    description: 'Look up your QR pass & receipt',
    href: '/ticket',
    keywords: 'ticket qr pass wallet verify receipt registration',
    icon: Ticket,
    featured: true,
  },
  {
    label: 'Team',
    description: 'Chapter leads and core members',
    href: '/team',
    keywords: 'team members leads board leadership',
    icon: Users,
    featured: true,
  },
  {
    label: 'About MSC',
    description: 'Our charter, vision, and mentors',
    href: '/about',
    keywords: 'about chapter mission vision mentors srmap',
    icon: Info,
    featured: true,
  },
  {
    label: 'Gallery',
    description: 'Photos and highlights from campus',
    href: '/gallery',
    keywords: 'gallery photos pictures archive moments',
    icon: ImageIcon,
  },
  {
    label: 'Home',
    description: 'Return to the MSC portal overview',
    href: '/',
    keywords: 'home main index start landing',
    icon: Home,
  },
  {
    label: 'Sign in',
    description: 'Member and administrator portal',
    href: '/login',
    keywords: 'login sign in auth account admin member',
    icon: LogIn,
  },
  {
    label: 'Terms of use',
    description: 'Rules, payments, and refund policy',
    href: '/terms',
    keywords: 'terms of use legal refund policy rules conduct',
    icon: FileText,
  },
  {
    label: 'Privacy policy',
    description: 'How we collect and protect data',
    href: '/privacy',
    keywords: 'privacy policy data cookies razorpay security',
    icon: Shield,
  },
];

export default function NotFoundClient() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState('');

  const visibleDestinations = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return DESTINATIONS.filter((d) => d.featured);
    }
    return DESTINATIONS.filter(
      (d) =>
        d.label.toLowerCase().includes(trimmed) ||
        d.description.toLowerCase().includes(trimmed) ||
        d.href.toLowerCase().includes(trimmed) ||
        d.keywords.includes(trimmed)
    );
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (visibleDestinations.length > 0) {
      router.push(visibleDestinations[0].href);
    }
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 120px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 16px 72px',
        background: 'var(--bg)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '760px',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-rest)',
          overflow: 'hidden',
        }}
      >
        {/* Subtle Microsoft 4-color top accent rule */}
        <div
          aria-hidden="true"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            height: '3px',
          }}
        >
          <div style={{ background: '#f25022' }} />
          <div style={{ background: '#7fba00' }} />
          <div style={{ background: '#00a4ef' }} />
          <div style={{ background: '#ffb900' }} />
        </div>

        <div style={{ padding: 'clamp(28px, 5vw, 48px)' }}>
          {/* Status Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '20px',
              marginBottom: '24px',
            }}
          >
            <div style={{ maxWidth: '520px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '3px 10px',
                  background: 'var(--brand-soft)',
                  color: 'var(--brand)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.03em',
                  marginBottom: '14px',
                }}
              >
                <span>HTTP 404</span>
                <span aria-hidden="true">&bull;</span>
                <span>Page not found</span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(26px, 4.5vw, 34px)',
                  fontWeight: 600,
                  color: 'var(--text-strong)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                  margin: '0 0 10px 0',
                }}
              >
                We couldn&apos;t find that page.
              </h1>

              <p
                style={{
                  fontSize: '14.5px',
                  color: 'var(--text-muted)',
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                The link you followed may be outdated, moved, or mistyped.
                {pathname && pathname !== '/' && (
                  <>
                    {' '}
                    Requested path:{' '}
                    <code
                      style={{
                        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                        fontSize: '12.5px',
                        padding: '1px 6px',
                        borderRadius: '3px',
                        background: 'var(--bg-soft)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-strong)',
                        wordBreak: 'break-all',
                      }}
                    >
                      {pathname}
                    </code>
                  </>
                )}
              </p>
            </div>

            {/* Clean Typographic 404 Numeral */}
            <div
              aria-hidden="true"
              style={{
                fontSize: 'clamp(44px, 7vw, 64px)',
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: '-0.04em',
                color: 'var(--brand)',
                opacity: 0.9,
                fontVariantNumeric: 'tabular-nums',
                userSelect: 'none',
              }}
            >
              404
            </div>
          </div>

          {/* Primary Actions */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              marginBottom: '28px',
            }}
          >
            <Link
              href="/"
              className="fluent-btn fluent-btn-primary"
              style={{ padding: '9px 18px', fontSize: '13.5px' }}
            >
              <Home size={15} /> Back to home
            </Link>

            <button
              type="button"
              onClick={() => router.back()}
              className="fluent-btn fluent-btn-secondary"
              style={{ padding: '9px 16px', fontSize: '13.5px' }}
            >
              <ArrowLeft size={15} /> Go back
            </button>

            <Link
              href="/events"
              className="fluent-btn fluent-btn-subtle"
              style={{ padding: '9px 14px', fontSize: '13.5px' }}
            >
              <Calendar size={15} /> Browse events
            </Link>
          </div>

          {/* Divider + Quick Page Finder */}
          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: '24px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '14px',
              }}
            >
              <h2
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--text-muted)',
                  margin: 0,
                }}
              >
                {query.trim() ? 'Matching pages' : 'Popular destinations'}
              </h2>

              <form onSubmit={handleSearchSubmit} style={{ position: 'relative', width: '100%', maxWidth: '280px' }}>
                <Search
                  size={14}
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                    pointerEvents: 'none',
                  }}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Find a page..."
                  aria-label="Find a page on the MSC portal"
                  className="fluent-input"
                  style={{
                    paddingLeft: '32px',
                    paddingRight: query ? '30px' : '10px',
                    paddingTop: '6px',
                    paddingBottom: '6px',
                    fontSize: '13px',
                  }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    style={{
                      position: 'absolute',
                      right: '8px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      padding: '2px',
                      cursor: 'pointer',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <X size={14} />
                  </button>
                )}
              </form>
            </div>

            {visibleDestinations.length > 0 ? (
              <div className="notfound-grid">
                {visibleDestinations.map((dest) => {
                  const Icon = dest.icon;
                  return (
                    <Link key={dest.href} href={dest.href} className="notfound-dest-card">
                      <div
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                          color: 'var(--brand)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={15} />
                      </div>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div
                          style={{
                            fontSize: '13px',
                            fontWeight: 600,
                            color: 'var(--text-strong)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '4px',
                          }}
                        >
                          <span>{dest.label}</span>
                          <ArrowUpRight size={12} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                        </div>
                        <div
                          style={{
                            fontSize: '11.5px',
                            color: 'var(--text-muted)',
                            lineHeight: 1.35,
                            marginTop: '2px',
                          }}
                        >
                          {dest.description}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div
                style={{
                  padding: '20px',
                  textAlign: 'center',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-soft)',
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                }}
              >
                No pages match &ldquo;{query.trim()}&rdquo;.{' '}
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--brand)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Show popular pages
                </button>
              </div>
            )}
          </div>

          {/* Quiet Legal & Support Footer */}
          <div
            style={{
              marginTop: '28px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              fontSize: '12px',
              color: 'var(--text-muted)',
            }}
          >
            <span>Need help finding something? Email{' '}
              <a href="mailto:msc.community@srmap.edu.in" style={{ fontWeight: 500 }}>
                msc.community@srmap.edu.in
              </a>
            </span>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Link href="/terms" style={{ color: 'var(--text-muted)' }}>
                Terms of use
              </Link>
              <span aria-hidden="true">|</span>
              <Link href="/privacy" style={{ color: 'var(--text-muted)' }}>
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
