import type { LegalPageSlug } from '../types';

interface ComplianceFooterProps {
  onOpenLegalPage: (slug: LegalPageSlug) => void;
  onOpenPassModal: () => void;
}

export function ComplianceFooter({
  onOpenLegalPage,
  onOpenPassModal,
}: ComplianceFooterProps) {
  return (
    <footer className="cm-compliance-footer" aria-label="Pricing and legal policies">
      <div className="cm-compliance-row">
        <div className="cm-compliance-brand">
          <strong>CompassMap</strong>
          <span>·</span>
          <span>8 Clusters · 160 Sectors · Career Decision Clarity</span>
        </div>
        <nav className="cm-compliance-links" aria-label="Footer compliance links">
          <button type="button" onClick={() => onOpenLegalPage('pricing')}>
            Pricing (₹199 Pilot)
          </button>
          <button type="button" onClick={() => onOpenLegalPage('privacy')}>
            Privacy Policy (DPDP 2023)
          </button>
          <button type="button" onClick={() => onOpenLegalPage('terms')}>
            Terms &amp; Conditions
          </button>
          <button type="button" onClick={() => onOpenLegalPage('refund')}>
            Refund &amp; Cancellation
          </button>
          <button type="button" onClick={() => onOpenLegalPage('contact')}>
            Contact &amp; Grievance
          </button>
          <button type="button" className="cm-footer-pass-btn" onClick={onOpenPassModal}>
            Enter 6-Digit Pass →
          </button>
        </nav>
      </div>
    </footer>
  );
}
