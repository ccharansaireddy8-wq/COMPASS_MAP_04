import { useEffect } from 'react';

interface TutorialPromptModalProps {
  open: boolean;
  onAcceptTutorial: () => void;
  onDeclineTutorial: () => void;
}

export function TutorialPromptModal({
  open,
  onAcceptTutorial,
  onDeclineTutorial,
}: TutorialPromptModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDeclineTutorial();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onDeclineTutorial]);

  if (!open) return null;

  return (
    <div
      className="cm-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-prompt-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onDeclineTutorial();
      }}
    >
      <div className="cm-tutorial-prompt-card">
        <div className="cm-prompt-eyebrow mono">QUICK ORIENTATION</div>

        <h2 id="tutorial-prompt-title" className="cm-prompt-title">
          Would you like a tutorial of{' '}
          <span className="serif-italic" style={{ color: 'var(--accent)' }}>
            CompassMap
          </span>
          ?
        </h2>

        <p className="cm-prompt-body">
          Take a 90-second interactive walkthrough of the 8 clusters, Core vs. Niche tags,
          20-question Fit Engine, and research guides—or skip straight in and browse freely.
        </p>

        <div className="cm-prompt-preview-grid">
          <div className="cm-prompt-mini-item">
            <span className="cm-prompt-num mono">01</span>
            <strong>Interactive Walkthrough</strong>
            <span>Try live mini-previews of Mind Map, 20-Q Fit &amp; Track splits</span>
          </div>
          <div className="cm-prompt-mini-item">
            <span className="cm-prompt-num mono">02</span>
            <strong>Live UI Spotlight Tour</strong>
            <span>Step-by-step highlights right on the real workspace</span>
          </div>
          <div className="cm-prompt-mini-item">
            <span className="cm-prompt-num mono">03</span>
            <strong>Feature &amp; Meaning Guide</strong>
            <span>Clear definitions for every badge, dot &amp; score</span>
          </div>
        </div>

        <div className="cm-prompt-actions">
          <button type="button" className="btn or" onClick={onAcceptTutorial}>
            Yes, Show Tutorial →
          </button>
          <button type="button" className="btn" onClick={onDeclineTutorial}>
            No, Explore Directly
          </button>
        </div>

        <div className="cm-prompt-foot">
          You can open the Tutorial &amp; Feature Guide anytime from{' '}
          <strong>Guide &amp; Tutorial</strong> in the top-right corner.
        </div>
      </div>
    </div>
  );
}
