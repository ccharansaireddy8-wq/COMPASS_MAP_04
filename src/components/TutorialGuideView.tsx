import { useEffect, useMemo, useState } from 'react';
import { ALL_SECTORS, CLUSTERS } from '../data/taxonomy';
import type { AppView } from '../types';

export type GuideTabMode = 'tutorial' | 'features';

interface TutorialGuideViewProps {
  initialTab?: GuideTabMode;
  passActive: boolean;
  onSwitchView: (view: AppView, clusterId?: string) => void;
  onOpenSector: (sectorName: string) => void;
  onOpenCluster: (clusterId: string) => void;
  onLaunchSpotlightTour: () => void;
  onReplayIntro: () => void;
  onOpenPassModal: () => void;
}

const CHAPTER_CARDS = [
  {
    id: 'start' as const,
    num: '01',
    accent: '#16A34A',
    bg: '#ECFDF5',
    title: 'Browse 8 Clusters & Search',
    subtitle: 'See the full career map first—zero login required.',
    actionLabel: 'Open Explore Map →',
    actionView: 'explore' as AppView,
  },
  {
    id: 'core-niche' as const,
    num: '02',
    accent: '#D97706',
    bg: '#FFFBEB',
    title: 'Core ● vs. Niche ◌ Tags',
    subtitle: 'Compare mainstream paths alongside hidden-fit fields.',
    actionLabel: 'Inspect VLSI Example →',
    sectorTarget: 'VLSI & Semiconductor Design',
  },
  {
    id: 'mindmap' as const,
    num: '03',
    accent: '#F26B1D',
    bg: '#FFF7F2',
    title: 'Visual Mind Map Tree',
    subtitle: 'Trace Cluster → Sub-Category → Sector branches visually.',
    actionLabel: 'Open Mind Map →',
    actionView: 'mindmap' as AppView,
  },
  {
    id: 'fit-engine' as const,
    num: '04',
    accent: '#0D9488',
    bg: '#F0FDFA',
    title: '20-Q Fit & Conflict Alerts',
    subtitle: 'Spot math, workspace, or exam mismatches before committing.',
    actionLabel: 'Start 20-Q Fit Check →',
    actionView: 'assessment' as AppView,
  },
  {
    id: 'deep-dive' as const,
    num: '05',
    accent: '#5B3FA0',
    bg: '#F5F3FF',
    title: 'Tracks, Cited Guides & AI',
    subtitle: 'Private vs. Govt routes, Tier 1–4 links & Doubt-Solver AI.',
    actionLabel: 'Try Doubt-Solver AI →',
    actionView: 'ai' as AppView,
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: 1,
    color: '#16A34A',
    bg: '#DCFCE7',
    ink: '#14532D',
    rot: '-1.2deg',
    title: 'Explore or Search Freely',
    desc: 'Filter all 8 clusters and 160 sectors upfront—no signup needed.',
    previewHeading: 'STEP 01 · OPEN DIRECTORY & INSTANT FILTERING',
    previewBullets: [
      'Switch cleanly between All, Core (●), or Niche & Hidden-Fit (◌) sectors.',
      'Use the top-bar Search input to jump to keywords like VLSI, Quant, or Aqua.',
      'Click any cluster letter (A–H) in the 3D Orbit or sidebar to narrow focus.',
    ],
    ctaLabel: 'Try Explore Map →',
    view: 'explore' as AppView,
  },
  {
    num: 2,
    color: '#D97706',
    bg: '#FEF3C7',
    ink: '#78350F',
    rot: '1deg',
    title: 'Trace Branches on Mind Map',
    desc: 'Inspect how broad industries branch into real sub-fields.',
    previewHeading: 'STEP 02 · INTERACTIVE TREE & NODE INSPECTOR',
    previewBullets: [
      'Click any Cluster card (A–H) on the canvas to expand its Sub-Categories.',
      'Check Core vs. Niche ratios in the right-hand Node Inspector panel.',
      'Open any Sector pill directly from the tree into its full career breakdown.',
    ],
    ctaLabel: 'Try Visual Mind Map →',
    view: 'mindmap' as AppView,
  },
  {
    num: 3,
    color: '#F26B1D',
    bg: '#FFEDD5',
    ink: '#7C2D12',
    rot: '-0.9deg',
    title: 'Run the 20-Q Fit Check',
    desc: 'Catch city, desk, math, or <2% exam conflicts early.',
    previewHeading: 'STEP 03 · THREE-COLUMN FIT REPORT',
    previewBullets: [
      '✓ Suggested shows sectors aligned with your quantitative & coding comfort.',
      '★ Yet to Explore surfaces hidden-fit specializations you had not listed.',
      '✕ Not Suggested warns when a role clashes with metro or lifestyle limits.',
    ],
    ctaLabel: 'Start 20-Q Fit Check →',
    view: 'assessment' as AppView,
  },
  {
    num: 4,
    color: '#7C3AED',
    bg: '#EDE9FE',
    ink: '#4C1D95',
    rot: '1.1deg',
    title: 'Compare Tracks & Sources',
    desc: 'Verify Private skills vs. Govt exams and [E1]–[E20] citations.',
    previewHeading: 'STEP 04 · SECTOR GUIDES & GROUNDED AI',
    previewBullets: [
      'Compare Private industry portfolios directly against GATE, UPSC, or NISM exams.',
      'Read 7-part research guides with official Tier 1 links and salary tables.',
      'Ask Doubt-Solver AI grounded follow-up questions across all 160 sectors.',
    ],
    ctaLabel: 'Inspect Cyber Security →',
    sector: 'Cyber Security',
  },
];

