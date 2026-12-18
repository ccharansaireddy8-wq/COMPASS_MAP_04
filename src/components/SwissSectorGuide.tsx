import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { SwissGuideDoc, SwissNode } from '../data/swissGuideTypes';

interface SwissSectorGuideProps {
  doc: SwissGuideDoc;
  passActive?: boolean;
  onOpenPassModal?: () => void;
}

interface SwissSectorGuideLoaderProps {
  slug: string;
  title: string;
  passActive?: boolean;
  onOpenPassModal?: () => void;
}

const VOID_TAGS = new Set([
  'br',
  'hr',
  'img',
  'input',
  'path',
  'rect',
  'circle',
  'line',
  'polygon',
  'polyline',
  'ellipse',
]);

const GATED_SECTION_RE = /(?:^|-)(?:part-0[4-7]|appendix-[ab])$/i;
const COMPENDIUM_GATE_ANCHOR_RE = /(?:^|-)part-04$/i;

const guideCache = new Map<string, SwissGuideDoc>();

function extractNodeText(node: SwissNode): string {
  if (typeof node === 'string') return node;
  if (!node.children || node.children.length === 0) return '';
  return node.children.map(extractNodeText).join(' ');
}

function getNodeId(node: SwissNode): string {
  if (typeof node === 'string') return '';
  return typeof node.attrs?.id === 'string' ? node.attrs.id : '';
}

function treeHasGatedNode(nodes: SwissNode[]): boolean {
  for (const node of nodes) {
    if (typeof node === 'string') continue;
    if (GATED_SECTION_RE.test(getNodeId(node))) return true;
    if (node.children && node.children.length > 0 && treeHasGatedNode(node.children)) {
      return true;
    }
  }
  return false;
}

