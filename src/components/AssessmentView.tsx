import { useEffect, useRef } from 'react';
import { CLUSTERS, QUESTION_BANK } from '../data/taxonomy';
import type { FitSnapshot } from '../types';

interface AssessmentViewProps {
  passActive: boolean;
  assessStep: number;
  answers: Record<number, number>;
  selectedFields: string[];
  userNote: string;
  onSelectOption: (qIdx: number, optIdx: number) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  onJumpStep: (step: number) => void;
  onToggleField: (field: string) => void;
  onChangeNote: (note: string) => void;
  onRestart: () => void;
  onOpenPassModal: () => void;
  onOpenSector: (sectorName: string) => void;
  onSaveFitSnapshot: (snapshot: FitSnapshot) => void;
}

const KNOWN_OPTIONS = [
  'AI & Data Science',
  'VLSI / Electronics',
  'Mechanical / Robotics',
  'Finance / Investing',
  'Medical / Biotech',
  'Design / Media',
  'Government / UPSC',
  'None yet',
];

function computeFitResults(answers: Record<number, number>, maxQ: number) {
  const scores: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0, H: 0 };
  const tags = new Set<string>();

  QUESTION_BANK.slice(0, maxQ).forEach((q, idx) => {
    const ansIdx = answers[idx];
    if (ansIdx === undefined) return;
    const opt = q.options[ansIdx];
    if (!opt) return;
    if (opt.weights) {
      Object.entries(opt.weights).forEach(([cid, w]) => {
        scores[cid] = (scores[cid] || 0) + w;
      });
    }
    if (opt.tag) tags.add(opt.tag);
  });

  const ranked = CLUSTERS.map((c) => ({ ...c, score: scores[c.id] || 0 })).sort(
    (a, b) => b.score - a.score
  );
  const topTwo = ranked.slice(0, 2);

  const suggested: Array<{ name: string; cluster: string; reason: string }> = [];
  topTwo.forEach((c) => {
    const coreSecs = c.subcategories.flatMap((sc) => sc.sectors).filter((s) => s.type === 'core');
    coreSecs.slice(0, 2).forEach((s) => {
      suggested.push({
        name: s.name,
        cluster: `Cluster ${c.id} · ${c.short}`,
        reason: `Strong alignment with your cognitive style and ${s.env.toLowerCase()} preference.`,
      });
    });
  });

  const yetToExplore: Array<{ name: string; cluster: string; reason: string }> = [];
  topTwo.forEach((c) => {
    const nicheSecs = c.subcategories
      .flatMap((sc) => sc.sectors)
      .filter((s) => s.type === 'niche');
    nicheSecs.slice(0, 2).forEach((s) => {
      yetToExplore.push({
        name: s.name,
        cluster: `Cluster ${c.id} · ${c.short}`,
        reason: `High-fit specialized vertical that rarely gets mentioned alongside mainstream options.`,
      });
    });
  });

  const notSuggested: Array<{ name: string; cluster: string; clusterId: string; reason: string }> = [];
  if (tags.has('metro_only') || tags.has('urban_desk')) {
    notSuggested.push({
      name: 'Mining Engineering',
      cluster: 'Cluster C · Earth & Resources',
      clusterId: 'C',
      reason:
        'Conflicts with your preference for an air-conditioned urban desk and metro-city location.',
    });
    notSuggested.push({
      name: 'Marine Engineering',
      cluster: 'Cluster B · Mobility & Transit',
      clusterId: 'B',
      reason:
        'Conflicts with your location constraint due to extended months at sea and port postings.',
    });
  }
  if (tags.has('exam_no')) {
    notSuggested.push({
      name: 'Civil Services & Public Administration',
      cluster: 'Cluster H · Government Services',
      clusterId: 'H',
      reason:
        'Conflicts with your preference to avoid multi-year national exams with <2% selection rates.',
    });
  }
  if (tags.has('desk_only')) {
    notSuggested.push({
      name: 'Petrochemicals',
      cluster: 'Cluster D · Chemicals & Polymers',
      clusterId: 'D',
      reason:
        'Conflicts with your preference to stay away from heavy industrial plants and chemical floors.',
    });
  }
  if (notSuggested.length === 0) {
    const lowest = ranked[ranked.length - 1];
    const sampleLow = lowest.subcategories[0].sectors[0];
    notSuggested.push({
      name: sampleLow.name,
      cluster: `Cluster ${lowest.id} · ${lowest.short}`,
      clusterId: lowest.id,
      reason: `Lowest weighted alignment (${lowest.score} pts) compared to your top clusters.`,
    });
  }

  return { topTwo, ranked, suggested, yetToExplore, notSuggested };
}