const SHOWCASE_TABS: Array<{
  id: string;
  label: string;
  items: Array<{
    sector: string;
    tag: string;
    type: 'Core' | 'Niche';
    desc: string;
  }>;
}> = [
  {
    id: 'tech',
    label: 'Tech & Security',
    items: [
      {
        sector: 'Cyber Security',
        tag: 'Cluster A · Security & Frontier',
        type: 'Core',
        desc: 'SOC monitoring, VAPT, AppSec, Cloud IAM, DPDP privacy, and DFIR with 8 career families.',
      },
      {
        sector: 'Data Science',
        tag: 'Cluster A · Data & AI',
        type: 'Core',
        desc: 'Analytics, cloud pipelines, applied ML, MLOps, causal inference, and GATE DA routes.',
      },
      {
        sector: 'VLSI & Semiconductor Design',
        tag: 'Cluster B · Electronics',
        type: 'Niche',
        desc: 'RTL digital design, UVM verification, physical timing closure, and India semiconductor roles.',
      },
    ],
  },
  {
    id: 'eng',
    label: 'Engineering & Bio',
    items: [
      {
        sector: 'Mechatronics',
        tag: 'Cluster B · Robotics',
        type: 'Niche',
        desc: 'Autonomous mobile robots, PLC/SCADA automation, ROS 2, and embedded control systems.',
      },
      {
        sector: 'Mechanical Engineering',
        tag: 'Cluster B · Core Eng',
        type: 'Core',
        desc: 'CAD/CAE, manufacturing, EV thermal systems, HVAC, and PSU GATE pathways.',
      },
      {
        sector: 'Aqua Industry',
        tag: 'Cluster G · Agri & Aqua',
        type: 'Niche',
        desc: 'Recirculating aquaculture systems (RAS), hatchery tech, water chemistry, and export cold-chain.',
      },
    ],
  },
  {
    id: 'fin',
    label: 'Finance & Markets',
    items: [
      {
        sector: 'Investing',
        tag: 'Cluster E · Investing',
        type: 'Core',
        desc: 'Equity research, valuation modelling, AMCs, SEBI NISM XV, and fundamental analysis.',
      },
      {
        sector: 'Stock Trading',
        tag: 'Cluster E · Markets',
        type: 'Core',
        desc: 'Market microstructure, risk sizing, proprietary desks, and NISM Series VII/VIII rules.',
      },
      {
        sector: 'Crypto Trading',
        tag: 'Cluster E · Digital Assets',
        type: 'Niche',
        desc: 'Order-book liquidity, on-chain analytics, custody safety, and VDA/FIU-IND compliance.',
      },
    ],
  },
  {
    id: 'creative',
    label: 'Design & Media',
    items: [
      {
        sector: 'Fashion Sector (Clothing & Design)',
        tag: 'Cluster F · Fashion',
        type: 'Core',
        desc: 'Apparel design, CLO 3D sampling, pattern engineering, NIFT/NID entrance, and merchandising.',
      },
      {
        sector: 'Fine Arts',
        tag: 'Cluster F · Visual Arts',
        type: 'Core',
        desc: 'Studio painting, sculpture, museum curation, conservation science, and BFA/MFA routes.',
      },
      {
        sector: 'Music Industry',
        tag: 'Cluster F · Audio & Music',
        type: 'Core',
        desc: 'Composition, film scoring, DAW production, IPRS/PPL publishing rights, and live sound.',
      },
    ],
  },
];

type GuideCategory = 'all' | 'topbar' | 'views' | 'badges' | 'guides';

interface FeatureGuideItem {
  id: string;
  category: Exclude<GuideCategory, 'all'>;
  name: string;
  where: string;
  whatItIs: string;
  whatItMeans: string;
  howToUse: string;
  actionLabel?: string;
  targetView?: AppView;
  targetSector?: string;
  specialAction?: 'tour' | 'intro' | 'pass';
}

