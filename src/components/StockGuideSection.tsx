import type { ReactNode } from 'react';
import { STOCK_GUIDE, type StockBlock } from '../data/stockGuide';
import type { FlatSector } from '../data/taxonomy';
import type { AppView } from '../types';

interface StockGuideSectionProps {
  sector: FlatSector;
  passActive: boolean;
  onBack: () => void;
  onOpenCluster: (clusterId: string) => void;
  onOpenSector: (sectorName: string) => void;
  onSwitchView: (view: AppView) => void;
  onOpenPassModal: () => void;
}

function isGatedStockSection(num: string): boolean {
  return /^[4-9A-Za-z]/.test(num.trim());
}

function renderCitedText(text: string): ReactNode {
  const parts = text.split(/(\[[SE]\d+\])/g);
  return parts.map((part, idx) => {
    const match = part.match(/^\[([SE]\d+)\]$/);
    if (match) {
      const code = match[1];
      const href = STOCK_GUIDE.urls[code];
      if (href) {
        return (
          <a
            key={idx}
            className="sm-cite"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {part}
          </a>
        );
      }
    }
    return <span key={idx}>{part}</span>;
  });
}

function renderBlocks(blocks: StockBlock[]): ReactNode[] {
  const nodes: ReactNode[] = [];
  let listBuf: string[] = [];

  const flushList = (keyPrefix: number) => {
    if (listBuf.length > 0) {
      nodes.push(
        <ul key={`ul-${keyPrefix}`} className="cg-ul">
          {listBuf.map((t, i) => (
            <li key={i}>{renderCitedText(t)}</li>
          ))}
        </ul>
      );
      listBuf = [];
    }
  };

  blocks.forEach((b, idx) => {
    if (b.t === 'li') {
      listBuf.push(b.text);
      return;
    }
    flushList(idx);
    if (b.t === 'p') {
      nodes.push(
        <p key={idx} className="cg-p">
          {renderCitedText(b.text)}
        </p>
      );
    } else if (b.t === 'h') {
      nodes.push(
        <h4 key={idx} className="cg-h4">
          {b.text}
        </h4>
      );
    } else if (b.t === 'note') {
      nodes.push(
        <p key={idx} className="cg-note">
          {renderCitedText(b.text)}
        </p>
      );
    } else if (b.t === 'table') {
      nodes.push(
        <div key={idx} className="cg-table-wrap">
          <table className="cg-table">
            <thead>
              <tr>
                {b.head.map((x, hIdx) => (
                  <th key={hIdx}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, rIdx) => (
                <tr key={rIdx}>
                  {r.map((cell, cIdx) => (
                    <td key={cIdx}>
                      {b.head[cIdx] === 'Link' && /^https?:/.test(cell) ? (
                        <a
                          className="sm-cite"
                          href={cell}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open source
                        </a>
                      ) : (
                        renderCitedText(cell)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    } else if (b.t === 'fig') {
      const f = STOCK_GUIDE.figs[String(b.n)];
      if (f) {
        nodes.push(
          <figure key={idx} className="cg-figure sm-figure">
            <div className="cg-art">
              <img src={f.src} width={f.w} height={f.h} alt={b.cap} />
            </div>
            <figcaption>{renderCitedText(b.cap)}</figcaption>
          </figure>
        );
      }
    }
  });

  flushList(blocks.length);
  return nodes;
}

export function StockGuideSection({
  sector,
  passActive,
  onBack,
  onOpenCluster,
  onOpenSector,
  onSwitchView,
  onOpenPassModal,
}: StockGuideSectionProps) {
  const names = Object.keys(STOCK_GUIDE.pages);
  const allSections = STOCK_GUIDE.pages[sector.name] || [];
  const visibleSections = passActive
    ? allSections
    : allSections.filter((s) => !isGatedStockSection(s.num));
  const hiddenCount = allSections.length - visibleSections.length;
  const next = names[names.indexOf(sector.name) + 1];

  return (
    <div className="sector-page-wrap">
      <div className="sector-page-header">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div>
            <span
              className="wf-badge mono"
              style={{ background: sector.clusterColor, color: '#fff' }}
            >
              Cluster {sector.clusterId} · Stock Market
            </span>
            <h1
              style={{
                margin: '8px 0 0',
                fontSize: '28px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
              }}
            >
              {sector.name}
            </h1>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button className="btn sm" onClick={onBack}>
              ← Back
            </button>
            <button className="btn sm" onClick={() => onOpenCluster(sector.clusterId)}>
              Cluster {sector.clusterId} Overview
            </button>
            <button className="btn sm or" onClick={() => onSwitchView('assessment')}>
              {passActive ? 'Check Fit (20Q) →' : '5-Q Quick Fit (Free) →'}
            </button>
          </div>
        </div>
        <div className="sector-tags" style={{ marginTop: '16px' }}>
          {names.map((n) => {
            const pageSections = STOCK_GUIDE.pages[n] || [];
            const pageLocked = !passActive && pageSections.every((s) => isGatedStockSection(s.num));
            return (
              <button
                key={n}
                className={`sector-tag ${n === sector.name ? 'sm-on' : ''}`}
                onClick={() => onOpenSector(n)}
              >
                {n}
                {pageLocked ? ' · Pass' : ''}
              </button>
            );
          })}
        </div>
      </div>

      <div className="sector-page-body">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px',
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
              ? 'PASS ACTIVE · ALL STOCK MARKET PARTS 01–06 & SOURCES UNLOCKED'
              : 'PARTS 01–03 FREE · COURSES, SYLLABI & SOURCES (PARTS 04–06, A–B) IN PASS'}
          </span>
          {!passActive ? (
            <button type="button" className="btn sm or" onClick={onOpenPassModal}>
              Unlock Parts 04–07 →
            </button>
          ) : null}
        </div>

        <div className="cg-callout" style={{ borderLeftColor: '#B45309', margin: 0 }}>
          For education only, not career, investment, tax or legal advice. Pay figures are averages
          or expected minimums from the named sources and do not predict your pay. No source gives
          hire rates. US figures come from BLS; Indian figures from the NICS brochure and Payscale.
          A domain expert has not yet reviewed this guide, so check current rules with SEBI, NISM
          and the employer. Facts as of December 2026.
        </div>

        {visibleSections.map((s) => (
          <section key={`${s.num}-${s.title}`} className="dd-section">
            <div className="dd-section-head">
              <span className="sm-num mono">
                {s.num === 'A' || s.num === 'B' ? `Appendix ${s.num}` : s.num}
              </span>
              <h3 className="dd-title">{s.title}</h3>
            </div>
            {s.lead ? <p className="cg-p">{renderCitedText(s.lead)}</p> : null}
            {renderBlocks(s.blocks)}
          </section>
        ))}

        {hiddenCount > 0 ? (
          <div id="stock-pass-gate" className="swiss-pass-gate-card" style={{ marginTop: 0 }}>
            <div className="mono swiss-pass-gate-kicker">
              PARTS 01–03 FREE COMPLETE · {hiddenCount} DEEP SECTIONS IN PERSONALISED PASS
            </div>
            <h3>Unlock Stock Market Courses, Independent Routes, 5-Layer Syllabus &amp; Sources</h3>
            <p>
              Free mode gives full access to Parts 01–03 (Market Overview, Pay &amp; Growth, and all
              8 Job Families). Activate your 6-month Personalised Pass to unlock NISM certification
              guides (Part 04), Independent/Sub-Broker economics (Part 05), 5-Layer Syllabus (Part
              06), and References &amp; Glossary (Appendices A &amp; B).
            </p>
            <button type="button" className="btn or" onClick={onOpenPassModal}>
              Unlock Parts 04–07 &amp; Sources with Pass →
            </button>
          </div>
        ) : null}

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {next ? (
            <button className="btn dark" onClick={() => onOpenSector(next)}>
              Next: {next} →
            </button>
          ) : null}
          {sector.name !== names[0] ? (
            <button className="btn" onClick={() => onOpenSector(names[0])}>
              Stock Market Overview (Parts 01–03)
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
