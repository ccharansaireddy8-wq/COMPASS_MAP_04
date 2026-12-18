import { useCallback, useEffect, useRef, useState } from 'react';
import { AiSolverView } from './components/AiSolverView';
import { AssessmentView } from './components/AssessmentView';
import { BrandSplash } from './components/BrandSplash';
import { ClusterDetailView } from './components/ClusterDetailView';
import { ComplianceFooter } from './components/ComplianceFooter';
import { CursorOverlay } from './components/CursorOverlay';
import { ExploreView } from './components/ExploreView';
import { LegalView } from './components/LegalView';
import { MindMapView } from './components/MindMapView';
import { PassAuthModal } from './components/PassAuthModal';
import { SectorDetailView } from './components/SectorDetailView';
import { Sidebar } from './components/Sidebar';
import { SpotlightTour } from './components/SpotlightTour';
import { Topbar } from './components/Topbar';
import { TutorialGuideView, type GuideTabMode } from './components/TutorialGuideView';
import { TutorialPromptModal } from './components/TutorialPromptModal';
import { ALL_SECTORS, CLUSTERS } from './data/taxonomy';
import type {
  AppView,
  FitSnapshot,
  LegalPageSlug,
  PassSession,
  SectorFilterType,
} from './types';

const TUTORIAL_PROMPT_STORAGE_KEY = 'compassmap_tutorial_prompted';
const PASS_SESSION_STORAGE_KEY = 'compassmap_pass_session';
const FIT_SNAPSHOT_STORAGE_KEY = 'compassmap_fit_snapshot';