export function AssessmentView({
  passActive,
  assessStep,
  answers,
  selectedFields,
  userNote,
  onSelectOption,
  onNextStep,
  onPrevStep,
  onJumpStep,
  onToggleField,
  onChangeNote,
  onRestart,
  onOpenPassModal,
  onOpenSector,
  onSaveFitSnapshot,
}: AssessmentViewProps) {
  const totalQ = QUESTION_BANK.length;
  const FREE_QUICK_HOOK_COUNT = 5;
  const lastSavedKeyRef = useRef<string>('');

  // Auto-save snapshot when landing on Free 5-Q Quick Result or Full 20-Q Result
  useEffect(() => {
    const isQuickResult = assessStep === FREE_QUICK_HOOK_COUNT && !passActive;
    const isFullResult = assessStep > totalQ;
    if (!isQuickResult && !isFullResult) return;

    const maxQ = isQuickResult ? FREE_QUICK_HOOK_COUNT : totalQ;
    const sig = `${isQuickResult ? 'q5' : 'q20'}-${Object.keys(answers).length}-${Object.values(answers).join(',')}`;
    if (lastSavedKeyRef.current === sig) return;
    lastSavedKeyRef.current = sig;

    const res = computeFitResults(answers, maxQ);
    onSaveFitSnapshot({
      completedAt: Date.now(),
      mode: isQuickResult ? 'quick5' : 'full20',
      topClusterIds: res.topTwo.map((c) => c.id),
      conflictClusterIds: Array.from(new Set(res.notSuggested.map((n) => n.clusterId))),
      topSectorNames: [
        ...res.suggested.slice(0, 2).map((s) => s.name),
        ...res.yetToExplore.slice(0, 2).map((y) => y.name),
      ],
      watchOut: res.notSuggested[0]?.reason || 'Compare both private and exam tracks carefully.',
    });
  }, [assessStep, passActive, totalQ, answers, onSaveFitSnapshot]);

  // FREE 5-QUESTION QUICK-START RESULT + UPGRADE HOOK
  if (assessStep >= FREE_QUICK_HOOK_COUNT && !passActive) {
    const quickRes = computeFitResults(answers, FREE_QUICK_HOOK_COUNT);
    const primaryWatchOut = quickRes.notSuggested[0];

    return (
      <div className="assess-stage">
        <div className="assess-card wide">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '12px',
              marginBottom: '16px',
            }}
          >
            <div>
              <span
                className="wf-badge mono"
                style={{ background: 'var(--green-bg)', color: 'var(--green-text)', marginBottom: '6px' }}
              >
                60-SECOND QUICK-START COMPLETE (5 / 5 FREE)
              </span>
              <h2 className="qt" style={{ margin: 0 }}>
                Your Instant Top-2 Cluster Preview &amp; Watch-Out
              </h2>
            </div>
            <button type="button" className="btn sm" onClick={onRestart}>
              ↻ Retake 5-Q Hook
            </button>
          </div>

          <div className="quick-fit-top-strip">
            {quickRes.topTwo.map((c, idx) => (
              <div
                key={c.id}
                className="quick-fit-cluster-card"
                style={{ borderTop: `3px solid ${c.color}` }}
              >
                <div className="mono" style={{ fontSize: '11px', color: c.color, fontWeight: 700 }}>
                  #{idx + 1} MATCHED CLUSTER · CLUSTER {c.id}
                </div>
                <div style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px' }}>
                  {c.name}
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-sec)' }}>{c.desc}</p>
              </div>
            ))}
          </div>

          <div className="quick-fit-preview-grid">
            <div className="report-col suggested">
              <div className="report-col-title" style={{ color: 'var(--green-text)' }}>
                <span>✓ Instant Sector Previews</span>
                <span className="mono">FREE TASTE</span>
              </div>
              {quickRes.suggested.slice(0, 2).map((item) => (
                <div
                  key={item.name}
                  className="sug-item"
                  onClick={() => onOpenSector(item.name)}
                >
                  <b>{item.name} →</b>
                  <div className="mono" style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    {item.cluster}
                  </div>
                  <p>{item.reason}</p>
                </div>
              ))}
              {quickRes.yetToExplore.slice(0, 1).map((item) => (
                <div
                  key={item.name}
                  className="sug-item"
                  onClick={() => onOpenSector(item.name)}
                >
                  <b>★ {item.name} (Hidden-Fit) →</b>
                  <div className="mono" style={{ fontSize: '10.5px', color: 'var(--accent)', marginBottom: '4px' }}>
                    {item.cluster}
                  </div>
                  <p>{item.reason}</p>
                </div>
              ))}
            </div>

            <div className="report-col conflict">
              <div className="report-col-title" style={{ color: 'var(--red-text)' }}>
                <span>✕ Honest Conflict Watch-Out</span>
                <span className="mono">RISK CHECK</span>
              </div>
              {primaryWatchOut ? (
                <div
                  className="sug-item"
                  onClick={() => onOpenSector(primaryWatchOut.name)}
                >
                  <b>Watch Out: {primaryWatchOut.name} →</b>
                  <div className="mono" style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    {primaryWatchOut.cluster}
                  </div>
                  <p>{primaryWatchOut.reason}</p>
                </div>
              ) : null}

              <div className="quick-fit-upgrade-box">
                <div className="mono" style={{ fontSize: '10.5px', color: 'var(--accent)', fontWeight: 700 }}>
                  GO DEEPER WITH PERSONALISED PASS
                </div>
                <h3>Unlock Q6–Q20 Weighted Engine &amp; 3-Column Report</h3>
                <p>
                  Complete the remaining 15 diagnostic questions across workspace tolerance, income
                  delays, and exam odds—plus unlock Mind Map fit overlays, Parts 04–07, and 12-week
                  checklists.
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button type="button" className="btn sm" onClick={onPrevStep}>
                    ← Review Q5
                  </button>
                  <button type="button" className="btn or" onClick={onOpenPassModal}>
                    Unlock Full 20-Q Diagnostic (Pass) →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CONTEXT ANCHOR AFTER Q20
  if (assessStep === totalQ) {
    return (
      <div className="assess-stage">
        <div className="assess-card">
          <div className="q-meta">
            <span className="q-block-tag mono">FINAL STEP · CONTEXT ANCHOR</span>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              20 / 20 Answered
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-bar" style={{ width: '100%' }} />
          </div>
          <h2 className="qt">Which fields have you already heard about or considered?</h2>
          <p className="sub-txt">
            Used only to highlight blind spots in your &quot;Yet to Explore&quot; column—never to
            bias your fit scores.
          </p>
          <div className="chips">
            {KNOWN_OPTIONS.map((f) => (
              <button
                type="button"
                key={f}
                className="chip2"
                aria-pressed={selectedFields.includes(f)}
                onClick={() => onToggleField(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <textarea
            className="assess-note"
            value={userNote}
            placeholder="Optional: Any specific constraint or interest in your own words..."
            onChange={(e) => onChangeNote(e.target.value)}
          />
          <div className="nav-row">
            <button type="button" className="btn" onClick={onPrevStep}>
              ← Back
            </button>
            <button type="button" className="btn or" onClick={onNextStep}>
              Generate My 3-Column Sector Map →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // FULL 20-Q REPORT
  if (assessStep > totalQ) {
    const res = computeFitResults(answers, totalQ);

    const handleDownloadReport = () => {
      const lines = [
        'COMPASSMAP PERSONALISED 20-Q FIT REPORT',
        `Generated: ${new Date().toLocaleDateString('en-IN')}`,
        '',
        'TOP ALIGNED CLUSTERS:',
        ...res.topTwo.map((c, i) => `  ${i + 1}. Cluster ${c.id}: ${c.name} (${c.score} pts)`),
        '',
        'SUGGESTED (BEST FIT):',
        ...res.suggested.map((s) => `  - ${s.name} (${s.cluster}): ${s.reason}`),
        '',
        'YET TO EXPLORE (HIDDEN FIT):',
        ...res.yetToExplore.map((s) => `  - ${s.name} (${s.cluster}): ${s.reason}`),
        '',
        'NOT SUGGESTED (CONFLICT FLAGS):',
        ...res.notSuggested.map((s) => `  - ${s.name} (${s.cluster}): ${s.reason}`),
      ];
      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'CompassMap_Career_Fit_Roadmap.txt';
      a.click();
      URL.revokeObjectURL(url);
    };

    return (
      <div className="assess-stage">
        <div className="assess-card wide">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '12px',
              marginBottom: '18px',
            }}
          >
            <div>
              <span
                className="wf-badge mono"
                style={{ background: 'var(--green-bg)', color: 'var(--green-text)', marginBottom: '6px' }}
              >
                PERSONALISED 20-Q FIT MAP READY
              </span>
              <h2 className="qt" style={{ margin: 0 }}>
                Your Sector Map, With Explicit Reasons
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button type="button" className="btn sm dark" onClick={handleDownloadReport}>
                ⬇ Export Custom Fit Roadmap
              </button>
              <button type="button" className="btn sm" onClick={onRestart}>
                ↻ Retake Assessment
              </button>
            </div>
          </div>

          <div
            style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-light)',
              borderRadius: '12px',
              padding: '14px 16px',
              marginBottom: '18px',
              fontSize: '13.5px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <strong>Top Aligned Clusters:</strong>
            {res.topTwo.map((c) => (
              <span
                key={c.id}
                className="wf-badge mono"
                style={{ background: c.color, color: '#fff' }}
              >
                Cluster {c.id}: {c.short} ({c.score} pts)
              </span>
            ))}
          </div>

          <div className="report-grid">
            <div className="report-col suggested">
              <div className="report-col-title" style={{ color: 'var(--green-text)' }}>
                <span>✓ Suggested</span>
                <span className="mono">BEST FIT</span>
              </div>
              {res.suggested.map((item) => (
                <div
                  key={item.name}
                  className="sug-item"
                  onClick={() => onOpenSector(item.name)}
                >
                  <b>{item.name} →</b>
                  <div
                    className="mono"
                    style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginBottom: '4px' }}
                  >
                    {item.cluster}
                  </div>
                  <p>{item.reason}</p>
                </div>
              ))}
            </div>

            <div className="report-col explore">
              <div className="report-col-title" style={{ color: 'var(--accent)' }}>
                <span>★ Yet to Explore</span>
                <span className="mono">HIDDEN FIT</span>
              </div>
              {res.yetToExplore.map((item) => (
                <div
                  key={item.name}
                  className="sug-item"
                  onClick={() => onOpenSector(item.name)}
                >
                  <b>{item.name} →</b>
                  <div
                    className="mono"
                    style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginBottom: '4px' }}
                  >
                    {item.cluster}
                  </div>
                  <p>{item.reason}</p>
                </div>
              ))}
            </div>

            <div className="report-col conflict">
              <div className="report-col-title" style={{ color: 'var(--red-text)' }}>
                <span>✕ Not Suggested</span>
                <span className="mono">CONFLICTS</span>
              </div>
              {res.notSuggested.map((item) => (
                <div
                  key={item.name}
                  className="sug-item"
                  onClick={() => onOpenSector(item.name)}
                >
                  <b>{item.name}</b>
                  <div
                    className="mono"
                    style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginBottom: '4px' }}
                  >
                    {item.cluster}
                  </div>
                  <p>{item.reason}</p>
                </div>
              ))}
            </div>
          </div>

          <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '14px 0 0' }}>
            Click any sector card above to inspect its 60-second overview, comparator, Private vs.
            Government tracks, and 12-week starter checklist.
          </p>
        </div>
      </div>
    );
  }

  const q = QUESTION_BANK[assessStep];
  const selectedOpt = answers[assessStep];
  const activeDenominator = passActive ? totalQ : FREE_QUICK_HOOK_COUNT;
  const pct = Math.round(((assessStep + 1) / activeDenominator) * 100);

  return (
    <div className="assess-stage">
      <div className="assess-card">
        <div className="assess-mode-banner">
          <span className="mono">
            {passActive
              ? 'PERSONALISED 20-Q DIAGNOSTIC'
              : 'FREE 60-SECOND QUICK-START (5 QUESTIONS)'}
          </span>
          {!passActive && assessStep < FREE_QUICK_HOOK_COUNT ? (
            <button
              type="button"
              className="btn sm"
              onClick={() => {
                // Quick jump helper if all 5 answered
                if (Object.keys(answers).length >= FREE_QUICK_HOOK_COUNT) {
                  onJumpStep(FREE_QUICK_HOOK_COUNT);
                } else {
                  onOpenPassModal();
                }
              }}
            >
              {Object.keys(answers).length >= FREE_QUICK_HOOK_COUNT
                ? 'View My 5-Q Result →'
                : 'Have a Pass Code?'}
            </button>
          ) : null}
        </div>

        <div className="q-meta">
          <span className="q-block-tag mono">{q.block}</span>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Question {assessStep + 1} of {activeDenominator}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-bar" style={{ width: `${Math.min(100, pct)}%` }} />
        </div>
        <h2 className="qt">{q.q}</h2>
        <div role="radiogroup">
          {q.options.map((opt, idx) => (
            <button
              type="button"
              key={opt.text}
              className="opt"
              role="radio"
              aria-checked={selectedOpt === idx}
              onClick={() => onSelectOption(assessStep, idx)}
            >
              <span className="r" />
              <span>{opt.text}</span>
            </button>
          ))}
        </div>
        <div className="nav-row">
          <button type="button" className="btn" onClick={onPrevStep} disabled={assessStep === 0}>
            ← Back
          </button>
          <button
            type="button"
            className="btn dark"
            onClick={onNextStep}
            disabled={selectedOpt === undefined}
          >
            {!passActive && assessStep === FREE_QUICK_HOOK_COUNT - 1
              ? 'Show My Free 5-Q Match →'
              : assessStep === totalQ - 1
              ? 'Continue to Context →'
              : 'Next Question →'}
          </button>
        </div>
      </div>
    </div>
  );
}