const FEATURE_GUIDE_ITEMS: FeatureGuideItem[] = [
  {
    id: 'explore-map',
    category: 'views',
    name: 'Explore Map (8 Clusters & 160 Sectors)',
    where: 'Left Sidebar → Explore Map',
    whatItIs:
      'Your primary home view organizing 160 career sectors across 8 color-coded Clusters (A through H) and 23 Sub-Categories.',
    whatItMeans:
      'Every sector on the platform is visible upfront without signing up. You get an unbiased view of mainstream and specialized careers side by side.',
    howToUse:
      'Use the Cluster chips, Core/Niche filter chips, or global search bar, then click any sector tag to open its full research page.',
    actionLabel: 'Go to Explore Map →',
    targetView: 'explore',
  },
  {
    id: 'core-vs-niche',
    category: 'badges',
    name: '● Core vs. ◌ Niche & Hidden-Fit Indicators',
    where: 'Explore Directory, Mind Map & Filter Bar',
    whatItIs:
      'Two distinct visual tag markers: solid orange dot (Core) and dashed border with teal dot (Niche & Hidden-Fit).',
    whatItMeans:
      '● Core = widely known career streams (e.g., Data Science, Investing, Mechanical Engineering). ◌ Niche & Hidden-Fit = high-potential specialized fields students rarely learn about in school (e.g., VLSI Design, Aqua Industry, Actuarial Science, Gemology).',
    howToUse:
      'Click "◌ Niche & Hidden-Fit" above the cluster grid whenever you want to discover low-crowd, high-specialization alternatives.',
    actionLabel: 'Filter on Explore Map →',
    targetView: 'explore',
  },
  {
    id: '3d-orbit',
    category: 'views',
    name: '3D Cluster Orbit Carousel',
    where: 'Explore Map Hero (Top Right Panel)',
    whatItIs:
      'An interactive rotating 3D ring showcasing all 8 career clusters (A: Computing & AI up to H: Govt & Impact).',
    whatItMeans:
      'The center hub updates live as you hover over cards, displaying the Cluster letter (e.g. CLUSTER A), short title, and exact sector count.',
    howToUse:
      'Hover over any rotating card to pause the ring, then click it to open that entire cluster directory.',
    actionLabel: 'Inspect Orbit on Home →',
    targetView: 'explore',
  },
  {
    id: 'visual-mindmap',
    category: 'views',
    name: 'Visual Mind Map & Inspector Panel',
    where: 'Left Sidebar → Visual Mind Map',
    whatItIs:
      'A node-and-branch structural canvas mapping CompassMap → 8 Primary Clusters → Sub-Categories → Individual Sectors.',
    whatItMeans:
      'Helps visual thinkers grasp how fields branch out and relate, while the right-hand Inspector summarizes Core vs. Niche counts for the active cluster.',
    howToUse:
      'Click any Cluster card (A–H) in the tree to expand its branches below, adjust zoom controls at the bottom, and click any sector tag to drill down.',
    actionLabel: 'Open Visual Mind Map →',
    targetView: 'mindmap',
  },
  {
    id: 'fit-check',
    category: 'views',
    name: '20-Question Adaptive Fit Check',
    where: 'Left Sidebar → 20-Q Fit Check',
    whatItIs:
      'A structured diagnostic spanning 4 weighted blocks: Cognitive & Technical Rigor, Tolerance & Environment, Economics, and Domain Curiosity.',
    whatItMeans:
      'Instead of flattering every answer, it pairs weighted cluster scoring with explicit lifestyle conflict flags—flagging mismatches honestly before you commit years.',
    howToUse:
      'Answer all 20 questions (~4 minutes), optionally pick fields you already know, and inspect your 3-column result.',
    actionLabel: 'Start 20-Q Fit Check →',
    targetView: 'assessment',
  },
  {
    id: 'assessment-columns',
    category: 'badges',
    name: '✓ Suggested · ★ Yet to Explore · ✕ Not Suggested',
    where: '20-Q Fit Check Results Report',
    whatItIs:
      'The 3 diagnostic output buckets generated after completing the 20-Question Fit Engine.',
    whatItMeans:
      '✓ Suggested = sectors matching your math, coding, and workspace preferences. ★ Yet to Explore = strong hidden-fit matches you didn’t list in school awareness. ✕ Not Suggested = careers that clash with your stated limits (e.g., metro-only vs. remote rigs/ships, or exam-averse vs. <2% UPSC pass rate).',
    howToUse:
      'Click any recommended sector card inside the report to inspect its sub-fields and Private vs. Government tracks.',
    actionLabel: 'Preview Fit Engine →',
    targetView: 'assessment',
  },
  {
    id: 'doubt-solver-ai',
    category: 'views',
    name: 'Grounded Doubt-Solver AI',
    where: 'Left Sidebar → Doubt-Solver AI',
    whatItIs:
      'A sector-grounded Q&A assistant backed directly by CompassMap’s 160-sector database rather than generic internet guesses.',
    whatItMeans:
      'Answers questions on exams (GATE, NISM, UPSC, ICAR), Private vs. Govt tracks, and lifestyle fit without inventing fake salaries or deadlines.',
    howToUse:
      'Open Doubt-Solver AI (or click "Ask Doubt-Solver AI" inside any Sector page) and pick a suggested prompt or type your question.',
    actionLabel: 'Open Doubt-Solver AI →',
    targetView: 'ai',
  },
  {
    id: 'private-vs-govt',
    category: 'guides',
    name: 'Private Track vs. Government & PSU Track',
    where: 'Inside Every Sector Deep-Dive Page',
    whatItIs:
      'A side-by-side comparison inside every sector separating skill/portfolio corporate hiring from exam-based public sector recruitment.',
    whatItMeans:
      'Private Track shows target roles, practical tools, and proof-of-work portfolios. Government Track lists relevant exams (GATE, UPSC, SEBI, NISM, ICAR), core syllabus topics, and typical windows.',
    howToUse:
      'Open any sector (for example VLSI Design or Cyber Security) to compare both tracks before picking your preparation route.',
    actionLabel: 'View Cyber Security Tracks →',
    targetSector: 'Cyber Security',
  },
  {
    id: 'swiss-guides',
    category: 'guides',
    name: '7-Part Research Guides & Source Tiers [E1–E20]',
    where: 'Inside Supported Sector Deep-Dive Pages',
    whatItIs:
      'Comprehensive seven-part career manuals covering Big Picture, India/Global Pay, 8 Career Families, Degrees, Startups, Syllabus, and Source Log.',
    whatItMeans:
      'Every claim carries an evidence tier: Tier 1 = Official govt/regulator/BLS; Tier 2 = Academic & industry bodies (IITs, NASSCOM, DSCI); Tier 3 = Market salary portals (Indeed); Tier 4 = Community context. Clicking [E1]–[E20] opens the exact original source.',
    howToUse:
      'Scroll down inside Cyber Security, Data Science, Fashion, Music, or 40+ other sectors, use the sticky top section bar, or filter Career Families.',
    actionLabel: 'Open Data Science Guide →',
    targetSector: 'Data Science',
  },
  {
    id: 'topbar-search',
    category: 'topbar',
    name: 'Global Instant Search Bar',
    where: 'Top Bar → Search Input',
    whatItIs:
      'A live keyword filter across all 160 sectors, 23 sub-categories, and 8 clusters.',
    whatItMeans:
      'Typing automatically switches to Explore Map and filters matching clusters and tags instantly so nothing stays buried.',
    howToUse: 'Type any domain, degree, or tool keyword (e.g., Quant, Security, Aqua, Design).',
    actionLabel: 'Launch Spotlight Tour →',
    specialAction: 'tour',
  },
  {
    id: 'topbar-pass',
    category: 'topbar',
    name: 'Unlock Pass / 6-Digit WhatsApp Auth',
    where: 'Top Bar → Status Pill',
    whatItIs:
      'Opens the 6-digit WhatsApp Pass verification modal (supporting direct ?pass=CODE magic links across up to 2 devices) plus Founder Preview testing.',
    whatItMeans:
      'Free mode keeps the 8-Cluster Map, 5-Q Quick Fit Hook, 2-Sector Comparator, Parts 01–03, and 1 Sample Video free. Personalised Pass unlocks Q6–Q20, Mind Map fit overlays, Parts 04–07, 12-Week Checklists & Doubt-Solver AI.',
    howToUse: 'Click the status pill anytime to enter a 6-digit code or manage your active Pass session.',
    actionLabel: 'Open Pass Verification Modal',
    specialAction: 'pass',
  },
  {
    id: 'topbar-intro',
    category: 'topbar',
    name: '✦ Intro Replay & Interactive Tools',
    where: 'Top Bar (Top-Right Controls)',
    whatItIs:
      'Replays the opening CompassMap architectural splash animation anytime, alongside the 2-Sector Comparator and 60-Second Sector Overview tools.',
    whatItMeans:
      'Gives you an instant guided return to the architectural brand showcase while keeping the full platform single-click accessible.',
    howToUse:
      'Click ✦ Intro to watch the geometric CompassMap animation again, or open any sector for Role Flashcards and the Reality Income Slider.',
    actionLabel: 'Replay Opening Intro ✦',
    specialAction: 'intro',
  },
  {
    id: 'sectors-progress',
    category: 'badges',
    name: 'Sectors Explored Progress Bar',
    where: 'Left Sidebar Footer',
    whatItIs:
      'A live counter and orange progress bar showing how many out of 160 sectors you have opened in this session.',
    whatItMeans:
      'Encourages breadth before specialization—helping you compare multiple fields instead of locking into the very first career you click.',
    howToUse: 'Opens automatically as you explore different sectors across the 8 clusters.',
    actionLabel: 'Explore More Sectors →',
    targetView: 'explore',
  },
];