function loadSavedPassSession(): PassSession | null {
  try {
    const raw = window.localStorage.getItem(PASS_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PassSession;
    if (!parsed.active) return null;
    if (Date.now() > new Date(parsed.expiresAt).getTime()) {
      window.localStorage.removeItem(PASS_SESSION_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function loadSavedFitSnapshot(): FitSnapshot | null {
  try {
    const raw = window.localStorage.getItem(FIT_SNAPSHOT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as FitSnapshot;
  } catch {
    return null;
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('explore');
  const [previousView, setPreviousView] = useState<AppView>('explore');
  const [activeSectorName, setActiveSectorName] = useState('VLSI & Semiconductor Design');

  const [passSession, setPassSession] = useState<PassSession | null>(() => loadSavedPassSession());
  const [passModalOpen, setPassModalOpen] = useState(false);
  const [magicPassCode, setMagicPassCode] = useState('');

  const [legalPage, setLegalPage] = useState<LegalPageSlug>('pricing');
  const [fitSnapshot, setFitSnapshot] = useState<FitSnapshot | null>(() => loadSavedFitSnapshot());

  const [filterType, setFilterType] = useState<SectorFilterType>('all');
  const [selectedClusterId, setSelectedClusterId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [exploredSectors, setExploredSectors] = useState<Set<string>>(
    () => new Set(['VLSI & Semiconductor Design'])
  );
  const [mindmapSelectedCluster, setMindmapSelectedCluster] = useState('A');

  const [assessStep, setAssessStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [userNote, setUserNote] = useState('');

  const [presetPromptRequest, setPresetPromptRequest] = useState<string | null>(null);
  const [splashTrigger, setSplashTrigger] = useState(1);

  const [showTutorialPrompt, setShowTutorialPrompt] = useState(false);
  const [spotlightActive, setSpotlightActive] = useState(false);
  const [guideInitialTab, setGuideInitialTab] = useState<GuideTabMode>('tutorial');
  const [guideTabTrigger, setGuideTabTrigger] = useState(0);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const passActive = Boolean(passSession?.active);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3200);
  }, []);

  // Support WhatsApp direct magic links (?pass=123456) and KYC legal page URLs (?page=privacy|terms|refund|pricing|contact)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const codeParam = params.get('pass');
      if (codeParam && /^\d{6}$/.test(codeParam.trim())) {
        setMagicPassCode(codeParam.trim());
        setPassModalOpen(true);
      }

      const pageParam = params.get('page');
      if (
        pageParam === 'pricing' ||
        pageParam === 'privacy' ||
        pageParam === 'terms' ||
        pageParam === 'refund' ||
        pageParam === 'contact'
      ) {
        setLegalPage(pageParam);
        setView('legal');
      }
    } catch {
      // ignore URL parsing errors
    }
  }, []);

  const switchView = useCallback((nextView: AppView, clusterId?: string) => {
    setView(nextView);
    if (clusterId) setSelectedClusterId(clusterId);
    if (nextView === 'guide') {
      setGuideInitialTab('tutorial');
      setGuideTabTrigger((n) => n + 1);
    }
  }, []);

  const handleVerifiedPass = (session: PassSession) => {
    setPassSession(session);
    try {
      window.localStorage.setItem(PASS_SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // ignore storage errors
    }
    setPassModalOpen(false);
    showToast(
      session.mode === 'verified'
        ? `Personalised Pass (${session.code}) activated on this device!`
        : 'Founder Preview Pass activated across all tools!'
    );
  };

  const handleRevokePass = () => {
    setPassSession(null);
    try {
      window.localStorage.removeItem(PASS_SESSION_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setPassModalOpen(false);
    showToast('Signed out of Personalised Pass on this device.');
  };

  const handleSaveFitSnapshot = useCallback((snapshot: FitSnapshot) => {
    setFitSnapshot(snapshot);
    try {
      window.localStorage.setItem(FIT_SNAPSHOT_STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // ignore storage errors
    }
  }, []);

  const openLegalPage = (slug: LegalPageSlug) => {
    setLegalPage(slug);
    setView('legal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openClusterDetail = (clusterId: string) => {
    setSelectedClusterId(clusterId);
    setView('cluster_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSectorDrawer = (sectorName: string) => {
    const sector = ALL_SECTORS.find((s) => s.name === sectorName);
    if (!sector) return;

    if (view !== 'sector_detail') {
      setPreviousView(view);
    }
    setActiveSectorName(sector.name);
    setSelectedClusterId(sector.clusterId);
    setExploredSectors((prev) => {
      if (prev.has(sector.name)) return prev;
      const next = new Set(prev);
      next.add(sector.name);
      return next;
    });
    setView('sector_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBackFromSector = () => {
    const target = previousView || 'explore';
    if (target === 'cluster_detail') {
      openClusterDetail(selectedClusterId === 'all' ? 'A' : selectedClusterId);
    } else {
      switchView(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openGuideView = (tab: GuideTabMode = 'features') => {
    setGuideInitialTab(tab);
    setGuideTabTrigger((n) => n + 1);
    setView('guide');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSplashFinish = useCallback(() => {
    try {
      const answered = window.localStorage.getItem(TUTORIAL_PROMPT_STORAGE_KEY);
      if (!answered) {
        setShowTutorialPrompt(true);
      }
    } catch {
      setShowTutorialPrompt(true);
    }
  }, []);

  const handleAcceptTutorial = () => {
    try {
      window.localStorage.setItem(TUTORIAL_PROMPT_STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage failures
    }
    setShowTutorialPrompt(false);
    openGuideView('tutorial');
  };

  const handleDeclineTutorial = () => {
    try {
      window.localStorage.setItem(TUTORIAL_PROMPT_STORAGE_KEY, 'declined');
    } catch {
      // Ignore storage failures
    }
    setShowTutorialPrompt(false);
    showToast('Open Guide & Tutorial anytime from the top-right corner.');
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val.trim().toLowerCase());
    if (view !== 'explore') setView('explore');
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedClusterId('all');
    setFilterType('all');
  };

  const activeCluster =
    CLUSTERS.find((cl) => cl.id === selectedClusterId) || CLUSTERS[0];
  const activeSector =
    ALL_SECTORS.find((s) => s.name === activeSectorName) || ALL_SECTORS[0];

  let breadcrumb = (
    <>
      <span>Platform</span>
      <span>/</span>
      <strong>Explore All 8 Clusters</strong>
    </>
  );

  if (view === 'mindmap') {
    breadcrumb = (
      <>
        <span>Platform</span>
        <span>/</span>
        <strong>Visual Mind Map Blueprint</strong>
      </>
    );
  } else if (view === 'assessment') {
    breadcrumb = (
      <>
        <span>Platform</span>
        <span>/</span>
        <strong>{passActive ? '20-Question Adaptive Fit Engine' : '5-Question Quick Fit Hook'}</strong>
      </>
    );
  } else if (view === 'ai') {
    breadcrumb = (
      <>
        <span>Platform</span>
        <span>/</span>
        <strong>Grounded Doubt-Solver AI</strong>
      </>
    );
  } else if (view === 'guide') {
    breadcrumb = (
      <>
        <span>Platform</span>
        <span>/</span>
        <strong>Tutorial &amp; Feature Guide</strong>
      </>
    );
  } else if (view === 'legal') {
    breadcrumb = (
      <>
        <span>Compliance</span>
        <span>/</span>
        <strong style={{ textTransform: 'capitalize' }}>{legalPage} Policy</strong>
      </>
    );
  } else if (view === 'cluster_detail') {
    breadcrumb = (
      <>
        <span
          style={{ cursor: 'pointer' }}
          onClick={() => {
            setSelectedClusterId('all');
            switchView('explore');
          }}
        >
          All 8 Clusters
        </span>
        <span>/</span>
        <strong>
          Cluster {activeCluster.id}: {activeCluster.name}
        </strong>
      </>
    );
  } else if (view === 'sector_detail') {
    breadcrumb = (
      <>
        <span
          style={{ cursor: 'pointer' }}
          onClick={() => {
            setSelectedClusterId('all');
            switchView('explore');
          }}
        >
          All 8 Clusters
        </span>
        <span>/</span>
        <span
          style={{ cursor: 'pointer' }}
          onClick={() => openClusterDetail(activeSector.clusterId)}
        >
          Cluster {activeSector.clusterId}
        </span>
        <span>/</span>
        <strong>{activeSector.name}</strong>
      </>
    );
  }

  return (
    <>
      <BrandSplash playTrigger={splashTrigger} onFinish={handleSplashFinish} />

      <div className="app-shell">
        <Sidebar
          activeView={view}
          selectedClusterId={selectedClusterId}
          passActive={passActive}
          exploredCount={exploredSectors.size}
          onSwitchView={switchView}
          onOpenCluster={openClusterDetail}
        />

        <div className="main-wrap">
          <Topbar
            breadcrumb={breadcrumb}
            activeView={view}
            searchQuery={searchQuery}
            passActive={passActive}
            onSearchChange={handleSearchChange}
            onClearSearch={clearSearch}
            onOpenPassModal={() => setPassModalOpen(true)}
            onReplayIntro={() => setSplashTrigger((n) => n + 1)}
            onOpenGuide={() => openGuideView('features')}
          />

          <nav className="mobile-quick-nav" id="mobile-quick-nav" aria-label="Quick navigation">
            <button
              type="button"
              className={`filter-chip ${view === 'explore' ? 'active' : ''}`}
              onClick={() => switchView('explore')}
            >
              Explore Map
            </button>
            <button
              type="button"
              className={`filter-chip ${view === 'mindmap' ? 'active' : ''}`}
              onClick={() => switchView('mindmap')}
            >
              Mind Map
            </button>
            <button
              type="button"
              className={`filter-chip ${view === 'assessment' ? 'active' : ''}`}
              onClick={() => switchView('assessment')}
            >
              {passActive ? '20-Q Fit' : '5-Q Quick Fit'}
            </button>
            <button
              type="button"
              className={`filter-chip ${view === 'ai' ? 'active' : ''}`}
              onClick={() => switchView('ai')}
            >
              Doubt-Solver AI
            </button>
            <button
              type="button"
              className={`filter-chip ${view === 'guide' ? 'active' : ''}`}
              onClick={() => openGuideView('tutorial')}
            >
              Tutorial &amp; Guide
            </button>
          </nav>

          <main className="content-area" id="main-content">
            {view === 'explore' ? (
              <ExploreView
                selectedClusterId={selectedClusterId}
                filterType={filterType}
                searchQuery={searchQuery}
                onSetClusterFilter={setSelectedClusterId}
                onSetTypeFilter={setFilterType}
                onClearAllFilters={clearAllFilters}
                onSwitchView={switchView}
                onOpenCluster={openClusterDetail}
                onOpenSector={openSectorDrawer}
                onOpenPassModal={() => setPassModalOpen(true)}
              />
            ) : null}

            {view === 'cluster_detail' ? (
              <ClusterDetailView
                clusterId={selectedClusterId === 'all' ? 'A' : selectedClusterId}
                filterType={filterType}
                passActive={passActive}
                onSetTypeFilter={setFilterType}
                onBackToAll={() => {
                  setSelectedClusterId('all');
                  switchView('explore');
                }}
                onOpenInMindmap={(cid) => {
                  setMindmapSelectedCluster(cid);
                  switchView('mindmap');
                }}
                onOpenSector={openSectorDrawer}
                onSwitchView={switchView}
                onOpenPassModal={() => setPassModalOpen(true)}
              />
            ) : null}

            {view === 'sector_detail' ? (
              <SectorDetailView
                sectorName={activeSectorName}
                passActive={passActive}
                onBack={goBackFromSector}
                onOpenCluster={openClusterDetail}
                onOpenSector={openSectorDrawer}
                onSwitchView={switchView}
                onAskAiAboutSector={(name) => {
                  setPresetPromptRequest(`Tell me more about ${name}`);
                  switchView('ai');
                }}
                onOpenPassModal={() => setPassModalOpen(true)}
              />
            ) : null}

            {view === 'mindmap' ? (
              <MindMapView
                selectedClusterId={mindmapSelectedCluster}
                passActive={passActive}
                fitSnapshot={fitSnapshot}
                onSelectCluster={setMindmapSelectedCluster}
                onOpenCluster={openClusterDetail}
                onOpenSector={openSectorDrawer}
                onSwitchView={switchView}
                onOpenPassModal={() => setPassModalOpen(true)}
              />
            ) : null}

            {view === 'assessment' ? (
              <AssessmentView
                passActive={passActive}
                assessStep={assessStep}
                answers={answers}
                selectedFields={selectedFields}
                userNote={userNote}
                onSelectOption={(qIdx, optIdx) =>
                  setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                }
                onNextStep={() => setAssessStep((s) => s + 1)}
                onPrevStep={() => setAssessStep((s) => Math.max(0, s - 1))}
                onJumpStep={(step) => setAssessStep(step)}
                onToggleField={(field) =>
                  setSelectedFields((prev) =>
                    prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]
                  )
                }
                onChangeNote={setUserNote}
                onRestart={() => {
                  setAssessStep(0);
                  setAnswers({});
                  setSelectedFields([]);
                  setUserNote('');
                }}
                onOpenPassModal={() => setPassModalOpen(true)}
                onOpenSector={openSectorDrawer}
                onSaveFitSnapshot={handleSaveFitSnapshot}
              />
            ) : null}

            {view === 'ai' ? (
              <AiSolverView
                passActive={passActive}
                onOpenPassModal={() => setPassModalOpen(true)}
                onSwitchView={switchView}
                onOpenSector={openSectorDrawer}
                onShowToast={showToast}
                presetPromptRequest={presetPromptRequest}
                onConsumePresetRequest={() => setPresetPromptRequest(null)}
              />
            ) : null}

            {view === 'guide' ? (
              <TutorialGuideView
                key={guideTabTrigger}
                initialTab={guideInitialTab}
                passActive={passActive}
                onSwitchView={switchView}
                onOpenSector={openSectorDrawer}
                onOpenCluster={openClusterDetail}
                onLaunchSpotlightTour={() => setSpotlightActive(true)}
                onReplayIntro={() => setSplashTrigger((n) => n + 1)}
                onOpenPassModal={() => setPassModalOpen(true)}
              />
            ) : null}

            {view === 'legal' ? (
              <LegalView
                activePage={legalPage}
                onSelectPage={setLegalPage}
                onBackHome={(v) => switchView(v)}
                onOpenPassModal={() => setPassModalOpen(true)}
              />
            ) : null}

            <ComplianceFooter
              onOpenLegalPage={openLegalPage}
              onOpenPassModal={() => setPassModalOpen(true)}
            />
          </main>
        </div>
      </div>

      <PassAuthModal
        open={passModalOpen}
        initialCode={magicPassCode}
        passSession={passSession}
        onClose={() => setPassModalOpen(false)}
        onVerified={handleVerifiedPass}
        onRevokePass={handleRevokePass}
        onOpenLegalPage={openLegalPage}
      />

      <TutorialPromptModal
        open={showTutorialPrompt}
        onAcceptTutorial={handleAcceptTutorial}
        onDeclineTutorial={handleDeclineTutorial}
      />

      <SpotlightTour
        active={spotlightActive}
        onClose={() => setSpotlightActive(false)}
        onEnsureView={(v) => switchView(v)}
        onOpenGuideSection={() => openGuideView('features')}
      />

      {toastMsg ? (
        <div className="toast" id="toast" style={{ display: 'block' }}>
          {toastMsg}
        </div>
      ) : null}

      <CursorOverlay />
    </>
  );
}
