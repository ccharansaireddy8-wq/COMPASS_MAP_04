import { useEffect, useState } from 'react';
import type { AppView } from '../types';

export interface TourStep {
  id: string;
  targetSelector: string;
  fallbackSelector?: string;
  requiredView?: AppView;
  stepTag: string;
  title: string;
  description: string;
  meaningNote: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'search',
    targetSelector: '#global-search',
    requiredView: 'explore',
    stepTag: 'Step 1 of 6 · Top Bar Search',
    title: 'Instant Search Across 160 Sectors',
    description:
      'Type any career field, cluster, or keyword (like VLSI, Quant, Cyber Security, or Aqua) to filter all 8 clusters immediately.',
    meaningNote:
      'Saves time when you already have a broad area in mind and want to jump straight to deep-dive research.',
  },
  {
    id: 'pass',
    targetSelector: '#pass-toggle-pill',
    requiredView: 'explore',
    stepTag: 'Step 2 of 6 · Explorer vs. Pass',
    title: 'Free Explorer & Personalised Pass Toggle',
    description:
      'Browsing all 8 clusters, 160 sector pages, and research guides is 100% free. This toggle lets you preview unlocking the full 20-Q report and Doubt-Solver AI.',
    meaningNote:
      'Green "Pass Active" means all adaptive report columns and AI chat prompts are unlocked in Demo Mode.',
  },
  {
    id: 'guide-btn',
    targetSelector: '#top-guide-btn',
    requiredView: 'explore',
    stepTag: 'Step 3 of 6 · Top-Right Guide',
    title: 'Always-Available Tutorial & Feature Guide',
    description:
      'Click Guide & Tutorial in the top-right corner anytime to replay this tour or look up what any button, dot, or score means.',
    meaningNote:
      'Acts as your permanent reference manual whenever any indicator or term feels unfamiliar.',
  },
  {
    id: 'orbit',
    targetSelector: '.hero-wheel-panel',
    requiredView: 'explore',
    stepTag: 'Step 4 of 6 · 3D Cluster Orbit',
    title: 'Interactive 3D Cluster Carousel',
    description:
      'Hover over any rotating cluster card to inspect its focus, or click to open that cluster’s complete directory and sub-categories.',
    meaningNote:
      'Gives a 360-degree view of all 8 career families so you never miss fields outside traditional engineering or medicine.',
  },
  {
    id: 'directory',
    targetSelector: '#directory-anchor',
    requiredView: 'explore',
    stepTag: 'Step 5 of 6 · Core vs. Niche Tags',
    title: 'Core Sectors vs. Niche & Hidden-Fit Sectors',
    description:
      'Solid orange dots mark mainstream Core careers. Dashed teal pills mark Niche & Hidden-Fit paths such as VLSI Design, Actuarial Science, and Aquaculture.',
    meaningNote:
      'Helps you balance well-known degrees against specialized, high-fit domains with lower crowd competition.',
  },
  {
    id: 'sidebar-nav',
    targetSelector: '#main-nav',
    fallbackSelector: '#mobile-quick-nav',
    requiredView: 'explore',
    stepTag: 'Step 6 of 6 · Platform Workflows',
    title: 'Mind Map, 20-Q Fit Check & Doubt-Solver AI',
    description:
      'Switch between Explore Map, the Visual Mind Map tree, the 20-Question Adaptive Fit Check (with lifestyle conflict alerts), and Doubt-Solver AI.',
    meaningNote:
      'Recommended sequence: Explore freely → Run 20-Q Fit Check → Read Deep-Dive Guides → Verify doubts in AI.',
  },
];

interface SpotlightTourProps {
  active: boolean;
  onClose: () => void;
  onEnsureView: (view: AppView) => void;
  onOpenGuideSection: () => void;
}

