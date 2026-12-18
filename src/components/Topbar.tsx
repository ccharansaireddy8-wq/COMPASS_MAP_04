import type { ReactNode } from 'react';
import type { AppView } from '../types';

interface TopbarProps {
  breadcrumb: ReactNode;
  activeView: AppView;
  searchQuery: string;
  passActive: boolean;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  onOpenPassModal: () => void;
  onReplayIntro: () => void;
  onOpenGuide: () => void;
}

export function Topbar({
  breadcrumb,
  activeView,
  searchQuery,
  passActive,
  onSearchChange,
  onClearSearch,
  onOpenPassModal,
  onReplayIntro,
  onOpenGuide,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="breadcrumb" id="breadcrumb">
        {breadcrumb}
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="status-pill"
          onClick={onReplayIntro}
          title="Replay Opening Brand Animation"
        >
          <span>✦ Intro</span>
        </button>

        <div className="search-box">
          <svg
            className="search-icon"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            id="global-search"
            className="search-input"
            value={searchQuery}
            placeholder="Search 160 sectors (VLSI, Quant, Aqua)..."
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              style={{ display: 'block' }}
              onClick={onClearSearch}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <button
          type="button"
          className={`status-pill ${passActive ? 'ok' : ''}`}
          id="pass-toggle-pill"
          onClick={onOpenPassModal}
          title="Enter 6-digit WhatsApp Pass code or manage access"
        >
          <span className="status-dot" />
          <span>{passActive ? 'Pass Active' : 'Unlock Pass'}</span>
        </button>

        <div className="user-profile" title="No login needed to browse">
          <div className="avatar">A</div>
          <div style={{ lineHeight: 1.2 }}>
            <div style={{ fontWeight: 600, fontSize: '12.5px', color: 'var(--text-main)' }}>
              Aarav
            </div>
            <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>Explorer</div>
          </div>
        </div>

        <button
          type="button"
          id="top-guide-btn"
          className={`top-guide-btn ${activeView === 'guide' ? 'active' : ''}`}
          onClick={onOpenGuide}
          title="Open Interactive Tutorial & Complete Feature Guide"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
          <span>Guide &amp; Tutorial</span>
        </button>
      </div>
    </header>
  );
}
