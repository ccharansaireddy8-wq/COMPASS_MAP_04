import { useEffect, useState } from 'react';
import type { LegalPageSlug, PassSession } from '../types';

interface PassAuthModalProps {
  open: boolean;
  initialCode?: string;
  passSession: PassSession | null;
  onClose: () => void;
  onVerified: (session: PassSession) => void;
  onRevokePass: () => void;
  onOpenLegalPage: (slug: LegalPageSlug) => void;
}

function getOrCreateDeviceId(): string {
  const key = 'compassmap_device_id';
  try {
    const existing = window.localStorage.getItem(key);
    if (existing) return existing;
    const created = `cm-${Math.random().toString(36).slice(2, 10)}-${Date.now().toString(36)}`;
    window.localStorage.setItem(key, created);
    return created;
  } catch {
    return 'cm-browser-session';
  }
}

export function PassAuthModal({
  open,
  initialCode = '',
  passSession,
  onClose,
  onVerified,
  onRevokePass,
  onOpenLegalPage,
}: PassAuthModalProps) {
  const [code, setCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [workerUnavailable, setWorkerUnavailable] = useState(false);

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode.replace(/\D/g, '').slice(0, 6));
    }
  }, [initialCode]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const cleanCode = code.replace(/\D/g, '').slice(0, 6);

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setWorkerUnavailable(false);

    if (cleanCode.length !== 6) {
      setErrorMsg('Please enter all 6 digits from your WhatsApp confirmation message.');
      return;
    }

    setLoading(true);
    try {
      const deviceId = getOrCreateDeviceId();
      const res = await fetch('/api/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: cleanCode, deviceId }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        // Static Vite dev / offline bundle where Cloudflare Worker is not yet deployed
        setWorkerUnavailable(true);
        setLoading(false);
        return;
      }

      const data = (await res.json()) as {
        valid?: boolean;
        error?: string;
        expiresAt?: string;
        devicesUsed?: number;
        maxDevices?: number;
      };

      if (!res.ok || !data.valid) {
        if (res.status === 503) {
          setWorkerUnavailable(true);
        } else {
          setErrorMsg(data.error || 'Could not verify code. Check your WhatsApp message.');
        }
        setLoading(false);
        return;
      }

      onVerified({
        active: true,
        code: cleanCode,
        mode: 'verified',
        expiresAt:
          data.expiresAt ||
          new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
        devicesUsed: data.devicesUsed || 1,
        maxDevices: data.maxDevices || 2,
      });
      setLoading(false);
    } catch {
      setWorkerUnavailable(true);
      setLoading(false);
    }
  };

  const handlePreviewUnlock = () => {
    onVerified({
      active: true,
      code: cleanCode.length === 6 ? cleanCode : 'DEMO26',
      mode: 'preview',
      expiresAt: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
      devicesUsed: 1,
      maxDevices: 2,
    });
  };

  return (
    <div
      className="cm-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cm-pass-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cm-pass-modal">
        <div className="cm-pass-modal-head">
          <div>
            <span className="cm-pass-kicker mono">PERSONALISED PASS · 6-MONTH ACCESS</span>
            <h2 id="cm-pass-modal-title">
              {passSession?.active ? 'Your Personalised Pass is Active' : 'Unlock CompassMap Pass'}
            </h2>
          </div>
          <button
            type="button"
            className="btn sm"
            onClick={onClose}
            aria-label="Close Pass Modal"
          >
            ✕ Close
          </button>
        </div>

        {passSession?.active ? (
          <div className="cm-pass-active-box">
            <div className="cm-pass-active-row">
              <span>Pass Code</span>
              <strong className="mono">{passSession.code}</strong>
            </div>
            <div className="cm-pass-active-row">
              <span>Validation Mode</span>
              <strong className="mono">
                {passSession.mode === 'verified' ? 'Server Verified' : 'Founder Preview Mode'}
              </strong>
            </div>
            <div className="cm-pass-active-row">
              <span>Device Binding</span>
              <strong className="mono">
                {passSession.devicesUsed ?? 1} / {passSession.maxDevices ?? 2} Devices
              </strong>
            </div>
            <div className="cm-pass-active-row">
              <span>Valid Until</span>
              <strong className="mono">
                {new Date(passSession.expiresAt).toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })}
              </strong>
            </div>

            <div className="cm-pass-modal-actions">
              <button type="button" className="btn dark" onClick={onClose}>
                Continue Exploring →
              </button>
              <button type="button" className="btn" onClick={onRevokePass}>
                Sign Out Pass on This Device
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="cm-pass-benefits">
              <div>
                <strong>What unlocks immediately across all 160 sectors:</strong>
              </div>
              <ul>
                <li>Full 20-Question Psychometric Engine + 3-Column Conflict &amp; Lifestyle Report</li>
                <li>Deep Parts 04–07 (Verified Colleges, Exam Alerts, 5-Layer Syllabus &amp; Sources)</li>
                <li>Trackable 12-Week Portfolio Checklists, Full Practitioner Media Vault &amp; AI Roadmap</li>
              </ul>
            </div>

            <form onSubmit={handleVerifySubmit} className="cm-pass-form">
              <label htmlFor="cm-pass-code-input" className="cm-pass-label">
                Enter your 6-digit WhatsApp Pass Code
              </label>
              <div className="cm-pass-input-row">
                <input
                  id="cm-pass-code-input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={cleanCode}
                  onChange={(e) => {
                    setErrorMsg(null);
                    setWorkerUnavailable(false);
                    setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                  }}
                  placeholder="000000"
                  className="cm-pass-code-input mono"
                />
                <button
                  type="submit"
                  className="btn or"
                  disabled={loading || cleanCode.length !== 6}
                >
                  {loading ? 'Verifying…' : 'Verify 6-Digit Code →'}
                </button>
              </div>
              <p className="cm-pass-hint">
                Works via direct WhatsApp magic link (<code>?pass=CODE</code>) and binds up to 2
                personal devices via <code>/api/verify-code</code>.
              </p>

              {errorMsg ? <div className="cm-pass-error">{errorMsg}</div> : null}

              {workerUnavailable ? (
                <div className="cm-pass-fallback">
                  <strong>Static / Local Environment Detected:</strong> Live{' '}
                  <code>/api/verify-code</code> Cloudflare Worker KV isn&apos;t attached on this host
                  yet. You can test the full unlocked experience in Preview Mode below.
                </div>
              ) : null}
            </form>

            <div className="cm-pass-footer-split">
              <div className="cm-pass-price-card">
                <div>
                  <span className="mono cm-pass-price-tag">PILOT PRICING</span>
                  <div className="cm-pass-price-val">
                    ₹199 <span>/ 6 months (Launch Pilot · Regular ₹499)</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn sm dark"
                  onClick={() => {
                    onClose();
                    onOpenLegalPage('pricing');
                  }}
                >
                  View Pricing &amp; UPI Details →
                </button>
              </div>

              <div className="cm-pass-preview-bar">
                <span>Testing CompassMap before connecting Razorpay + n8n + Cloudflare KV?</span>
                <button type="button" className="btn sm" onClick={handlePreviewUnlock}>
                  Enable Founder Preview Mode →
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