export function TutorialGuideView({
  initialTab = 'tutorial',
  passActive,
  onSwitchView,
  onOpenSector,
  onOpenCluster,
  onLaunchSpotlightTour,
  onReplayIntro,
  onOpenPassModal,
}: TutorialGuideViewProps) {
  const [activeTab, setActiveTab] = useState<GuideTabMode>(initialTab);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  // Interactive sandbox states inside the Tutorial lessons
  const [sandboxClusterId, setSandboxClusterId] = useState('A');
  const [sandboxCoreNiche, setSandboxCoreNiche] = useState<'all' | 'core' | 'niche'>('all');
  const [sandboxMindmapId, setSandboxMindmapId] = useState('B');
  const [sandboxFitPref, setSandboxFitPref] = useState<'metro' | 'field'>('metro');
  const [sandboxTrackTab, setSandboxTrackTab] = useState<'private' | 'govt'>('private');

  const [howStepNum, setHowStepNum] = useState(1);
  const [showcaseTabId, setShowcaseTabId] = useState('tech');
  const [guideCat, setGuideCat] = useState<GuideCategory>('all');
  const [guideSearch, setGuideSearch] = useState('');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Optional auto-play cycle through the 5 interactive tutorial scenes
  useEffect(() => {
    if (!autoPlay || activeTab !== 'tutorial') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveChapterIdx((prev) => (prev + 1) % CHAPTER_CARDS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoPlay, activeTab]);

  const activeChapter = CHAPTER_CARDS[activeChapterIdx] || CHAPTER_CARDS[0];
  const activeHowStep = HOW_IT_WORKS_STEPS.find((s) => s.num === howStepNum) || HOW_IT_WORKS_STEPS[0];
  const activeShowcase = SHOWCASE_TABS.find((t) => t.id === showcaseTabId) || SHOWCASE_TABS[0];

  const sandboxCluster = CLUSTERS.find((c) => c.id === sandboxClusterId) || CLUSTERS[0];
  const sandboxMindmapCluster = CLUSTERS.find((c) => c.id === sandboxMindmapId) || CLUSTERS[1];

  const filteredGuideItems = useMemo(() => {
    const q = guideSearch.trim().toLowerCase();
    return FEATURE_GUIDE_ITEMS.filter((item) => {
      const catOk = guideCat === 'all' || item.category === guideCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.whatItIs.toLowerCase().includes(q) ||
        item.whatItMeans.toLowerCase().includes(q) ||
        item.where.toLowerCase().includes(q)
      );
    });
  }, [guideCat, guideSearch]);

  const triggerItemAction = (item: FeatureGuideItem) => {
    if (item.targetView) onSwitchView(item.targetView);
    else if (item.targetSector) onOpenSector(item.targetSector);
    else if (item.specialAction === 'tour') onLaunchSpotlightTour();
    else if (item.specialAction === 'intro') onReplayIntro();
    else if (item.specialAction === 'pass') onOpenPassModal();
  };

  return (
    <div className="tg-root">
      {/* HEADER BAR / MODE SWITCHER */}
      <div className="tg-topbar-card">
        <div>
          <div className="tg-eyebrow mono">TUTORIAL &amp; PLATFORM GUIDE</div>
          <h1 className="tg-page-title">
            Master every tool inside{' '}
            <span className="serif-italic">CompassMap</span>
          </h1>
          <p className="tg-page-sub">
            Follow the interactive walkthrough to try core workflows live, or switch to the Feature &amp; Meaning Guide to inspect every icon, badge, and score.
          </p>
        </div>

        <div className="tg-controls-col">
          <div className="tg-segmented" role="tablist" aria-label="Guide view mode">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'tutorial'}
              className={`tg-seg-btn ${activeTab === 'tutorial' ? 'active' : ''}`}
              onClick={() => setActiveTab('tutorial')}
            >
              Interactive Tutorial
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'features'}
              className={`tg-seg-btn ${activeTab === 'features' ? 'active' : ''}`}
              onClick={() => setActiveTab('features')}
            >
              Feature &amp; Meaning Guide ({FEATURE_GUIDE_ITEMS.length})
            </button>
          </div>

          <button type="button" className="btn or sm" onClick={onLaunchSpotlightTour}>
            Launch 6-Step Live UI Tour →
          </button>
        </div>
      </div>

      {activeTab === 'tutorial' ? (
        <div className="tg-tutorial-flow">
          {/* 1. ARCHITECTURAL PERSPECTIVE WELCOME (Adapted to Light Dotted Theme) */}
          <section className="tg-perspective-hero">
            <div className="tg-persp-wall tg-persp-left" aria-hidden="true">
              <span>YOUR PATH</span>
              <strong>8 CLUSTERS</strong>
              <span>23 SUB-FIELDS</span>
            </div>

            <div className="tg-persp-center">
              <div className="tg-eyebrow mono">INTERACTIVE PLATFORM WALKTHROUGH</div>
              <h2 className="tg-hero-headline">
                See all{' '}
                <span className="serif-italic">{ALL_SECTORS.length} sectors</span>{' '}
                before you choose.
              </h2>
              <p className="tg-hero-lead">
                Learn how CompassMap works in five hands-on mini-lessons below—or launch the live spotlight tour directly on the real workspace.
              </p>

              <div className="tg-hero-cta-row">
                <button
                  type="button"
                  className="btn or"
                  onClick={() => {
                    setAutoPlay((p) => !p);
                    document
                      .getElementById('tg-interactive-stage')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  {autoPlay ? '⏸ Pause Auto-Walkthrough' : '▶ Play Guided Walkthrough'}
                </button>
                <button type="button" className="btn dark" onClick={onLaunchSpotlightTour}>
                  Launch Live UI Tour →
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => setActiveTab('features')}
                >
                  Feature Dictionary
                </button>
              </div>
            </div>

            <div className="tg-persp-wall tg-persp-right" aria-hidden="true">
              <span>YOUR FIT</span>
              <strong>{ALL_SECTORS.length} SECTORS</strong>
              <span>CORE + NICHE</span>
            </div>
          </section>

          {/* 2. GET STARTED WITH COMPASSMAP: 5 LESSONS + LIVE INTERACTIVE SANDBOX */}
          <section className="tg-section-card" id="tg-interactive-stage">
            <div className="tg-section-head">
              <div>
                <div className="tg-eyebrow mono">GET STARTED WITH COMPASSMAP</div>
                <h3 className="tg-section-h3">
                  Interactive 5-lesson walkthrough
                </h3>
                <p>
                  Select any lesson card (01–05) below or press Auto-Play to test how that feature works before exploring the full site.
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`filter-chip ${autoPlay ? 'active' : ''}`}
                  onClick={() => setAutoPlay((p) => !p)}
                >
                  {autoPlay ? '⏸ Auto-Play On' : '▶ Auto-Play Lessons'}
                </button>
                <button
                  type="button"
                  className="btn sm"
                  onClick={() =>
                    setActiveChapterIdx((i) => (i - 1 + CHAPTER_CARDS.length) % CHAPTER_CARDS.length)
                  }
                  aria-label="Previous lesson"
                >
                  ←
                </button>
                <span className="mono" style={{ fontSize: '12px', fontWeight: 700 }}>
                  {activeChapter.num} / 0{CHAPTER_CARDS.length}
                </span>
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => setActiveChapterIdx((i) => (i + 1) % CHAPTER_CARDS.length)}
                  aria-label="Next lesson"
                >
                  →
                </button>
              </div>
            </div>

            {/* 5 Lesson Switcher Tabs */}
            <div className="tg-chapter-grid">
              {CHAPTER_CARDS.map((ch, idx) => {
                const isActive = idx === activeChapterIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    className={`tg-chapter-card ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveChapterIdx(idx);
                    }}
                  >
                    <div
                      className="tg-chapter-top"
                      style={{ background: ch.bg, borderColor: isActive ? ch.accent : 'var(--border-light)' }}
                    >
                      <span className="mono tg-chapter-num" style={{ color: ch.accent }}>
                        LESSON {ch.num}
                      </span>
                      <strong className="tg-chapter-title">{ch.title}</strong>
                    </div>
                    <span className="tg-chapter-sub">{ch.subtitle}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Live Feature Sandbox matching the chosen Lesson */}
            <div className="tg-sandbox-stage">
              <div className="tg-sandbox-header">
                <div>
                  <span className="mono" style={{ fontSize: '11px', fontWeight: 700, color: activeChapter.accent }}>
                    LESSON {activeChapter.num} LIVE PREVIEW
                  </span>
                  <h4 style={{ margin: '4px 0 0', fontSize: '18px', fontWeight: 800 }}>
                    {activeChapter.title}
                  </h4>
                </div>
                <button
                  type="button"
                  className="btn sm dark"
                  onClick={() => {
                    if (activeChapter.actionView) onSwitchView(activeChapter.actionView);
                    else if (activeChapter.sectorTarget) onOpenSector(activeChapter.sectorTarget);
                  }}
                >
                  {activeChapter.actionLabel}
                </button>
              </div>

              {/* LESSON 01 SANDBOX: 8 Clusters Explorer */}
              {activeChapter.id === 'start' && (
                <div className="tg-sandbox-body">
                  <p className="tg-sandbox-lead">
                    CompassMap organizes all {ALL_SECTORS.length} careers into 8 color-coded Clusters (A–H) so you never drown in scattered blog lists. Click any cluster below to preview its sectors:
                  </p>
                  <div className="filter-pills" style={{ marginBottom: '12px' }}>
                    {CLUSTERS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className={`filter-chip ${sandboxClusterId === c.id ? 'active' : ''}`}
                        onClick={() => setSandboxClusterId(c.id)}
                      >
                        <span
                          className="cluster-dot"
                          style={{ background: c.color, display: 'inline-block', marginRight: '6px' }}
                        />
                        {c.id}. {c.short}
                      </button>
                    ))}
                  </div>
                  <div className="tg-sandbox-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                      <div>
                        <strong style={{ fontSize: '15px' }}>
                          Cluster {sandboxCluster.id}: {sandboxCluster.name}
                        </strong>
                        <div style={{ fontSize: '12.5px', color: 'var(--text-sec)', marginTop: '2px' }}>
                          {sandboxCluster.desc}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn sm"
                        onClick={() => onOpenCluster(sandboxCluster.id)}
                      >
                        Open Cluster {sandboxCluster.id} →
                      </button>
                    </div>
                    <div className="sector-tags">
                      {sandboxCluster.subcategories
                        .flatMap((sc) => sc.sectors)
                        .slice(0, 8)
                        .map((sec) => (
                          <button
                            key={sec.name}
                            type="button"
                            className={`sector-tag ${sec.type === 'niche' ? 'niche' : ''}`}
                            onClick={() => onOpenSector(sec.name)}
                          >
                            <span className="tag-dot" />
                            <span>{sec.name}</span>
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              )}

              {/* LESSON 02 SANDBOX: Core vs Niche Indicator */}
              {activeChapter.id === 'core-niche' && (
                <div className="tg-sandbox-body">
                  <p className="tg-sandbox-lead">
                    Every sector tag uses one of two visual badges so you can tell mainstream tracks apart from specialized, lower-competition opportunities:
                  </p>
                  <div className="filter-pills" style={{ marginBottom: '12px' }}>
                    <button
                      type="button"
                      className={`filter-chip ${sandboxCoreNiche === 'all' ? 'active' : ''}`}
                      onClick={() => setSandboxCoreNiche('all')}
                    >
                      Compare Side-by-Side
                    </button>
                    <button
                      type="button"
                      className={`filter-chip ${sandboxCoreNiche === 'core' ? 'active' : ''}`}
                      onClick={() => setSandboxCoreNiche('core')}
                    >
                      ● Show Core Only
                    </button>
                    <button
                      type="button"
                      className={`filter-chip ${sandboxCoreNiche === 'niche' ? 'active' : ''}`}
                      onClick={() => setSandboxCoreNiche('niche')}
                    >
                      ◌ Show Niche Only
                    </button>
                  </div>
                  <div className="tg-two-col">
                    {sandboxCoreNiche !== 'niche' && (
                      <div className="tg-sandbox-card">
                        <div className="sector-tag" style={{ cursor: 'default', marginBottom: '8px' }}>
                          <span className="tag-dot" />
                          <span>● Core Foundational Sector</span>
                        </div>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', color: 'var(--text-sec)' }}>
                          Solid orange dots highlight high-volume mainstream roles with established degree pipelines.
                        </p>
                        <div className="sector-tags">
                          {['Data Science', 'Cyber Security', 'Investing', 'Mechanical Engineering'].map((s) => (
                            <button key={s} type="button" className="sector-tag" onClick={() => onOpenSector(s)}>
                              <span className="tag-dot" />
                              <span>{s}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    {sandboxCoreNiche !== 'core' && (
                      <div className="tg-sandbox-card">
                        <div className="sector-tag niche" style={{ cursor: 'default', marginBottom: '8px' }}>
                          <span className="tag-dot" />
                          <span>◌ Niche &amp; Hidden-Fit Sector</span>
                        </div>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', color: 'var(--text-sec)' }}>
                          Dashed teal pills mark high-skill specialties rarely discussed in school but rich in long-term demand.
                        </p>
                        <div className="sector-tags">
                          {['VLSI & Semiconductor Design', 'Actuarial Science', 'Aqua Industry', 'Mechatronics'].map((s) => (
                            <button key={s} type="button" className="sector-tag niche" onClick={() => onOpenSector(s)}>
                              <span className="tag-dot" />
                              <span>{s}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* LESSON 03 SANDBOX: Visual Mind Map */}
              {activeChapter.id === 'mindmap' && (
                <div className="tg-sandbox-body">
                  <p className="tg-sandbox-lead">
                    In the Visual Mind Map view, clicking any Level-1 Cluster node expands its exact Level-2 Sub-Categories and Level-3 Sector nodes live:
                  </p>
                  <div className="tg-sandbox-card">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
                      <span className="wf-badge mono">ROOT: COMPASSMAP</span>
                      <span style={{ color: 'var(--text-muted)' }}>→</span>
                      {(['A', 'B', 'E'] as const).map((cid) => {
                        const cl = CLUSTERS.find((x) => x.id === cid)!;
                        return (
                          <button
                            key={cid}
                            type="button"
                            className={`filter-chip ${sandboxMindmapId === cid ? 'active' : ''}`}
                            onClick={() => setSandboxMindmapId(cid)}
                          >
                            [L1] Cluster {cl.id}: {cl.short}
                          </button>
                        );
                      })}
                    </div>
                    <div className="tg-mindmap-preview-grid">
                      {sandboxMindmapCluster.subcategories.slice(0, 3).map((sc) => (
                        <div key={sc.name} className="tg-mindmap-branch">
                          <div className="mono" style={{ fontSize: '11px', fontWeight: 700, color: sandboxMindmapCluster.color, marginBottom: '6px' }}>
                            [L2] {sc.name}
                          </div>
                          <div className="sector-tags">
                            {sc.sectors.slice(0, 4).map((s) => (
                              <button
                                key={s.name}
                                type="button"
                                className={`sector-tag ${s.type === 'niche' ? 'niche' : ''}`}
                                onClick={() => onOpenSector(s.name)}
                              >
                                <span className="tag-dot" />
                                <span>{s.name}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* LESSON 04 SANDBOX: 20-Q Fit & Conflict Alerts */}
              {activeChapter.id === 'fit-engine' && (
                <div className="tg-sandbox-body">
                  <p className="tg-sandbox-lead">
                    Try answering one sample question from the 20-Q Fit Engine below to see how lifestyle conflict detection updates the 3-column recommendation report:
                  </p>
                  <div className="filter-pills" style={{ marginBottom: '12px' }}>
                    <button
                      type="button"
                      className={`filter-chip ${sandboxFitPref === 'metro' ? 'active' : ''}`}
                      onClick={() => setSandboxFitPref('metro')}
                    >
                      Option A: Metro AC office desk only
                    </button>
                    <button
                      type="button"
                      className={`filter-chip ${sandboxFitPref === 'field' ? 'active' : ''}`}
                      onClick={() => setSandboxFitPref('field')}
                    >
                      Option B: Open to R&amp;D plants, sea, or remote sites
                    </button>
                  </div>
                  <div className="tg-triad-cards">
                    <div className="tg-sandbox-card">
                      <div className="mono" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--green-text)', marginBottom: '4px' }}>
                        ✓ SUGGESTED
                      </div>
                      <strong>{sandboxFitPref === 'metro' ? 'Data Science' : 'Mechatronics & Robotics'}</strong>
                      <p style={{ margin: '4px 0 0', fontSize: '12.5px', color: 'var(--text-sec)' }}>
                        {sandboxFitPref === 'metro'
                          ? 'Strong fit for urban office teams, analytical sprints, and hybrid schedules.'
                          : 'Matches hands-on hardware assembly, factory robotics floors, and prototyping labs.'}
                      </p>
                    </div>
                    <div className="tg-sandbox-card">
                      <div className="mono" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent)', marginBottom: '4px' }}>
                        ★ YET TO EXPLORE
                      </div>
                      <strong>{sandboxFitPref === 'metro' ? 'Actuarial Science' : 'Aqua Industry (RAS)'}</strong>
                      <p style={{ margin: '4px 0 0', fontSize: '12.5px', color: 'var(--text-sec)' }}>
                        {sandboxFitPref === 'metro'
                          ? 'High-pay urban quantitative risk modeling rarely taught in school.'
                          : 'Modern tech-enabled aquaculture hubs with strong export economics.'}
                      </p>
                    </div>
                    <div className="tg-sandbox-card">
                      <div className="mono" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--red-text)', marginBottom: '4px' }}>
                        ✕ NOT SUGGESTED (CONFLICT)
                      </div>
                      <strong>{sandboxFitPref === 'metro' ? 'Marine / Mining Eng' : 'Pure Desk Compliance'}</strong>
                      <p style={{ margin: '4px 0 0', fontSize: '12.5px', color: 'var(--text-sec)' }}>
                        {sandboxFitPref === 'metro'
                          ? 'Flagged explicitly: clashes with metro-only AC workspace preference.'
                          : 'Low fit because static paperwork clashes with your preference for active labs.'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* LESSON 05 SANDBOX: Private vs Govt + Cited Guides */}
              {activeChapter.id === 'deep-dive' && (
                <div className="tg-sandbox-body">
                  <p className="tg-sandbox-lead">
                    Inside every sector page, switch cleanly between Corporate skill paths and Exam-driven PSU/Government routes—backed by [E1]–[E20] official sources:
                  </p>
                  <div className="filter-pills" style={{ marginBottom: '12px' }}>
                    <button
                      type="button"
                      className={`filter-chip ${sandboxTrackTab === 'private' ? 'active' : ''}`}
                      onClick={() => setSandboxTrackTab('private')}
                    >
                      Private Industry Track (Portfolio)
                    </button>
                    <button
                      type="button"
                      className={`filter-chip ${sandboxTrackTab === 'govt' ? 'active' : ''}`}
                      onClick={() => setSandboxTrackTab('govt')}
                    >
                      Government &amp; PSU Track (Exams)
                    </button>
                  </div>
                  <div className="tg-sandbox-card">
                    {sandboxTrackTab === 'private' ? (
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                          <strong>Example: Cyber Security — Private Portfolio Track</strong>
                          <span className="wf-badge mono">PORTFOLIO</span>
                        </div>
                        <p style={{ margin: '0 0 8px', fontSize: '13px', color: 'var(--text-sec)' }}>
                          Build measurable proof of work (SOC triage labs, OWASP AppSec writeups, Cloud IAM hardening) rather than collecting generic certificates.
                        </p>
                      </>
                    ) : (
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                          <strong>Example: Cyber Security — Government &amp; Regulator Track</strong>
                          <span className="wf-badge mono">EXAMS</span>
                        </div>
                        <p style={{ margin: '0 0 8px', fontSize: '13px', color: 'var(--text-sec)' }}>
                          CERT-In, NCIIPC, NIC Scientist-B, GATE CS, and RBI/SEBI IT Officer roles with official syllabus windows and [E1]–[E20] source logs.
                        </p>
                      </>
                    )}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button type="button" className="btn sm or" onClick={() => onOpenSector('Cyber Security')}>
                        Open Full Cyber Security Guide →
                      </button>
                      <button type="button" className="btn sm" onClick={() => onSwitchView('ai')}>
                        Ask Doubt-Solver AI →
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* 3. KINETIC BIG NUMBERS BAR (Adapted from Reference 00:05) */}
          <section className="tg-numbers-strip" aria-label="Platform scale metrics">
            <div className="tg-num-card">
              <div className="tg-big-num" style={{ color: 'var(--accent)' }}>8</div>
              <div className="tg-num-label">Primary Clusters</div>
              <div className="tg-num-sub">Computing, Hardware, Science, Finance, Media &amp; Policy</div>
            </div>
            <div className="tg-num-card">
              <div className="tg-big-num" style={{ color: '#0D9488' }}>{ALL_SECTORS.length}</div>
              <div className="tg-num-label">Core &amp; Niche Sectors</div>
              <div className="tg-num-sub">Mainstream degrees alongside specialized hidden-fit roles</div>
            </div>
            <div className="tg-num-card">
              <div className="tg-big-num" style={{ color: '#16A34A' }}>20</div>
              <div className="tg-num-label">Fit Questions</div>
              <div className="tg-num-sub">Weighted across math rigor, city limits &amp; exam appetite</div>
            </div>
            <div className="tg-num-card">
              <div className="tg-big-num" style={{ color: '#D97706' }}>41+</div>
              <div className="tg-num-label">Full Research Guides</div>
              <div className="tg-num-sub">7-part syllabi &amp; pay benchmarks with Tier 1–4 links</div>
            </div>
          </section>

          {/* 4. HOW COMPASSMAP WORKS — TILTED STACKED 1-2-3-4 CARDS (Adapted from Reference 00:12-00:15) */}
          <section className="tg-section-card">
            <div className="tg-section-head">
              <div>
                <div className="tg-eyebrow mono">HOW COMPASSMAP WORKS</div>
                <h3 className="tg-section-h3">Four steps from curiosity to verified plan</h3>
              </div>
              <span className="mono" style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                Click steps 1–4 to switch preview
              </span>
            </div>

            <div className="tg-how-grid">
              <div className="tg-stack-col">
                {HOW_IT_WORKS_STEPS.map((st) => {
                  const isActive = st.num === howStepNum;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      className={`tg-stack-card ${isActive ? 'active' : ''}`}
                      style={{
                        background: isActive ? st.bg : '#FFFFFF',
                        borderColor: isActive ? st.color : 'var(--border-light)',
                      }}
                      onClick={() => setHowStepNum(st.num)}
                    >
                      <span className="tg-stack-num" style={{ color: st.color }}>
                        {st.num}
                      </span>
                      <div style={{ textAlign: 'left' }}>
                        <strong style={{ color: isActive ? st.ink : 'var(--text-main)' }}>
                          {st.title}
                        </strong>
                        <p style={{ color: isActive ? st.ink : 'var(--text-sec)' }}>{st.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="tg-how-preview">
                <div>
                  <div className="mono" style={{ fontSize: '11px', fontWeight: 700, color: activeHowStep.color, marginBottom: '6px' }}>
                    {activeHowStep.previewHeading}
                  </div>
                  <h4>{activeHowStep.title}</h4>
                  <ul className="tg-how-list">
                    {activeHowStep.previewBullets.map((b) => (
                      <li key={b}>
                        <span className="tg-bullet-dot" style={{ color: activeHowStep.color }}>
                          •
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="tg-how-preview-foot">
                  <button
                    type="button"
                    className="btn or"
                    onClick={() => {
                      if (activeHowStep.view) onSwitchView(activeHowStep.view);
                      else if (activeHowStep.sector) onOpenSector(activeHowStep.sector);
                    }}
                  >
                    {activeHowStep.ctaLabel}
                  </button>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => setActiveTab('features')}
                  >
                    Open Feature Dictionary
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 5. WARM AMBER SHOWCASE BAND (Adapted from Reference 00:22-00:24) */}
          <section className="tg-amber-band">
            <div className="mono" style={{ fontSize: '11px', fontWeight: 800, color: '#92400E', letterSpacing: '0.08em', marginBottom: '6px' }}>
              BUILT FOR HONEST CLARITY
            </div>
            <h3 className="tg-amber-title">MORE THAN JUST A CAREER LIST</h3>
            <p className="tg-amber-sub">
              No paid coaching upsells—just clear taxonomy mapping, honest conflict checks, live demo controls ({passActive ? 'Pass Active' : 'Free Explorer'}), and offline Single-HTML portability.
            </p>

            <div className="tg-amber-grid">
              <div className="tg-amber-card">
                <div className="mono" style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--accent)' }}>01 · CANVAS</div>
                <strong>Visual Mind Map</strong>
                <p>Trace how 8 broad clusters divide into 23 sub-categories with one click.</p>
                <button type="button" className="btn sm dark" onClick={() => onSwitchView('mindmap')}>
                  Open Mind Map
                </button>
              </div>
              <div className="tg-amber-card">
                <div className="mono" style={{ fontSize: '10.5px', fontWeight: 700, color: '#0D9488' }}>02 · DIAGNOSTIC</div>
                <strong>Conflict-Aware 20-Q</strong>
                <p>Flags mismatches like remote site work or &lt;2% pass-rate exams upfront.</p>
                <button type="button" className="btn sm dark" onClick={() => onSwitchView('assessment')}>
                  Run Fit Check
                </button>
              </div>
              <div className="tg-amber-card">
                <div className="mono" style={{ fontSize: '10.5px', fontWeight: 700, color: '#16A34A' }}>03 · RESEARCH</div>
                <strong>7-Part Guides</strong>
                <p>Pay ranges, 8 career families, syllabi, and clickable [E1]–[E20] sources.</p>
                <button type="button" className="btn sm dark" onClick={() => onOpenSector('Data Science')}>
                  Read Data Science
                </button>
              </div>
              <div className="tg-amber-card">
                <div className="mono" style={{ fontSize: '10.5px', fontWeight: 700, color: '#5B3FA0' }}>04 · REFERENCE</div>
                <strong>Feature Dictionary</strong>
                <p>Look up what every dot, Pass pill, or source tier means anytime.</p>
                <button type="button" className="btn sm dark" onClick={() => setActiveTab('features')}>
                  Open Guide Tab
                </button>
              </div>
            </div>
          </section>

          {/* 6. SECTOR GUIDE SHOWCASE TABS (Adapted from Reference 00:25-00:26) */}
          <section className="tg-section-card">
            <div className="tg-section-head">
              <div>
                <div className="tg-eyebrow mono">JUMP DIRECTLY INTO A SAMPLE</div>
                <h3 className="tg-section-h3">Explore live sector guides by domain</h3>
              </div>
            </div>

            <div className="tg-tab-strip" role="tablist">
              {SHOWCASE_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={showcaseTabId === t.id}
                  className={`filter-chip ${showcaseTabId === t.id ? 'active' : ''}`}
                  onClick={() => setShowcaseTabId(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="tg-showcase-grid">
              {activeShowcase.items.map((item) => (
                <article key={item.sector} className="tg-showcase-card">
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span className="mono" style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                        {item.tag}
                      </span>
                      <span
                        className="mono"
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 700,
                          color: item.type === 'Core' ? 'var(--accent)' : '#0D9488',
                        }}
                      >
                        {item.type === 'Core' ? '● CORE' : '◌ NICHE'}
                      </span>
                    </div>
                    <strong>{item.sector}</strong>
                    <p style={{ marginTop: '6px' }}>{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    className="btn sm"
                    style={{ alignSelf: 'flex-start', marginTop: '8px' }}
                    onClick={() => onOpenSector(item.sector)}
                  >
                    Open Deep-Dive →
                  </button>
                </article>
              ))}
            </div>
          </section>

          {/* 7. CLOSING LOCKUP */}
          <section className="tg-closing-card">
            <div className="tg-eyebrow mono">YOUR PATH TO CLARITY</div>
            <h3 className="tg-closing-title">
              Compass<span className="serif-italic">Map</span>
            </h3>
            <p>
              Ready to begin? Browse all 8 Clusters on the main map, take the 20-Q Fit Check, or switch to the Feature Dictionary for quick definitions.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
              <button type="button" className="btn or" onClick={() => onSwitchView('explore')}>
                Browse All 8 Clusters →
              </button>
              <button type="button" className="btn dark" onClick={() => onSwitchView('assessment')}>
                Take 20-Q Fit Check
              </button>
              <button type="button" className="btn" onClick={() => setActiveTab('features')}>
                Open Feature &amp; Meaning Guide
              </button>
            </div>
          </section>
        </div>
      ) : (
        /* TAB 2: COMPLETE FEATURE & MEANING GUIDE (Preserved!) */
        <div className="tg-features-flow">
          <section className="tg-legend-card">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div>
                <div className="mono" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent)' }}>
                  VISUAL KEY &amp; SYMBOLS
                </div>
                <h2 style={{ margin: '2px 0 0', fontSize: '18px', fontWeight: 800 }}>
                  Quick Visual Meaning Reference
                </h2>
              </div>
              <button type="button" className="btn sm" onClick={() => setActiveTab('tutorial')}>
                ← Back to Interactive Tutorial
              </button>
            </div>

            <div className="tg-legend-grid">
              <div className="tg-legend-item">
                <div className="sector-tag" style={{ cursor: 'default' }}>
                  <span className="tag-dot" />
                  <span>Core Sector</span>
                </div>
                <p>Mainstream, widely known career paths (e.g., Cyber Security, Data Science, Investing).</p>
              </div>

              <div className="tg-legend-item">
                <div className="sector-tag niche" style={{ cursor: 'default' }}>
                  <span className="tag-dot" />
                  <span>Niche &amp; Hidden-Fit</span>
                </div>
                <p>High-opportunity specialized fields students rarely hear about early (e.g., VLSI, Aqua, Actuarial).</p>
              </div>

              <div className="tg-legend-item">
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <span className="status-pill ok" style={{ cursor: 'default' }}>
                    <span className="status-dot" />
                    Pass Active
                  </span>
                </div>
                <p>Shows whether a 6-month Personalised Pass is active for Q6–Q20, Parts 04–07, 12-week checklists &amp; Doubt-Solver.</p>
              </div>

              <div className="tg-legend-item">
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <span className="wf-badge mono">TIER 1 · OFFICIAL</span>
                  <span className="wf-badge mono">[E1]–[E20]</span>
                </div>
                <p>Cited external links inside deep-dive guides graded from Official Tier 1 to Community Tier 4.</p>
              </div>
            </div>
          </section>

          <div className="tg-guide-toolbar">
            <div className="filter-pills">
              {(
                [
                  { id: 'all', label: `All Features (${FEATURE_GUIDE_ITEMS.length})` },
                  { id: 'views', label: 'Main Views' },
                  { id: 'badges', label: 'Dots, Badges & Scores' },
                  { id: 'guides', label: 'Tracks & Research Guides' },
                  { id: 'topbar', label: 'Top-Bar Tools' },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`filter-chip ${guideCat === c.id ? 'active' : ''}`}
                  onClick={() => setGuideCat(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={guideSearch}
              onChange={(e) => setGuideSearch(e.target.value)}
              placeholder="Search feature, badge, or meaning..."
              aria-label="Filter feature definitions"
              className="tg-guide-search"
            />
          </div>

          {filteredGuideItems.length === 0 ? (
            <div className="assess-card" style={{ margin: '12px auto', textAlign: 'center' }}>
              <h3 style={{ margin: '0 0 8px' }}>No matching features</h3>
              <p className="sub-txt">Try clearing the filter or searching terms like Mind Map, Niche, Tier, or Search.</p>
              <button
                type="button"
                className="btn dark sm"
                onClick={() => {
                  setGuideCat('all');
                  setGuideSearch('');
                }}
              >
                Reset Guide Filter
              </button>
            </div>
          ) : (
            <div className="tg-feature-grid">
              {filteredGuideItems.map((item) => (
                <article key={item.id} className="tg-feature-card">
                  <div className="tg-feature-head">
                    <span className="mono" style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--accent)' }}>
                      {item.where}
                    </span>
                    <h3 className="tg-feature-name">{item.name}</h3>
                  </div>

                  <div className="tg-feature-rows">
                    <div className="tg-feature-row">
                      <span className="tg-row-label mono">WHAT IT IS</span>
                      <p>{item.whatItIs}</p>
                    </div>
                    <div className="tg-feature-row">
                      <span className="tg-row-label mono" style={{ color: '#0D9488' }}>
                        WHAT IT MEANS
                      </span>
                      <p>{item.whatItMeans}</p>
                    </div>
                    <div className="tg-feature-row">
                      <span className="tg-row-label mono" style={{ color: '#16A34A' }}>
                        HOW TO USE IT
                      </span>
                      <p>{item.howToUse}</p>
                    </div>
                  </div>

                  {item.actionLabel ? (
                    <div className="tg-feature-foot">
                      <button
                        type="button"
                        className="btn sm"
                        onClick={() => triggerItemAction(item)}
                      >
                        {item.actionLabel}
                      </button>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
