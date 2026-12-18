import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  PLAYBOOK_COMPARATOR_OVERRIDES,
  getCuratedMediaVault,
  getRealitySliderMetrics,
  getRoleFlashcards,
  getSampleSectorFaqs,
  getSectorComparisonRow,
  getSectorStarterChecklist,
  getSuggestedComparePartner,
} from '../data/career80Data';
import { CUSTOM_SECTOR_HTML_GUIDES } from '../data/sectorHtmlGuides';
import { STOCK_GUIDE } from '../data/stockGuide';
import { SWISS_GUIDE_MANIFEST } from '../data/swissGuides';
import { ALL_SECTORS, DEEP_DIVE_OVERRIDES } from '../data/taxonomy';
import type { AppView } from '../types';
import { CryptoGuideSection } from './CryptoGuideSection';
import { StockGuideSection } from './StockGuideSection';
import { SwissSectorGuideLoader } from './SwissSectorGuide';

interface SectorDetailViewProps {
  sectorName: string;
  passActive: boolean;
  onBack: () => void;
  onOpenCluster: (clusterId: string) => void;
  onOpenSector: (sectorName: string) => void;
  onSwitchView: (view: AppView) => void;
  onAskAiAboutSector: (sectorName: string) => void;
  onOpenPassModal: () => void;
}

type LayerMode = 'interactive' | 'deep';
type FlashcardTab = 'realDay' | 'payAndRisk' | 'firstProof';

