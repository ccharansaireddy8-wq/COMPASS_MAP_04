import type { AppView, LegalPageSlug } from '../types';

interface LegalViewProps {
  activePage: LegalPageSlug;
  onSelectPage: (slug: LegalPageSlug) => void;
  onBackHome: (view: AppView) => void;
  onOpenPassModal: () => void;
}

const LEGAL_TABS: Array<{ id: LegalPageSlug; label: string }> = [
  { id: 'pricing', label: 'Pricing & Pass' },
  { id: 'privacy', label: 'Privacy Policy (DPDP 2023)' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'refund', label: 'Refund & Cancellation' },
  { id: 'contact', label: 'Contact & Grievance' },
];

export function LegalView({
  activePage,
  onSelectPage,
  onBackHome,
  onOpenPassModal,
}: LegalViewProps) {
  return (
    <div className="sector-page-wrap">
      <div className="sector-page-header">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div>
            <span className="wf-badge mono">TRANSPARENCY · INDIAN COMPLIANCE</span>
            <h1 style={{ margin: '8px 0 4px', fontSize: '26px', fontWeight: 800 }}>
              Pricing, DPDP Privacy, Terms &amp; Refund Policy
            </h1>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-sec)' }}>
              Direct compliance disclosures for Indian UPI / payment gateway verification and minor
              safety under the Digital Personal Data Protection (DPDP) Act, 2023.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="button" className="btn sm" onClick={() => onBackHome('explore')}>
              ← Back to Platform
            </button>
            <button type="button" className="btn sm or" onClick={onOpenPassModal}>
              Enter 6-Digit Pass →
            </button>
          </div>
        </div>

        <div className="filter-pills" style={{ marginTop: '16px' }}>
          {LEGAL_TABS.map((t) => (
            <button
              type="button"
              key={t.id}
              className={`filter-chip ${activePage === t.id ? 'active' : ''}`}
              onClick={() => onSelectPage(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sector-page-body">
        {activePage === 'pricing' ? (
          <section className="dd-section">
            <h2 style={{ marginTop: 0 }}>Transparent INR Pricing &amp; Pass Structure</h2>
            <p className="cg-p">
              CompassMap never uses recurring auto-debits, hidden subscriptions, or commission-based
              college upsells. Discovery stays free; execution depth and diagnostic tools unlock
              with a single fixed-duration Pass.
            </p>

            <div className="track-split" style={{ marginTop: '16px' }}>
              <div className="track-box">
                <h4>
                  <span>Free Explorer Tier</span>
                  <span className="wf-badge mono">₹0 · FOREVER</span>
                </h4>
                <ul>
                  <li>Browse all 8 Clusters &amp; 160 Sectors + Search</li>
                  <li>Visual Mind Map tree &amp; 2-Sector Side-by-Side Comparator</li>
                  <li>5-Question Quick-Start Fit Hook (Instant Top-2 Cluster preview + Watch-Out)</li>
                  <li>Parts 01–03 of curated guides + 1 Sample Practitioner Clip + 3 FAQs per sector</li>
                </ul>
              </div>

              <div className="track-box" style={{ borderColor: 'var(--accent)' }}>
                <h4>
                  <span>Personalised Pass (6 Months)</span>
                  <span className="wf-badge mono" style={{ background: 'var(--accent)', color: '#fff' }}>
                    ₹199 PILOT · REG ₹499
                  </span>
                </h4>
                <ul>
                  <li>Full 20-Question Psychometric Check + 3-Column Conflict Report</li>
                  <li>Mind Map Personalized Fit &amp; Conflict Color Overlays</li>
                  <li>Deep Parts 04–07 Unlocked (Colleges, Exam Deadlines, 5-Layer Syllabus &amp; [E#] Sources)</li>
                  <li>Interactive 12-Week Portfolio Checklists, Full Media Vault &amp; 2-Device Sync via WhatsApp Code</li>
                </ul>
              </div>
            </div>

            <div style={{ marginTop: '18px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button type="button" className="btn or" onClick={onOpenPassModal}>
                Already Purchased? Enter 6-Digit Code →
              </button>
              <button type="button" className="btn dark" onClick={() => onSelectPage('refund')}>
                Read 7-Day Refund Policy
              </button>
            </div>
          </section>
        ) : null}

        {activePage === 'privacy' ? (
          <section className="dd-section">
            <h2 style={{ marginTop: 0 }}>Privacy Policy (DPDP Act 2023 Compliant)</h2>
            <p className="cg-p">
              <strong>Last Updated:</strong> December 2026 · CompassMap is built for Indian school,
              undergraduate, and early-career learners with strict data minimization.
            </p>
            <ul className="cg-ul">
              <li>
                <strong>Minimal PII Collection:</strong> We collect only the minimum details needed
                to deliver your 6-digit Personalised Pass via WhatsApp/email (Name, Phone Number or
                Email, and optional target study goal). Free browsing requires zero login.
              </li>
              <li>
                <strong>Protection of Minors (DPDP Sec. 9):</strong> Learners under 18 years of age
                should review Pass purchases with a parent or legal guardian. CompassMap embeds{' '}
                <strong>zero third-party behavioral ad pixels, tracking cookies, or retargeting</strong>{' '}
                and never profiles children for targeted advertising.
              </li>
              <li>
                <strong>Local Browser Storage:</strong> Your 12-week starter checklists, assessment
                responses, and active device token stay inside your browser&apos;s{' '}
                <code>localStorage</code> and edge validation store (max 2 devices per Pass code).
              </li>
              <li>
                <strong>Deletion Rights:</strong> Email our Grievance Desk anytime to request
                deletion of your phone/pass record within 72 hours.
              </li>
            </ul>
          </section>
        ) : null}

        {activePage === 'terms' ? (
          <section className="dd-section">
            <h2 style={{ marginTop: 0 }}>Terms &amp; Conditions</h2>
            <ul className="cg-ul">
              <li>
                <strong>Educational Guidance Only:</strong> Career paths, exam timelines, and pay
                bands are educational reference summaries cited against Tier 1–4 public sources.
                Always verify official notifications with exam bodies (UPSC, NTA, GATE, SEBI,
                institutes) before financial or academic commitments.
              </li>
              <li>
                <strong>Pass Validity &amp; Fair Use:</strong> A Personalised Pass lasts 6 months
                from code activation and supports up to 2 personal devices simultaneously.
                Automated scraping, bulk redistribution, or commercial reselling of guide contents
                is prohibited.
              </li>
              <li>
                <strong>No Commission Bias:</strong> CompassMap accepts zero college affiliate fees
                or coaching batch commissions for sector rankings or Fit Engine outputs.
              </li>
            </ul>
          </section>
        ) : null}

        {activePage === 'refund' ? (
          <section className="dd-section">
            <h2 style={{ marginTop: 0 }}>Refund &amp; Cancellation Policy</h2>
            <ul className="cg-ul">
              <li>
                <strong>7-Day Honest Clarity Guarantee:</strong> If your Personalised Pass does not
                meet expectations within 7 calendar days of purchase, reply with your transaction
                ID / registered phone number to request a full refund—no intrusive calls asked.
              </li>
              <li>
                <strong>Processing Timeline:</strong> Approved refunds are initiated back to your
                original UPI/card method within 5–7 business days via our payment processor.
              </li>
              <li>
                <strong>Duplicate Payment Protection:</strong> Accidental duplicate UPI payments are
                automatically refunded in full once flagged via Contact &amp; Grievance.
              </li>
            </ul>
          </section>
        ) : null}

        {activePage === 'contact' ? (
          <section className="dd-section">
            <h2 style={{ marginTop: 0 }}>Contact &amp; Grievance Redressal Desk</h2>
            <p className="cg-p">
              For Pass delivery help, DPDP data deletion requests, source corrections, or billing
              queries:
            </p>
            <div className="track-box" style={{ maxWidth: '560px' }}>
              <ul>
                <li>
                  <strong>Support &amp; Grievance Email:</strong> support@compassmap.in
                </li>
                <li>
                  <strong>Operating City:</strong> Hyderabad, Telangana, India
                </li>
                <li>
                  <strong>Support Hours:</strong> Mon–Sat · 10:00 AM – 6:30 PM IST (Response within
                  24–48 hours)
                </li>
              </ul>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