export function SwissSectorGuide({
  doc,
  passActive = false,
  onOpenPassModal,
}: SwissSectorGuideProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = useMemo(() => searchQuery.trim().toLowerCase(), [searchQuery]);

  const isCompendium = useMemo(
    () =>
      doc.idPrefix?.startsWith('compendium') ||
      doc.nodes.some((n) => getNodeId(n) === 'compendium-index'),
    [doc.idPrefix, doc.nodes]
  );

  const hasHiddenDeepParts = useMemo(
    () => !passActive && treeHasGatedNode(doc.nodes),
    [doc.nodes, passActive]
  );

  const scrollToGate = useCallback(() => {
    const gateEl =
      document.getElementById('swiss-pass-gate') ||
      document.querySelector<HTMLElement>('.swiss-pass-gate-card');
    if (gateEl) {
      gateEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      onOpenPassModal?.();
    }
  }, [onOpenPassModal]);

  const scrollToAnchor = useCallback(
    (rawId: string) => {
      if (!passActive && GATED_SECTION_RE.test(rawId)) {
        scrollToGate();
        return;
      }

      const targetId = `${doc.idPrefix}-${rawId}`;
      const scrollNow = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (!passActive && /^ref-/i.test(rawId)) {
          scrollToGate();
        }
      };
      const existing = document.getElementById(targetId);
      if (
        existing &&
        (existing.classList.contains('hidden-by-search') || existing.closest('.hidden-by-search'))
      ) {
        setSearchQuery('');
        requestAnimationFrame(scrollNow);
        return;
      }
      scrollNow();
    },
    [doc.idPrefix, passActive, scrollToGate]
  );

  const renderNode = (
    node: SwissNode,
    key: React.Key,
    context: { inPart03: boolean; inAppendixSection: boolean; inAppendixTbody: boolean }
  ): React.ReactNode => {
    if (typeof node === 'string') {
      return node;
    }

    const { tag, attrs = {}, children = [] } = node;
    const rawId = typeof attrs.id === 'string' ? attrs.id : undefined;

    if (!passActive && rawId && GATED_SECTION_RE.test(rawId)) {
      if (isCompendium && COMPENDIUM_GATE_ANCHOR_RE.test(rawId)) {
        return (
          <div
            key={`gate-${rawId}-${key}`}
            className="swiss-pass-gate-card"
            style={{ margin: '20px 0 28px' }}
          >
            <div className="mono swiss-pass-gate-kicker">
              PARTS 01–03 FREE COMPLETE · PARTS 04–07 IN PERSONALISED PASS
            </div>
            <h3>Unlock Parts 04–07, Verified Colleges, Syllabus &amp; [E#] Sources</h3>
            <p>
              Free mode includes Parts 01–03 (Big Picture, Jobs &amp; Pay, and Career Families) for
              this sector. Activate your 6-month Personalised Pass to unlock Parts 04–07 and source
              appendices across the entire compendium.
            </p>
            <button
              type="button"
              className="btn or"
              onClick={() => onOpenPassModal?.()}
            >
              Unlock All Parts 04–07 with Personalised Pass →
            </button>
          </div>
        );
      }
      return null;
    }

    const nextInPart03 =
      context.inPart03 || (typeof rawId === 'string' && /(^|-)part-03$/i.test(rawId));
    const nextInAppendixSection =
      context.inAppendixSection ||
      (typeof rawId === 'string' && /(^|-)appendix-[ab]$/i.test(rawId));
    const nextInAppendixTbody =
      context.inAppendixTbody || (context.inAppendixSection && tag === 'tbody');

    const props: Record<string, unknown> = { key };

    for (const [attrKey, attrVal] of Object.entries(attrs)) {
      if (attrVal === undefined) continue;
      if (attrKey === 'id' && typeof attrVal === 'string') {
        props.id = `${doc.idPrefix}-${attrVal}`;
        props['data-anchor-target'] = '';
      } else {
        props[attrKey] = attrVal;
      }
    }

    const isLockedTocLink =
      !passActive &&
      tag === 'a' &&
      typeof attrs.href === 'string' &&
      attrs.href.startsWith('#') &&
      GATED_SECTION_RE.test(attrs.href.slice(1));

    if (tag === 'a' && typeof attrs.href === 'string') {
      if (attrs.href.startsWith('#')) {
        const rawTarget = attrs.href.slice(1);
        props.onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
          e.preventDefault();
          scrollToAnchor(rawTarget);
        };
        if (isLockedTocLink) {
          props.title = 'Included in Personalised Pass (Parts 04–07)';
        }
      } else if (/^https?:\/\//i.test(attrs.href)) {
        props.target = '_blank';
        props.rel = 'noopener noreferrer';
      }
    }

    if (trimmedQuery) {
      const cls = typeof attrs.className === 'string' ? attrs.className : '';
      const classTokens = cls ? cls.split(/\s+/) : [];
      const shouldFilter =
        (context.inPart03 && tag === 'article') ||
        (context.inAppendixTbody && tag === 'tr') ||
        classTokens.includes('guide-family-article') ||
        classTokens.includes('guide-reference-row') ||
        classTokens.includes('guide-glossary-row') ||
        classTokens.includes('family-card') ||
        classTokens.includes('blueprint-card');

      if (shouldFilter) {
        const text = extractNodeText(node).toLowerCase();
        if (!text.includes(trimmedQuery)) {
          props.className = `${cls} hidden-by-search`.trim();
        }
      }
    }

    if (VOID_TAGS.has(tag) || children.length === 0) {
      return React.createElement(tag, props);
    }

    const renderedChildren = children.map((child, idx) =>
      renderNode(child, idx, {
        inPart03: nextInPart03,
        inAppendixSection: nextInAppendixSection,
        inAppendixTbody: nextInAppendixTbody,
      })
    );

    if (isLockedTocLink) {
      renderedChildren.push(' (Pass)');
    }

    return React.createElement(tag, props, ...renderedChildren);
  };

  const rootClassName = `swiss-guide-root ${doc.bodyClassName || ''}`.trim();
  const rootStyle = doc.themeVars as React.CSSProperties | undefined;

  return (
    <div
      id="swiss-guide"
      className={rootClassName}
      style={rootStyle}
      data-anchor-target=""
    >
      <div className="swiss-guide-topbar">
        <div className="swiss-guide-topbar-inner">
          <button
            type="button"
            onClick={() => scrollToAnchor('top')}
            className="font-display font-bold text-base bg-transparent border-0 p-0 text-left"
            style={{ color: 'var(--ink-primary)' }}
          >
            {doc.title}
          </button>

          <nav className="swiss-guide-nav" aria-label={`${doc.title} quick sections`}>
            {doc.navItems.map((item) => {
              const target = item.href.startsWith('#') ? item.href.slice(1) : '';
              const isLocked = !passActive && GATED_SECTION_RE.test(target);
              return (
                <a
                  key={`${item.href}-${item.label}`}
                  href={item.href}
                  className="swiss-guide-nav-link"
                  onClick={(e) => {
                    if (item.href.startsWith('#')) {
                      e.preventDefault();
                      scrollToAnchor(target);
                    }
                  }}
                >
                  {item.label}
                  {isLocked ? ' · Pass' : ''}
                </a>
              );
            })}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={doc.searchPlaceholder}
              aria-label={doc.searchPlaceholder}
              className="swiss-guide-search"
            />
            {searchQuery ? (
              <button
                type="button"
                className="btn sm"
                onClick={() => setSearchQuery('')}
              >
                Clear
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div id={`${doc.idPrefix}-top`} className="swiss-guide-body" data-anchor-target="">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '18px',
            padding: '10px 14px',
            borderRadius: '12px',
            border: '1px solid var(--border-light)',
            background: passActive ? '#f0fdf4' : '#fffaf5',
          }}
        >
          <span
            className="mono"
            style={{
              fontSize: '11.5px',
              fontWeight: 700,
              color: passActive ? '#15803d' : '#9a3412',
            }}
          >
            {passActive
              ? 'PASS ACTIVE · ALL PARTS 01–07 & [E#] SOURCES UNLOCKED'
              : 'FREE PREVIEW · PARTS 01–03 OPEN · PARTS 04–07 & [E#] SOURCES IN PASS'}
          </span>
          {!passActive && hasHiddenDeepParts ? (
            <button
              type="button"
              className="btn sm or"
              onClick={() => onOpenPassModal?.()}
            >
              Unlock Parts 04–07 →
            </button>
          ) : null}
        </div>

        {doc.nodes.map((node, idx) =>
          renderNode(node, idx, {
            inPart03: false,
            inAppendixSection: false,
            inAppendixTbody: false,
          })
        )}

        {hasHiddenDeepParts ? (
          <div id="swiss-pass-gate" className="swiss-pass-gate-card">
            <div className="mono swiss-pass-gate-kicker">
              PARTS 01–03 FREE SNAPSHOT COMPLETE · UNLOCK EXECUTION DEPTH
            </div>
            <h3>Continue to Parts 04–07 &amp; [E#] Source Vault</h3>
            <p>
              Free users read the Big Picture (Part 01), Entry &amp; Mid Pay Reality (Part 02), and
              Career Families (Part 03). Unlock your 6-month Personalised Pass to access the deep
              action sections for <strong>{doc.title}</strong>:
            </p>
            <div className="swiss-pass-gate-grid">
              <div>
                <strong>04 · Verified Colleges &amp; Entrance Routes</strong>
                <span>National institutes, eligibility rules &amp; fee-vs-ROI trade-offs</span>
              </div>
              <div>
                <strong>05 · Independent &amp; Business Economics</strong>
                <span>Freelance pricing, startup models &amp; GST/licensing rules</span>
              </div>
              <div>
                <strong>06 · Structured 5-Layer Syllabus</strong>
                <span>Curated curriculum sequence across 3 difficulty tiers</span>
              </div>
              <div>
                <strong>07 &amp; Appendix A · Statutory Legal Vault</strong>
                <span>Compliance rules, 4-week study plan &amp; full Tier 1–4 links</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '16px' }}>
              <button
                type="button"
                className="btn or"
                onClick={() => onOpenPassModal?.()}
              >
                Unlock Parts 04–07 with Personalised Pass →
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function SwissSectorGuideLoader({
  slug,
  title,
  passActive = false,
  onOpenPassModal,
}: SwissSectorGuideLoaderProps) {
  const [doc, setDoc] = useState<SwissGuideDoc | null>(() => guideCache.get(slug) ?? null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const cached = guideCache.get(slug);
    if (cached) {
      setDoc(cached);
      setError(null);
      return;
    }

    let cancelled = false;
    setDoc(null);
    setError(null);

    fetch(`/guides/${slug}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SwissGuideDoc>;
      })
      .then((loaded) => {
        guideCache.set(slug, loaded);
        if (!cancelled) {
          setDoc(loaded);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : 'Failed to load guide';
          setError(msg);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug, attempt]);

  if (error) {
    return (
      <div id="swiss-guide" className="swiss-guide-root" data-anchor-target="">
        <div className="swiss-guide-body" style={{ textAlign: 'center', padding: '42px 24px' }}>
          <h3 style={{ margin: '0 0 8px' }}>Unable to load {title}</h3>
          <p style={{ margin: '0 0 16px', color: 'var(--ink-secondary)', fontSize: '14px' }}>
            {error}
          </p>
          <button
            type="button"
            className="btn sm dark"
            onClick={() => setAttempt((a) => a + 1)}
          >
            Retry Loading Guide
          </button>
        </div>
      </div>
    );
  }

  if (!doc) {
    return (
      <div id="swiss-guide" className="swiss-guide-root" data-anchor-target="">
        <div className="swiss-guide-body" style={{ padding: '36px 24px' }}>
          <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
            Loading {title}…
          </div>
        </div>
      </div>
    );
  }

  return (
    <SwissSectorGuide
      doc={doc}
      passActive={passActive}
      onOpenPassModal={onOpenPassModal}
    />
  );
}