export function SectorDetailView({
  sectorName,
  passActive,
  onBack,
  onOpenCluster,
  onOpenSector,
  onSwitchView,
  onAskAiAboutSector,
  onOpenPassModal,
}: SectorDetailViewProps) {
  const sector = ALL_SECTORS.find((s) => s.name === sectorName) || ALL_SECTORS[0];

  const [layerMode, setLayerMode] = useState<LayerMode>('interactive');
  const [flashTab, setFlashTab] = useState<FlashcardTab>('realDay');
  const [expStage, setExpStage] = useState<0 | 1 | 2>(0);
  const [workMode, setWorkMode] = useState<'salaried' | 'freelance'>('salaried');
  const [compareLeft, setCompareLeft] = useState<string>(sector.name);
  const [compareRight, setCompareRight] = useState<string>(() =>
    getSuggestedComparePartner(sector.name)
  );
  const [expandedClipId, setExpandedClipId] = useState<string | null>(null);
  const [checkedWeeks, setCheckedWeeks] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  // Sync comparator & local checklist when active sector changes
  useEffect(() => {
    setCompareLeft(sector.name);
    setCompareRight(getSuggestedComparePartner(sector.name));
    setExpandedClipId(null);
    setOpenFaqIdx(0);
    try {
      const saved = window.localStorage.getItem(`compassmap_checklist_${sector.name}`);
      setCheckedWeeks(saved ? (JSON.parse(saved) as Record<string, boolean>) : {});
    } catch {
      setCheckedWeeks({});
    }
  }, [sector.name]);

  const toggleWeekCheck = useCallback(
    (week: string) => {
      setCheckedWeeks((prev) => {
        const next = { ...prev, [week]: !prev[week] };
        try {
          window.localStorage.setItem(`compassmap_checklist_${sector.name}`, JSON.stringify(next));
        } catch {
          // ignore quota error
        }
        return next;
      });
    },
    [sector.name]
  );

  const flashcards = useMemo(() => getRoleFlashcards(sector), [sector]);
  const reality = useMemo(
    () => getRealitySliderMetrics(sector, expStage, workMode),
    [sector, expStage, workMode]
  );
  const leftComp = useMemo(() => getSectorComparisonRow(compareLeft), [compareLeft]);
  const rightComp = useMemo(() => getSectorComparisonRow(compareRight), [compareRight]);
  const mediaVault = useMemo(() => getCuratedMediaVault(sector), [sector]);
  const checklist = useMemo(() => getSectorStarterChecklist(sector), [sector]);
  const sampleFaqs = useMemo(() => getSampleSectorFaqs(sector), [sector]);

  const completedCount = useMemo(
    () => checklist.filter((item) => checkedWeeks[item.week]).length,
    [checklist, checkedWeeks]
  );

  if (STOCK_GUIDE.pages[sector.name]) {
    return (
      <StockGuideSection
        sector={sector}
        passActive={passActive}
        onBack={onBack}
        onOpenCluster={onOpenCluster}
        onOpenSector={onOpenSector}
        onSwitchView={onSwitchView}
        onOpenPassModal={onOpenPassModal}
      />
    );
  }

  const data = DEEP_DIVE_OVERRIDES[sector.name] || {
    subfields: [
      `Applied ${sector.name} Operations`,
      `${sector.subcategory} R&D & Systems`,
      `Quality, Compliance & Standards`,
      `Commercial & Product Integration`,
    ],
    paths: {
      jobs: `Specialist, Analyst, and Technical Lead roles across ${sector.subcategory} enterprises and consultancies.`,
      startup: `B2B service providers, specialized tooling, or D2C ventures solving bottlenecks in ${sector.name}.`,
      abroad: `Strong demand in global hubs across North America, Europe, Singapore, and Japan for certified specialists.`,
    },
    privateTrack: {
      roles: `${sector.name} Specialist, Operations Lead, Domain Consultant`,
      skills: `Domain fundamentals in ${sector.subcategory}, analytical problem solving, industry workflows (${sector.env}).`,
      proof: `Documented case study, internship project, or public portfolio demonstrating applied execution in ${sector.name}.`,
    },
    govtTrack: {
      exams:
        sector.exam === 'high'
          ? 'National & State Public Service Commissions, UPSC, GATE, or specialized Ministry Recruitment Boards.'
          : 'PSU R&D divisions, Autonomous Research Councils, and State Technical Boards.',
      syllabus: `Core ${sector.subcategory} fundamentals, Quantitative Aptitude, Domain Standards & Regulatory Frameworks.`,
      deadlines:
        'Official notifications typically open Q1–Q3 annually; check official websites for current dates.',
    },
    quotes: [],
  };

  const customGuide = CUSTOM_SECTOR_HTML_GUIDES[sector.name];
  const swissGuideMeta = SWISS_GUIDE_MANIFEST[sector.name];
  const hasCryptoGuide = sector.name === 'Crypto Trading';
  const hasBespokeGuide = hasCryptoGuide || Boolean(customGuide) || Boolean(swissGuideMeta);

  const siblingSectors = ALL_SECTORS.filter(
    (s) => s.clusterId === sector.clusterId && s.name !== sector.name
  ).slice(0, 6);

  const featuredCompareNames = Object.keys(PLAYBOOK_COMPARATOR_OVERRIDES).slice(0, 8);

  const handleDownloadShareCard = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background (Swiss Terracotta Light Paper)
    ctx.fillStyle = '#FAFAF8';
    ctx.fillRect(0, 0, 1080, 1080);

    // Border & Accent Strip
    ctx.fillStyle = '#F26B1D';
    ctx.fillRect(0, 0, 1080, 24);
    ctx.strokeStyle = '#E4E4E7';
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 64, 984, 952);

    ctx.fillStyle = '#18181B';
    ctx.font = '700 22px monospace';
    ctx.fillText(`COMPASSMAP · CLUSTER ${sector.clusterId} · ${sector.clusterName.toUpperCase()}`, 96, 132);

    ctx.fillStyle = '#18181B';
    ctx.font = '800 54px sans-serif';
    ctx.fillText(sector.name.slice(0, 30), 96, 210);

    ctx.fillStyle = '#52525B';
    ctx.font = '500 26px sans-serif';
    ctx.fillText(`${sector.subcategory} · ${sector.env}`, 96, 258);

    const drawBox = (y: number, label: string, val: string, accent: string) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(96, y, 888, 154);
      ctx.strokeStyle = '#E4E4E7';
      ctx.lineWidth = 2;
      ctx.strokeRect(96, y, 888, 154);

      ctx.fillStyle = accent;
      ctx.font = '700 20px monospace';
      ctx.fillText(label, 128, y + 46);

      ctx.fillStyle = '#18181B';
      ctx.font = '600 27px sans-serif';
      const trimmed = val.length > 58 ? `${val.slice(0, 55)}...` : val;
      ctx.fillText(trimmed, 128, y + 104);
    };

    drawBox(310, 'REALISTIC PAY PROGRESSION (INDIA)', `${leftComp.entryPay} Entry -> ${leftComp.midPay} Mid`, '#16A34A');
    drawBox(490, 'FIRST PORTFOLIO PROOF REQUIRED', leftComp.firstProof, '#F26B1D');
    drawBox(670, 'CORE RISK & WATCH-OUT', leftComp.coreRisk, '#DC2626');

    ctx.fillStyle = '#18181B';
    ctx.font = '700 26px monospace';
    ctx.fillText(
      `12-WEEK PROGRESS: ${completedCount} / 12 MILESTONES DONE`,
      96,
      890
    );

    ctx.fillStyle = '#71717A';
    ctx.font = '500 22px sans-serif';
    ctx.fillText('See the whole map of 160 careers before you choose · compassmap.in', 96, 960);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `CompassMap_${sector.name.replace(/[^a-z0-9]+/gi, '_')}.png`;
    a.click();
  };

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
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px',
                flexWrap: 'wrap',
              }}
            >
              <span
                className="wf-badge mono"
                style={{ background: sector.clusterColor, color: '#fff' }}
              >
                Cluster {sector.clusterId}
              </span>
              <span className="wf-badge mono">
                {sector.type === 'core' ? '● Core Sector' : '◌ Hidden-in-Plain-Sight'}
              </span>
              <span
                className={`wf-badge mono ${hasBespokeGuide ? 'guide-depth-verified' : 'guide-depth-snapshot'}`}
              >
                {hasBespokeGuide
                  ? '✓ Verified Deep-Dive Monograph'
                  : 'Quick Snapshot · Deep Guide Coming Soon'}
              </span>
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: '28px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
              }}
            >
              {sector.name}
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: '14px', color: 'var(--text-sec)' }}>
              {sector.clusterName} &nbsp;›&nbsp; {sector.subcategory} · {sector.env}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="btn sm" onClick={onBack}>
              ← Back
            </button>
            <button type="button" className="btn sm" onClick={() => onOpenCluster(sector.clusterId)}>
              Cluster {sector.clusterId} Overview
            </button>
            <button type="button" className="btn sm or" onClick={() => onSwitchView('assessment')}>
              {passActive ? 'Check Fit (20Q) →' : '5-Q Quick Fit (Free) →'}
            </button>
          </div>
        </div>

        {/* TWO-LAYER ARCHITECTURE SWITCHER */}
        <div className="sector-layer-bar" role="tablist" aria-label="Sector view depth">
          <button
            type="button"
            role="tab"
            aria-selected={layerMode === 'interactive'}
            className={`sector-layer-tab ${layerMode === 'interactive' ? 'active' : ''}`}
            onClick={() => setLayerMode('interactive')}
          >
            <span>⚡ 60-Second Interactive Overview</span>
            <span className="mono sector-layer-sub">Flashcards · Reality Slider · Compare · Checklist</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={layerMode === 'deep'}
            className={`sector-layer-tab ${layerMode === 'deep' ? 'active' : ''}`}
            onClick={() => setLayerMode('deep')}
          >
            <span>
              📘 Read Deep Verified Report &amp; Sources
            </span>
            <span className="mono sector-layer-sub">
              {swissGuideMeta
                ? 'Parts 01–03 Free · Parts 04–07 & [E#] Pass'
                : hasCryptoGuide
                  ? 'Sections 01–12 Free · Sections 13–20 & Sources Pass'
                  : 'Overview & FAQs Free · Syllabi & Deadlines Pass'}
            </span>
          </button>
        </div>
      </div>

      {layerMode === 'interactive' ? (
        <div className="sector-page-body">
          {/* 1. 3-TAB ROLE FLASHCARDS */}
          <section className="dd-section">
            <div className="dd-section-head">
              <span className="dd-num mono">1</span>
              <h3 className="dd-title">3-Tab Role Flashcards (Finish in 45 Seconds)</h3>
            </div>

            <div className="fc-tab-strip" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={flashTab === 'realDay'}
                className={`fc-tab ${flashTab === 'realDay' ? 'active' : ''}`}
                onClick={() => setFlashTab('realDay')}
              >
                01 · A Real Tuesday
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={flashTab === 'payAndRisk'}
                className={`fc-tab ${flashTab === 'payAndRisk' ? 'active' : ''}`}
                onClick={() => setFlashTab('payAndRisk')}
              >
                02 · Pay &amp; Core Risk
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={flashTab === 'firstProof'}
                className={`fc-tab ${flashTab === 'firstProof' ? 'active' : ''}`}
                onClick={() => setFlashTab('firstProof')}
              >
                03 · First Portfolio Proof
              </button>
            </div>

            {flashTab === 'realDay' ? (
              <div className="fc-card">
                <div className="fc-card-title">{flashcards.realDay.title}</div>
                <p className="fc-card-sub">{flashcards.realDay.environmentNote}</p>
                <div className="fc-schedule-list">
                  {flashcards.realDay.schedule.map((slot) => (
                    <div key={slot} className="fc-schedule-item">
                      {slot}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {flashTab === 'payAndRisk' ? (
              <div className="fc-card">
                <div className="fc-metrics-grid">
                  <div className="fc-metric">
                    <span className="mono">ENTRY BAND (0–2 YRS)</span>
                    <strong>{flashcards.payAndRisk.entryBand}</strong>
                  </div>
                  <div className="fc-metric">
                    <span className="mono">MID BAND (3–6 YRS)</span>
                    <strong>{flashcards.payAndRisk.midBand}</strong>
                  </div>
                  <div className="fc-metric risk">
                    <span className="mono">PRIMARY RISK</span>
                    <strong>{flashcards.payAndRisk.primaryRisk}</strong>
                  </div>
                </div>
                <p className="fc-card-sub" style={{ marginTop: '12px' }}>
                  <strong>Reality Check:</strong> {flashcards.payAndRisk.realityCheck}
                </p>
              </div>
            ) : null}

            {flashTab === 'firstProof' ? (
              <div className="fc-card">
                <div className="fc-proof-banner">
                  <span className="mono">CONCRETE DELIVERABLE TO BUILD FIRST</span>
                  <strong>{flashcards.firstProof.deliverable}</strong>
                </div>
                <div className="fc-proof-meta">
                  <div>
                    <strong>Timeline:</strong> {flashcards.firstProof.timebox}
                  </div>
                  <div>
                    <strong>What Evaluators Look For:</strong> {flashcards.firstProof.portfolioTip}
                  </div>
                </div>
              </div>
            ) : null}
          </section>

          {/* 2. LIFESTYLE & INCOME REALITY SLIDER */}
          <section className="dd-section">
            <div className="dd-section-head">
              <span className="dd-num mono">2</span>
              <h3 className="dd-title">Lifestyle &amp; Income Reality Simulator</h3>
            </div>

            <div className="reality-controls">
              <div className="reality-slider-wrap">
                <div className="reality-label-row">
                  <label htmlFor="exp-stage-slider">
                    Experience Stage:{' '}
                    <strong>
                      {expStage === 0 ? '0–2 Years (Entry)' : expStage === 1 ? '3–6 Years (Mid)' : '6+ Years (Senior)'}
                    </strong>
                  </label>
                  <span className="mono">{expStage + 1} / 3</span>
                </div>
                <input
                  id="exp-stage-slider"
                  type="range"
                  min={0}
                  max={2}
                  step={1}
                  value={expStage}
                  onChange={(e) => setExpStage(Number(e.target.value) as 0 | 1 | 2)}
                  className="reality-range"
                />
                <div className="reality-ticks mono">
                  <span>0–2 yrs</span>
                  <span>3–6 yrs</span>
                  <span>6+ yrs</span>
                </div>
              </div>

              <div className="reality-mode-toggle">
                <button
                  type="button"
                  className={`fc-tab ${workMode === 'salaried' ? 'active' : ''}`}
                  onClick={() => setWorkMode('salaried')}
                >
                  Salaried Studio / Firm
                </button>
                <button
                  type="button"
                  className={`fc-tab ${workMode === 'freelance' ? 'active' : ''}`}
                  onClick={() => setWorkMode('freelance')}
                >
                  Freelance / Contract
                </button>
              </div>
            </div>

            <div className="reality-output-grid">
              <div className="reality-stat">
                <span className="mono">
                  {workMode === 'salaried' ? 'EXPECTED SALARIED PAY' : 'INDEPENDENT PROJECT RANGE'}
                </span>
                <strong>
                  {workMode === 'salaried' ? reality.salariedPay : reality.freelancePay}
                </strong>
              </div>
              <div className="reality-stat">
                <span className="mono">TYPICAL WEEKLY LOAD</span>
                <strong>{reality.weeklyHours}</strong>
              </div>
              <div className="reality-stat wide">
                <span className="mono">
                  {workMode === 'salaried' ? 'PAYROLL STABILITY' : 'CASHFLOW & INVOICE RISK'}
                </span>
                <p>
                  {workMode === 'salaried' ? reality.salariedStability : reality.freelanceRisk}
                </p>
              </div>
              <div className="reality-stat wide">
                <span className="mono">CAREER LEVERAGE MILESTONE</span>
                <p>{reality.keyMilestone}</p>
              </div>
            </div>
          </section>

          {/* 3. INTERACTIVE 2-SECTOR COMPARATOR */}
          <section className="dd-section">
            <div className="dd-section-head">
              <span className="dd-num mono">3</span>
              <h3 className="dd-title">Compare Any Two Sectors Side-by-Side (Free Tool)</h3>
            </div>

            <div className="comp-quick-chips">
              <span className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                Quick compare with:
              </span>
              {featuredCompareNames
                .filter((name) => name !== compareLeft)
                .slice(0, 5)
                .map((name) => (
                  <button
                    type="button"
                    key={name}
                    className={`filter-chip ${compareRight === name ? 'active' : ''}`}
                    onClick={() => setCompareRight(name)}
                  >
                    vs {name}
                  </button>
                ))}
            </div>

            <div className="comp-select-grid">
              <div>
                <label htmlFor="compare-left-select" className="mono comp-select-label">
                  SECTOR A
                </label>
                <select
                  id="compare-left-select"
                  value={compareLeft}
                  onChange={(e) => setCompareLeft(e.target.value)}
                  className="comp-select"
                >
                  {ALL_SECTORS.map((s) => (
                    <option key={s.name} value={s.name}>
                      [{s.clusterId}] {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="compare-right-select" className="mono comp-select-label">
                  SECTOR B
                </label>
                <select
                  id="compare-right-select"
                  value={compareRight}
                  onChange={(e) => setCompareRight(e.target.value)}
                  className="comp-select"
                >
                  {ALL_SECTORS.map((s) => (
                    <option key={s.name} value={s.name}>
                      [{s.clusterId}] {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="cg-table-wrap">
              <table className="cg-table tabular-nums">
                <thead>
                  <tr>
                    <th>Decision Dimension</th>
                    <th>{leftComp.sectorName}</th>
                    <th>{rightComp.sectorName}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Cluster</strong>
                    </td>
                    <td>
                      Cluster {leftComp.clusterId} · {leftComp.clusterName}
                    </td>
                    <td>
                      Cluster {rightComp.clusterId} · {rightComp.clusterName}
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Entry Pay (India)</strong>
                    </td>
                    <td>{leftComp.entryPay}</td>
                    <td>{rightComp.entryPay}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Mid-Career Pay</strong>
                    </td>
                    <td>{leftComp.midPay}</td>
                    <td>{rightComp.midPay}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Coding / Quant Depth</strong>
                    </td>
                    <td>{leftComp.codingDepth}</td>
                    <td>{rightComp.codingDepth}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Desk vs. Field Reality</strong>
                    </td>
                    <td>{leftComp.deskVsField}</td>
                    <td>{rightComp.deskVsField}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>First Portfolio Proof</strong>
                    </td>
                    <td>{leftComp.firstProof}</td>
                    <td>{rightComp.firstProof}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Core Risk</strong>
                    </td>
                    <td>{leftComp.coreRisk}</td>
                    <td>{rightComp.coreRisk}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. LITE-YOUTUBE & PRACTITIONER MEDIA VAULT */}
          <section className="dd-section">
            <div className="dd-section-head">
              <span className="dd-num mono">4</span>
              <h3 className="dd-title">
                Practitioner Media Vault · [MM:SS] Timestamps &amp; TL;DRs
              </h3>
            </div>

            <div className="media-vault-grid">
              {mediaVault.map((clip, idx) => {
                const locked = !passActive && !clip.isFreeSample;
                const isExpanded = expandedClipId === clip.id;
                return (
                  <article
                    key={clip.id}
                    className={`media-facade-card ${locked ? 'is-locked' : ''}`}
                  >
                    <div className="media-facade-top">
                      <span className="mono media-kind-badge">
                        {clip.kind.toUpperCase()} · {clip.duration}
                      </span>
                      <span className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        {clip.isFreeSample ? 'FREE SAMPLE' : passActive ? 'PASS VAULT' : 'PASS LOCKED'}
                      </span>
                    </div>

                    <h4>{clip.title}</h4>
                    <div className="media-creator">{clip.creator}</div>
                    <p className="media-tldr">
                      <strong>TL;DR:</strong> {clip.tldr}
                    </p>

                    {locked ? (
                      <div className="media-lock-overlay">
                        <p>
                          Unlock Pass to reveal full [MM:SS] notes &amp; 3-bullet podcast summaries
                          for {sector.name}.
                        </p>
                        <button type="button" className="btn sm or" onClick={onOpenPassModal}>
                          Unlock Media Vault →
                        </button>
                      </div>
                    ) : (
                      <>
                        {clip.timestamps ? (
                          <div className="media-timestamps">
                            {clip.timestamps.map((ts) => (
                              <span key={ts.time} className="media-ts-chip mono">
                                [{ts.time}] {ts.topic}
                              </span>
                            ))}
                          </div>
                        ) : null}

                        {clip.bullets ? (
                          <ul className="cg-ul" style={{ marginTop: '8px' }}>
                            {clip.bullets.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        ) : null}

                        <div className="media-actions">
                          {clip.youtubeId ? (
                            <button
                              type="button"
                              className="btn sm dark"
                              onClick={() => setExpandedClipId(isExpanded ? null : clip.id)}
                            >
                              {isExpanded ? 'Hide Video Player' : '▶ Play Lite Embed'}
                            </button>
                          ) : null}
                          <a
                            href={clip.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn sm"
                          >
                            {idx === 0 ? 'Watch Practitioner Clips on YouTube →' : 'Open Curated Resource →'}
                          </a>
                        </div>

                        {isExpanded && clip.youtubeId ? (
                          <div className="media-embed-box">
                            <iframe
                              title={clip.title}
                              src={`https://www.youtube-nocookie.com/embed/${clip.youtubeId}?autoplay=1`}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        ) : null}
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* 5. 12-WEEK STARTER CHECKLIST & SHAREABLE CARD */}
          <section className="dd-section">
            <div className="dd-section-head" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="dd-num mono">5</span>
                <h3 className="dd-title">12-Week Action Checklist &amp; Portfolio Tracker</h3>
              </div>
              {passActive ? (
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--green-text)' }}>
                    {completedCount} / 12 Completed
                  </span>
                  <button type="button" className="btn sm dark" onClick={handleDownloadShareCard}>
                    ⬇ Download Shareable PNG Card
                  </button>
                </div>
              ) : null}
            </div>

            {passActive ? (
              <div className="checklist-grid">
                {checklist.map((item) => {
                  const done = Boolean(checkedWeeks[item.week]);
                  return (
                    <label
                      key={item.week}
                      className={`checklist-item ${done ? 'done' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => toggleWeekCheck(item.week)}
                      />
                      <div>
                        <div className="mono checklist-meta">
                          {item.week} · {item.phase}
                        </div>
                        <div className="checklist-task">{item.task}</div>
                      </div>
                    </label>
                  );
                })}
              </div>
            ) : (
              <div className="swiss-pass-gate-card" style={{ marginTop: 0 }}>
                <div className="mono swiss-pass-gate-kicker">
                  FREE PROOF SUMMARY · TRACKER IN PERSONALISED PASS
                </div>
                <h3>First Proof Required: {leftComp.firstProof}</h3>
                <p>
                  Free accounts see the target portfolio proof above. Unlock Personalised Pass to
                  track all 12 weekly milestones in browser storage and export a WhatsApp-ready PNG
                  career roadmap card.
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button type="button" className="btn or" onClick={onOpenPassModal}>
                    Unlock 12-Week Checklist &amp; Share Card →
                  </button>
                  <button
                    type="button"
                    className="btn dark"
                    onClick={() => {
                      setLayerMode('deep');
                      window.setTimeout(() => {
                        document
                          .getElementById('sector-deep-report-top')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 40);
                    }}
                  >
                    Read Deep Report (Parts 01–03 Free) →
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      ) : (
        /* LAYER 2: DEEP VERIFIED REPORT & SOURCES */
        <div className="sector-page-body" id="sector-deep-report-top">
          {swissGuideMeta ? (
            <SwissSectorGuideLoader
              slug={swissGuideMeta.slug}
              title={swissGuideMeta.title}
              passActive={passActive}
              onOpenPassModal={onOpenPassModal}
            />
          ) : null}

          {hasCryptoGuide ? (
            <CryptoGuideSection passActive={passActive} onOpenPassModal={onOpenPassModal} />
          ) : null}

          {customGuide ? (
            <div className="dd-section cg-root" id="custom-sector-guide">
              <div className="dd-section-head">
                <span className="dd-num mono">1</span>
                <h3 className="dd-title">{customGuide.title}</h3>
              </div>
              {customGuide.subtitle ? <p className="cg-meta">{customGuide.subtitle}</p> : null}
              {customGuide.summary ? <div className="cg-callout">{customGuide.summary}</div> : null}
              {customGuide.highlights && customGuide.highlights.length > 0 ? (
                <div className="cg-facts">
                  {customGuide.highlights.map((h, i) => (
                    <div key={i} className="cg-fact">
                      <div className="cg-fact-num mono">{h.value}</div>
                      <div className="cg-fact-label">{h.label}</div>
                    </div>
                  ))}
                </div>
              ) : null}
              {(passActive ? customGuide.sections : customGuide.sections?.slice(0, 2))?.map(
                (sec, idx) => (
                  <div key={idx} style={{ marginBottom: '14px' }}>
                    <h4 className="cg-h4">{sec.heading}</h4>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="cg-p">
                        {p}
                      </p>
                    ))}
                    {sec.bullets && sec.bullets.length > 0 ? (
                      <ul className="cg-ul">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                )
              )}
              {!passActive && customGuide.sections && customGuide.sections.length > 2 ? (
                <div className="swiss-pass-gate-card">
                  <div className="mono swiss-pass-gate-kicker">REMAINING GUIDE SECTIONS LOCKED</div>
                  <h3>Unlock Full Guide &amp; Embedded Blueprint</h3>
                  <p>
                    Free readers can inspect the overview and initial sections. Unlock your
                    Personalised Pass to read the remaining {customGuide.sections.length - 2}{' '}
                    sections.
                  </p>
                  <button type="button" className="btn or" onClick={onOpenPassModal}>
                    Unlock Full Sector Guide →
                  </button>
                </div>
              ) : null}
              {passActive && customGuide.htmlPath ? (
                <iframe
                  title={customGuide.title}
                  src={customGuide.htmlPath}
                  className="sector-guide-iframe"
                />
              ) : null}
            </div>
          ) : null}

          <div className="dd-section">
            <div className="dd-section-head">
              <span className="dd-num mono">{hasBespokeGuide ? 2 : 1}</span>
              <h3 className="dd-title">Core Sub-Fields &amp; Specializations</h3>
            </div>
            <div className="sector-tags">
              {data.subfields.map((sf) => (
                <span key={sf} className="sector-tag" style={{ cursor: 'default' }}>
                  <span className="tag-dot" />
                  {sf}
                </span>
              ))}
            </div>
          </div>

          <div className="dd-section">
            <div className="dd-section-head">
              <span className="dd-num mono">{hasBespokeGuide ? 3 : 2}</span>
              <h3 className="dd-title">Career Paths: Jobs, Startup &amp; Abroad Routes</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <div style={{ background: 'var(--bg-subtle)', padding: '12px 16px', borderRadius: '10px' }}>
                <strong>Corporate &amp; Industry Roles:</strong>{' '}
                <span style={{ color: 'var(--text-sec)' }}>{data.paths.jobs}</span>
              </div>
              <div style={{ background: 'var(--bg-subtle)', padding: '12px 16px', borderRadius: '10px' }}>
                <strong>Startup &amp; Business Route:</strong>{' '}
                <span style={{ color: 'var(--text-sec)' }}>{data.paths.startup}</span>
              </div>
              <div style={{ background: 'var(--bg-subtle)', padding: '12px 16px', borderRadius: '10px' }}>
                <strong>Where to Work (India &amp; Abroad):</strong>{' '}
                <span style={{ color: 'var(--text-sec)' }}>{data.paths.abroad}</span>
              </div>
            </div>
          </div>

          <div className="dd-section">
            <div className="dd-section-head">
              <span className="dd-num mono">{hasBespokeGuide ? 4 : 3}</span>
              <h3 className="dd-title">3 Sample Pre-Written Verified FAQs</h3>
            </div>
            <div className="faq-list">
              {sampleFaqs.map((faq, idx) => (
                <div key={faq.q} className={`faq-item ${openFaqIdx === idx ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-q"
                    onClick={() => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-plus">+</span>
                  </button>
                  <div className="faq-a">{faq.a}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="dd-section">
            <div className="dd-section-head">
              <span className="dd-num mono">{hasBespokeGuide ? 5 : 4}</span>
              <h3 className="dd-title">
                Private Track vs. Government Track (Syllabus &amp; Live Deadlines)
              </h3>
            </div>
            {passActive ? (
              <div className="track-split">
                <div className="track-box">
                  <h4>
                    <span>Private Industry Track</span>
                    <span className="wf-badge mono">PORTFOLIO</span>
                  </h4>
                  <ul>
                    <li>
                      <strong>Roles:</strong> {data.privateTrack.roles}
                    </li>
                    <li>
                      <strong>Skills:</strong> {data.privateTrack.skills}
                    </li>
                    <li>
                      <strong>Proof:</strong> {data.privateTrack.proof}
                    </li>
                  </ul>
                </div>
                <div className="track-box">
                  <h4>
                    <span>Government &amp; PSU Track</span>
                    <span className="wf-badge mono">EXAMS</span>
                  </h4>
                  <ul>
                    <li>
                      <strong>Exams:</strong> {data.govtTrack.exams}
                    </li>
                    <li>
                      <strong>Syllabus:</strong> {data.govtTrack.syllabus}
                    </li>
                    <li>
                      <strong>Deadlines:</strong> {data.govtTrack.deadlines}
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="swiss-pass-gate-card" style={{ marginTop: 0 }}>
                <div className="mono swiss-pass-gate-kicker">PASS EXECUTION COMPARISON</div>
                <h3>Private Role Summary: {data.privateTrack.roles}</h3>
                <p>
                  Unlock Personalised Pass to view the complete side-by-side skill requirements,
                  verified Government/PSU exam syllabi ({data.govtTrack.exams.split(',')[0]}), and
                  annual exam deadline windows.
                </p>
                <button type="button" className="btn or" onClick={onOpenPassModal}>
                  Unlock Private vs. Govt Syllabi →
                </button>
              </div>
            )}
          </div>

          <div className="dd-section">
            <div className="dd-section-head">
              <span className="dd-num mono">{hasBespokeGuide ? 6 : 5}</span>
              <h3 className="dd-title">
                {data.quotes.length ? 'Illustrative Advice (not from interviews)' : 'Next Steps'}
              </h3>
            </div>
            {data.quotes.map((qt, idx) => (
              <div key={idx} className="quote-card">
                <div>{qt.text}</div>
              </div>
            ))}
            <div style={{ marginTop: '14px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button type="button" className="btn sm dark" onClick={() => onSwitchView('assessment')}>
                Check My Fit For This Sector →
              </button>
              <button type="button" className="btn sm" onClick={() => onAskAiAboutSector(sector.name)}>
                Ask Doubt-Solver AI
              </button>
            </div>
          </div>

          {siblingSectors.length ? (
            <div className="dd-section">
              <div className="dd-section-head">
                <span className="dd-num mono">{hasBespokeGuide ? 7 : 6}</span>
                <h3 className="dd-title">Explore Related Sectors in Cluster {sector.clusterId}</h3>
              </div>
              <div className="sector-tags">
                {siblingSectors.map((sib) => (
                  <button
                    type="button"
                    key={sib.name}
                    className={`sector-tag ${sib.type === 'niche' ? 'niche' : ''}`}
                    onClick={() => onOpenSector(sib.name)}
                  >
                    <span className="tag-dot" />
                    <span>{sib.name} →</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