export function SpotlightTour({
  active,
  onClose,
  onEnsureView,
  onOpenGuideSection,
}: SpotlightTourProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState<{ top: number; left: number; width: number; height: number } | null>(
    null
  );

  const step = TOUR_STEPS[stepIndex] || TOUR_STEPS[0];

  useEffect(() => {
    if (!active) {
      setStepIndex(0);
      setRect(null);
      return;
    }
    if (step.requiredView) {
      onEnsureView(step.requiredView);
    }
  }, [active, stepIndex, step.requiredView, onEnsureView]);

  useEffect(() => {
    if (!active) return;

    const findTarget = (): HTMLElement | null => {
      const primary = document.querySelector(step.targetSelector) as HTMLElement | null;
      if (primary) {
        const pr = primary.getBoundingClientRect();
        if (pr.width > 0 && pr.height > 0) return primary;
      }
      if (step.fallbackSelector) {
        const fb = document.querySelector(step.fallbackSelector) as HTMLElement | null;
        if (fb) {
          const fr = fb.getBoundingClientRect();
          if (fr.width > 0 && fr.height > 0) return fb;
        }
      }
      return null;
    };

    const measure = () => {
      const el = findTarget();
      if (!el) {
        setRect(null);
        return;
      }
      const r = el.getBoundingClientRect();
      setRect({
        top: Math.max(6, r.top - 6),
        left: Math.max(6, r.left - 6),
        width: r.width + 12,
        height: r.height + 12,
      });
    };

    const scrollTimer = window.setTimeout(() => {
      const el = findTarget();
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      window.setTimeout(measure, 260);
    }, 90);

    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, { passive: true });
    return () => {
      window.clearTimeout(scrollTimer);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
    };
  }, [active, step.targetSelector, step.fallbackSelector]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setStepIndex((i) => Math.min(TOUR_STEPS.length - 1, i + 1));
      }
      if (e.key === 'ArrowLeft') {
        setStepIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, onClose]);

  if (!active) return null;

  const isLast = stepIndex === TOUR_STEPS.length - 1;

  return (
    <div className="cm-spotlight-layer" role="dialog" aria-modal="true" aria-label="Interactive Website Tour">
      <div
        className={`cm-spotlight-scrim ${rect ? 'has-ring' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {rect ? (
        <div
          className="cm-spotlight-ring"
          style={{
            top: `${rect.top}px`,
            left: `${rect.left}px`,
            width: `${rect.width}px`,
            height: `${rect.height}px`,
          }}
          aria-hidden="true"
        />
      ) : null}

      <div className="cm-spotlight-popover">
        <div className="cm-spotlight-head">
          <span className="cm-spotlight-tag mono">{step.stepTag}</span>
          <button
            type="button"
            className="cm-spotlight-close"
            onClick={onClose}
            aria-label="Exit guided tour"
          >
            Skip Tour ✕
          </button>
        </div>

        <h3 className="cm-spotlight-title">{step.title}</h3>
        <p className="cm-spotlight-desc">{step.description}</p>

        <div className="cm-spotlight-meaning">
          <strong className="mono">WHAT THIS MEANS</strong>
          <p style={{ margin: 0 }}>{step.meaningNote}</p>
        </div>

        <div className="cm-spotlight-footer">
          <div className="cm-spotlight-dots">
            {TOUR_STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`cm-tour-pip ${idx === stepIndex ? 'active' : ''}`}
                onClick={() => setStepIndex(idx)}
                aria-label={`Jump to step ${idx + 1}`}
              />
            ))}
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {stepIndex > 0 && (
              <button
                type="button"
                className="btn sm"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              >
                ← Back
              </button>
            )}
            {!isLast ? (
              <button
                type="button"
                className="btn sm or"
                onClick={() => setStepIndex((i) => Math.min(TOUR_STEPS.length - 1, i + 1))}
              >
                Next →
              </button>
            ) : (
              <button
                type="button"
                className="btn sm or"
                onClick={() => {
                  onClose();
                  onOpenGuideSection();
                }}
              >
                Open Feature Guide →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
