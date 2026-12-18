export type SectorType = "core" | "niche";
export type ExamIntensity = "low" | "med" | "high";

export interface SectorItem {
  name: string;
  type: SectorType;
  env: string;
  exam: ExamIntensity;
}

export interface Subcategory {
  name: string;
  sectors: SectorItem[];
}

export interface Cluster {
  id: string;
  name: string;
  short: string;
  color: string;
  desc: string;
  subcategories: Subcategory[];
}

export interface FlatSector extends SectorItem {
  clusterId: string;
  clusterName: string;
  clusterColor: string;
  subcategory: string;
}

export interface SectorDeepDiveData {
  subfields: string[];
  paths: {
    jobs: string;
    startup: string;
    abroad: string;
  };
  privateTrack: {
    roles: string;
    skills: string;
    proof: string;
  };
  govtTrack: {
    exams: string;
    syllabus: string;
    deadlines: string;
  };
  quotes: Array<{ text: string; author?: string }>;
}

export interface AssessmentOption {
  text: string;
  weights?: Record<string, number>;
  tag?: string;
}

export interface AssessmentQuestion {
  id: string;
  key: string;
  block: string;
  q: string;
  options: AssessmentOption[];
}

export interface JourneyStep {
  num: number;
  title: string;
  sub: string;
  badge: string;
  previewTitle: string;
  previewBody: string;
  ctaText: string;
  ctaFn: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface DetailPillar {
  num: string;
  title: string;
  desc: string;
  badge: string;
  headline: string;
  detail: string;
  ctaLabel: string;
  ctaAction: string;
}

export const CLUSTERS: Cluster[] = [
  {
    id: 'A',
    name: 'Computing, Digital & Deep Tech',
    short: 'Computing & AI',
    color: '#0369A1',
    desc: 'Software architecture, artificial intelligence, data intelligence, cloud infrastructure, and cybersecurity.',
    subcategories: [
      {
        name: 'AI & Data Intelligence',
        sectors: [
          { name: 'Artificial Intelligence', type: 'core', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Data Science', type: 'core', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Mathematics and Computing', type: 'core', env: 'Urban Office / Research', exam: 'med' },
          { name: 'Generative AI & LLMs', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Computer Vision', type: 'niche', env: 'Urban Office / Lab', exam: 'low' },
          { name: 'MLOps', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Big Data Engineering', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Natural Language Processing', type: 'niche', env: 'Urban Office / Remote', exam: 'low' }
        ]
      },
      {
        name: 'Information & Software',
        sectors: [
          { name: 'Information Science & Engineering (ISE)', type: 'core', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Cloud Computing', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'SaaS Platforms', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'DevOps & SRE', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Web3 & Blockchain', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Full-Stack Development', type: 'niche', env: 'Urban Office / Remote', exam: 'low' }
        ]
      },
      {
        name: 'Security & Frontier Tech',
        sectors: [
          { name: 'Cyber Security', type: 'core', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Quantum Computing', type: 'core', env: 'Lab / Research', exam: 'high' },
          { name: 'Ethical Hacking & Pen-Testing', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Cryptography', type: 'niche', env: 'Urban Office / Research', exam: 'med' },
          { name: 'Edge Computing', type: 'niche', env: 'Urban Office / Lab', exam: 'low' },
          { name: 'Extended Reality (AR/VR/XR)', type: 'niche', env: 'Studio / Office', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'B',
    name: 'Core Engineering, Hardware & Mobility',
    short: 'Engineering & Mobility',
    color: '#B45309',
    desc: 'Physical systems, semiconductor electronics, industrial robotics, transportation, and civil infrastructure.',
    subcategories: [
      {
        name: 'Electronics & Instrumentation',
        sectors: [
          { name: 'Electronics & Communication (ECE)', type: 'core', env: 'Lab / Office', exam: 'med' },
          { name: 'Electrical & Electronics (EEE)', type: 'core', env: 'Plant / Office', exam: 'med' },
          { name: 'Electronics & Telecommunication (ETE)', type: 'core', env: 'Lab / Office', exam: 'med' },
          { name: 'Electronics & Instrumentation (EIE)', type: 'core', env: 'Plant / Lab', exam: 'med' },
          { name: 'VLSI & Semiconductor Design', type: 'niche', env: 'Lab / Cleanroom', exam: 'med' },
          { name: 'Embedded Systems', type: 'niche', env: 'Lab / Office', exam: 'low' },
          { name: 'Internet of Things (IoT)', type: 'niche', env: 'Lab / Office', exam: 'low' },
          { name: 'RF & Satellite Comms', type: 'niche', env: 'Lab / Research', exam: 'med' }
        ]
      },
      {
        name: 'Mechanical & Robotics',
        sectors: [
          { name: 'Mechanical Engineering', type: 'core', env: 'Factory / Office', exam: 'med' },
          { name: 'Mechatronics', type: 'core', env: 'Lab / Factory', exam: 'low' },
          { name: 'Industrial Engineering & Management (IEM)', type: 'core', env: 'Factory / Office', exam: 'low' },
          { name: 'Industrial Automation & Robotics', type: 'niche', env: 'Lab / Factory', exam: 'low' },
          { name: 'Additive Manufacturing (3D Printing)', type: 'niche', env: 'Lab / Workshop', exam: 'low' },
          { name: 'HVAC & Thermal Systems', type: 'niche', env: 'Field / Office', exam: 'low' },
          { name: 'Supply Chain Engineering', type: 'niche', env: 'Urban Office / Plant', exam: 'low' }
        ]
      },
      {
        name: 'Mobility & Transit',
        sectors: [
          { name: 'Automobile Engineering', type: 'core', env: 'Factory / R&D Lab', exam: 'low' },
          { name: 'Aerospace Engineering (Aviation)', type: 'core', env: 'R&D Lab / Hangar', exam: 'med' },
          { name: 'Railway Sector', type: 'core', env: 'Field / Office', exam: 'high' },
          { name: 'Marine Engineering', type: 'core', env: 'Remote / At Sea', exam: 'med' },
          { name: 'Electric Vehicles (EV) & Battery Tech', type: 'niche', env: 'Lab / Plant', exam: 'low' },
          { name: 'Autonomous Drones & UAVs', type: 'niche', env: 'Lab / Field', exam: 'low' },
          { name: 'SpaceTech & Propulsion', type: 'niche', env: 'R&D Lab / Cleanroom', exam: 'med' },
          { name: 'Naval Architecture', type: 'niche', env: 'Shipyard / Office', exam: 'med' }
        ]
      },
      {
        name: 'Built Environment & Trades',
        sectors: [
          { name: 'Civil Engineering', type: 'core', env: 'Outdoor / Site', exam: 'med' },
          { name: 'Architecture', type: 'core', env: 'Studio / Site', exam: 'med' },
          { name: 'Plumbing Industry', type: 'core', env: 'Field / Trade', exam: 'low' },
          { name: 'Urban Planning & Smart Cities', type: 'niche', env: 'Urban Office', exam: 'med' },
          { name: 'Structural Engineering', type: 'niche', env: 'Office / Site', exam: 'med' },
          { name: 'Interior Design', type: 'niche', env: 'Studio / Site', exam: 'low' },
          { name: 'Green Building & Construction Tech', type: 'niche', env: 'Office / Site', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'C',
    name: 'Life Sciences, Healthcare & Earth Sciences',
    short: 'Life & Earth Sciences',
    color: '#047857',
    desc: 'Clinical healthcare, biomedical devices, pure sciences, climate systems, and geological exploration.',
    subcategories: [
      {
        name: 'Healthcare & MedTech',
        sectors: [
          { name: 'Medical Sector', type: 'core', env: 'Hospital / Clinic', exam: 'high' },
          { name: 'Medical Electronics', type: 'core', env: 'Lab / Hospital', exam: 'low' },
          { name: 'Bio Technology', type: 'core', env: 'Lab / Cleanroom', exam: 'med' },
          { name: 'Pharmaceuticals & Drug Discovery', type: 'niche', env: 'Lab / Cleanroom', exam: 'med' },
          { name: 'Genomics & Bioinformatics', type: 'niche', env: 'Lab / Office', exam: 'med' },
          { name: 'Telemedicine & HealthTech', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Clinical Diagnostics', type: 'niche', env: 'Lab / Hospital', exam: 'med' }
        ]
      },
      {
        name: 'Pure & Applied Sciences',
        sectors: [
          { name: 'Physics', type: 'core', env: 'Lab / Academia', exam: 'high' },
          { name: 'Mathematics', type: 'core', env: 'Office / Academia', exam: 'high' },
          { name: 'Environmental Science', type: 'core', env: 'Field / Lab', exam: 'med' },
          { name: 'Nanotechnology', type: 'niche', env: 'Lab / Cleanroom', exam: 'high' },
          { name: 'Climatology & Carbon Capture', type: 'niche', env: 'Lab / Field', exam: 'med' },
          { name: 'Renewable Energy Systems', type: 'niche', env: 'Field / Office', exam: 'low' },
          { name: 'Actuarial Science', type: 'niche', env: 'Urban Office', exam: 'high' }
        ]
      },
      {
        name: 'Earth, Resources & Heritage',
        sectors: [
          { name: 'Geology Department', type: 'core', env: 'Remote / Outdoor', exam: 'high' },
          { name: 'Mining Engineering', type: 'core', env: 'Remote / Outdoor', exam: 'med' },
          { name: 'Petroleum Engineering', type: 'core', env: 'Remote / Offshore', exam: 'med' },
          { name: 'Archaeological Department', type: 'core', env: 'Field / Museum', exam: 'high' },
          { name: 'Geophysics & Remote Sensing', type: 'niche', env: 'Lab / Field', exam: 'med' },
          { name: 'Seismology', type: 'niche', env: 'Lab / Field', exam: 'med' },
          { name: 'Paleontology', type: 'niche', env: 'Field / Lab', exam: 'high' },
          { name: 'Cultural Heritage Conservation', type: 'niche', env: 'Field / Studio', exam: 'med' }
        ]
      }
    ]
  },
  {
    id: 'D',
    name: 'Materials, Chemical & Process Manufacturing',
    short: 'Materials & Chemical',
    color: '#6D28D9',
    desc: 'Industrial chemical formulation, polymer engineering, metallurgy, specialty coatings, and textile science.',
    subcategories: [
      {
        name: 'Chemicals & Polymers',
        sectors: [
          { name: 'Chemical Engineering', type: 'core', env: 'Factory / Plant', exam: 'med' },
          { name: 'Chemical and Alcohol Technology', type: 'core', env: 'Plant / Lab', exam: 'low' },
          { name: 'Plastic Technology', type: 'core', env: 'Factory / Lab', exam: 'low' },
          { name: 'Paint Industry', type: 'core', env: 'Factory / Lab', exam: 'low' },
          { name: 'Oil Technology', type: 'core', env: 'Plant / Lab', exam: 'low' },
          { name: 'Petrochemicals', type: 'niche', env: 'Plant / Refinery', exam: 'med' },
          { name: 'Agrochemicals & Fertilizers', type: 'niche', env: 'Plant / Lab', exam: 'low' },
          { name: 'Specialty Coatings & Adhesives', type: 'niche', env: 'Lab / Plant', exam: 'low' },
          { name: 'Bio-Polymers & Packaging', type: 'niche', env: 'Lab / Factory', exam: 'low' }
        ]
      },
      {
        name: 'Metallurgy & Textiles',
        sectors: [
          { name: 'Material Engineering', type: 'core', env: 'Lab / Plant', exam: 'med' },
          { name: 'Metallurgical Engineering', type: 'core', env: 'Factory / Plant', exam: 'med' },
          { name: 'Textile Engineering', type: 'core', env: 'Factory / Studio', exam: 'low' },
          { name: 'Leather Technology', type: 'core', env: 'Factory / Workshop', exam: 'low' },
          { name: 'Ceramics & Composites', type: 'niche', env: 'Lab / Plant', exam: 'low' },
          { name: 'Technical Textiles & Smart Fabrics', type: 'niche', env: 'Lab / Studio', exam: 'low' },
          { name: 'Footwear Technology', type: 'niche', env: 'Factory / Studio', exam: 'low' },
          { name: 'Foundry & Casting', type: 'niche', env: 'Factory / Plant', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'E',
    name: 'Finance, Investing & Trading',
    short: 'Finance & Trading',
    color: '#3730A3',
    desc: 'Banking, quantitative finance, financial technology, investing, trading, and careers across the stock market.',
    subcategories: [
      {
        name: 'Banking, Quant & FinTech',
        sectors: [
          { name: 'Finance Sector (Quant, etc.)', type: 'core', env: 'Urban Office', exam: 'med' },
          { name: 'FinTech', type: 'core', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Banking Sector', type: 'core', env: 'Urban Office', exam: 'high' },
          { name: 'Insurance & InsurTech', type: 'niche', env: 'Urban Office', exam: 'med' },
          { name: 'Wealth & Asset Management', type: 'niche', env: 'Urban Office', exam: 'med' },
          { name: 'Venture Capital & Private Equity', type: 'niche', env: 'Urban Office', exam: 'low' },
          { name: 'RegTech', type: 'niche', env: 'Urban Office / Remote', exam: 'low' }
        ]
      },
      {
        name: 'Investing',
        sectors: [
          { name: 'Investing', type: 'core', env: 'Urban Office / Remote', exam: 'med' },
          { name: 'Equity & Value Investing', type: 'niche', env: 'Urban Office / Remote', exam: 'med' },
          { name: 'Mutual Funds & Index Investing', type: 'niche', env: 'Urban Office / Remote', exam: 'med' },
          { name: 'Real Estate & REITs', type: 'niche', env: 'Urban Office / Field', exam: 'low' },
          { name: 'Angel Investing & Private Markets', type: 'niche', env: 'Urban Office', exam: 'low' }
        ]
      },
      {
        name: 'Trading',
        sectors: [
          { name: 'Stock Trading', type: 'core', env: 'Trading Desk / Remote', exam: 'med' },
          { name: 'Crypto Trading', type: 'niche', env: 'Remote / Trading Desk', exam: 'low' },
          { name: 'Forex Trading', type: 'niche', env: 'Trading Desk / Global', exam: 'med' }
        ]
      },
      {
        name: 'Stock Market',
        sectors: [
          { name: 'Stock Market Overview', type: 'core', env: 'Guide / Start here', exam: 'low' },
          { name: 'Equity Research Analyst', type: 'core', env: 'Brokerage / Fund Office', exam: 'med' },
          { name: 'Quant Trading & Research', type: 'niche', env: 'Trading Firm / Remote', exam: 'med' },
          { name: 'Trading Desk Roles', type: 'core', env: 'Trading Desk', exam: 'med' },
          { name: 'Market Data & Business Analysis', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Portfolio, Fund & Advice Roles', type: 'core', env: 'Urban Office / Client-Facing', exam: 'med' },
          { name: 'Investment Banking & Corporate Finance', type: 'niche', env: 'Urban Office', exam: 'med' },
          { name: 'Market Risk, Compliance & Operations', type: 'niche', env: 'Urban Office', exam: 'low' },
          { name: 'Sales, Broking & Client Roles', type: 'niche', env: 'Branch / Sales Desk', exam: 'low' },
          { name: 'Stock Market Courses & Routes', type: 'niche', env: 'Guide', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'F',
    name: 'Creative Arts, Media, Fashion & Lifestyle',
    short: 'Creative & Lifestyle',
    color: '#BE185D',
    desc: 'Film, animation, music, interactive gaming, apparel design, luxury goods, wellness, and live events.',
    subcategories: [
      {
        name: 'Film, Music & Digital Media',
        sectors: [
          { name: 'Film Industry', type: 'core', env: 'Studio / On-Set', exam: 'low' },
          { name: 'Animation Industry', type: 'core', env: 'Studio / Remote', exam: 'low' },
          { name: 'Music Industry', type: 'core', env: 'Studio / Live Stage', exam: 'low' },
          { name: 'Fine Arts', type: 'core', env: 'Studio', exam: 'low' },
          { name: 'Gaming & Esports', type: 'niche', env: 'Studio / Remote', exam: 'low' },
          { name: 'VFX & Post-Production', type: 'niche', env: 'Studio / Remote', exam: 'low' },
          { name: 'Sound Engineering & Acoustics', type: 'niche', env: 'Studio / Live', exam: 'low' },
          { name: 'UI/UX & Graphic Design', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'OTT & Creator Economy', type: 'niche', env: 'Studio / Remote', exam: 'low' }
        ]
      },
      {
        name: 'Fashion, Luxury & Beauty',
        sectors: [
          { name: 'Fashion Sector (Clothing & Design)', type: 'core', env: 'Studio / Retail', exam: 'low' },
          { name: 'Beauty and Cosmetics Industry', type: 'core', env: 'Studio / Lab', exam: 'low' },
          { name: 'Ornaments (Gems and Jewellery)', type: 'core', env: 'Studio / Workshop', exam: 'low' },
          { name: 'Luxury Retail', type: 'niche', env: 'Urban Retail / Office', exam: 'low' },
          { name: 'Gemology & Watchmaking', type: 'niche', env: 'Workshop / Lab', exam: 'low' },
          { name: 'Perfumery & Fragrance Tech', type: 'niche', env: 'Lab / Studio', exam: 'low' },
          { name: 'Sustainable & Slow Fashion', type: 'niche', env: 'Studio / Workshop', exam: 'low' }
        ]
      },
      {
        name: 'Fitness, Wellness & Events',
        sectors: [
          { name: 'Gym Industry', type: 'core', env: 'Fitness Studio', exam: 'low' },
          { name: 'Event Organizers', type: 'core', env: 'Field / Venue', exam: 'low' },
          { name: 'Sports Science & Athletics', type: 'niche', env: 'Field / Lab', exam: 'low' },
          { name: 'Mental Health & Mindfulness', type: 'niche', env: 'Clinic / Remote', exam: 'med' },
          { name: 'Nutrition & Dietetics', type: 'niche', env: 'Clinic / Remote', exam: 'med' },
          { name: 'MICE & Wedding Planning', type: 'niche', env: 'Venue / Travel', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'G',
    name: 'Agriculture, Food & Hospitality',
    short: 'Agri, Food & Hospitality',
    color: '#15803D',
    desc: 'Modern cultivation, dairy & aquaculture production, food science, culinary arts, and hospitality management.',
    subcategories: [
      {
        name: 'AgriTech, Dairy & Aqua',
        sectors: [
          { name: 'Agriculture Sector', type: 'core', env: 'Outdoor / Farm', exam: 'med' },
          { name: 'Dairy Industry', type: 'core', env: 'Plant / Farm', exam: 'low' },
          { name: 'Aqua Industry', type: 'core', env: 'Field / Coastal', exam: 'low' },
          { name: 'Precision Farming & AgriTech', type: 'niche', env: 'Field / Office', exam: 'low' },
          { name: 'Horticulture & Floriculture', type: 'niche', env: 'Outdoor / Greenhouse', exam: 'low' },
          { name: 'Forestry & Sericulture', type: 'niche', env: 'Outdoor / Field', exam: 'high' },
          { name: 'Veterinary Science & Poultry', type: 'niche', env: 'Clinic / Farm', exam: 'high' }
        ]
      },
      {
        name: 'Food Processing & Hospitality',
        sectors: [
          { name: 'Food Industry', type: 'core', env: 'Plant / Kitchen', exam: 'low' },
          { name: 'Hotel Management', type: 'core', env: 'Hotel / Hospitality', exam: 'low' },
          { name: 'Food Technology & Nutraceuticals', type: 'niche', env: 'Lab / Plant', exam: 'med' },
          { name: 'Culinary Arts & Cloud Kitchens', type: 'niche', env: 'Commercial Kitchen', exam: 'low' },
          { name: 'Travel & Eco-Tourism', type: 'niche', env: 'Field / Office', exam: 'low' },
          { name: 'Cold-Chain Logistics', type: 'niche', env: 'Warehouse / Office', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'H',
    name: 'Education, Public Policy & Government Services',
    short: 'Education & Govt',
    color: '#B91C1C',
    desc: 'Academic institutions, EdTech platforms, competitive civil service examinations, defense, and public policy.',
    subcategories: [
      {
        name: 'Education & Test Prep',
        sectors: [
          { name: 'Education Sector', type: 'core', env: 'Campus / Remote', exam: 'med' },
          { name: 'Competitive Exams (All Streams)', type: 'core', env: 'Study / Exam Track', exam: 'high' },
          { name: 'EdTech & LMS Platforms', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Skill Development & Vocational Training', type: 'niche', env: 'Campus / Workshop', exam: 'low' },
          { name: 'Academic Research & Publishing', type: 'niche', env: 'Campus / Lab', exam: 'high' },
          { name: 'K-12 & Higher Ed Leadership', type: 'niche', env: 'Campus / Office', exam: 'med' }
        ]
      },
      {
        name: 'Government & Civic Sector',
        sectors: [
          { name: 'Employment in Government Sector', type: 'core', env: 'Govt Office / Field', exam: 'high' },
          { name: 'Civil Services & Public Administration', type: 'niche', env: 'Govt Office / District', exam: 'high' },
          { name: 'Defense & Paramilitary', type: 'niche', env: 'Field / Base', exam: 'high' },
          { name: 'Public Policy & Think Tanks', type: 'niche', env: 'Urban Office', exam: 'med' },
          { name: 'Non-Profit & Social Impact (NGOs)', type: 'niche', env: 'Field / Office', exam: 'low' }
        ]
      }
    ]
  }
];

export const DEEP_DIVE_OVERRIDES: Record<string, SectorDeepDiveData> = {
  'VLSI & Semiconductor Design': {
    subfields: ['RTL Digital Design (Verilog/SystemVerilog)', 'Design Verification (UVM)', 'Physical Design & Timing Closure', 'Analog & Mixed-Signal Layout', 'DFT (Design for Testability)'],
    paths: {
      jobs: 'ASIC Design Engineer, Verification Engineer, Physical Design Lead at fabless chip companies (Qualcomm, NVIDIA, AMD, Intel, Texas Instruments).',
      startup: 'Chiplet IP cores, open-source RISC-V verification tools, or semiconductor design services boutique.',
      abroad: 'High global demand in Taiwan (TSMC ecosystem), USA (Silicon Valley/Austin), Germany, and Japan.'
    },
    privateTrack: {
      roles: 'RTL Engineer, DV Engineer, STA Engineer',
      skills: 'Verilog, SystemVerilog, UVM, CMOS fundamentals, Linux scripting (Tcl/Python), Synopsys/Cadence EDA tools.',
      proof: 'Build a 32-bit RISC-V processor core on FPGA, verify it with UVM testbenches, and publish waveforms on GitHub.'
    },
    govtTrack: {
      exams: 'GATE (EC/EE) for PSU recruitment, ISRO ICRB, DRDO Scientist B, MeitY Chips-to-Startup (C2S) fellowships.',
      syllabus: 'Digital Circuits, Analog Electronics, Network Theory, Signals & Systems, Electronic Devices (EDC).',
      deadlines: 'GATE Registration: Aug–Sep | Exam: Feb | ISRO/DRDO notifications: Rolling Q2–Q4.'
    },
    quotes: [
      { text: 'Most ECE students think software is the only high-paying route. A strong SystemVerilog + UVM portfolio puts you in core silicon roles with unmatched stability.' },
      { text: 'Focus on digital timing fundamentals first—setup/hold violations matter far more in interviews than memorizing tool GUIs.' }
    ]
  },
  'Electronics & Communication (ECE)': {
    subfields: ['Analog & Mixed-Signal IC Design', 'Digital RTL & FPGA Prototyping', 'Embedded Firmware & RTOS', 'Multi-Layer KiCad/Altium PCB Design', 'DSP, Telecom & PSU R&D Systems'],
    paths: {
      jobs: 'Hardware/PCB Designer, Embedded ECU Engineer, VLSI RTL/DV Engineer, and Signal Processing Engineer at Bosch, Qualcomm, TI, BEL, and ISRO.',
      startup: 'Independent OEM hardware design house, specialized PCB/firmware consultancy, or India Semiconductor Mission DLI IP/product venture.',
      abroad: 'Strong Washington Accord / NBA-accredited migration to Germany, USA, Netherlands (ASML/NXP), Singapore, and Taiwan.'
    },
    privateTrack: {
      roles: 'Analog Design Engineer, Embedded Firmware Engineer, Hardware PCB Engineer, VLSI Engineer',
      skills: 'C/Embedded C, Verilog/FPGA, SPICE circuit simulation, KiCad/Altium multi-layer layout, oscilloscope & logic-analyzer bring-up.',
      proof: '4-layer custom KiCad STM32 sensor/actuator PCB with oscilloscope bring-up capture and bare-metal C/RTOS firmware repo.'
    },
    govtTrack: {
      exams: 'GATE (EC) for BEL, PGCIL, NTPC, IOCL PSUs; ISRO ICRB Scientist "SC"; DRDO RAC Scientist "B"; UPSC ESE (IES).',
      syllabus: 'Engineering Math, Signals & Systems, Electronic Devices, Analog & Digital Circuits, Control Systems, Communications & EMFT.',
      deadlines: 'GATE EC: Aug–Sep reg / Feb exam | UPSC ESE: Sep reg / Feb Prelims | ISRO/DRDO notifications: Rolling.'
    },
    quotes: [
      { text: 'Separate base cash from 4-year RSU stock grants when comparing product MNC offers against fixed ISRO Level 10 or PSU packages.' },
      { text: 'Compare private VLSI/Embedded bootcamps against subsidised IIT M.Tech (GATE ₹12,400/mo stipend) and C-DAC PG-DVLSI/DESD (~₹1.17L via C-CAT).' }
    ]
  },
  'Electrical & Electronics (EEE)': {
    subfields: ['Power Electronics & SiC/GaN Inverters', 'EV Powertrains, Motor Drives & BMS', 'High-Voltage Grid Protection & ETAP Studies', 'Industrial Switchgear, UPS & Data-Centre Power', 'BESS & Solar Microgrid Control'],
    paths: {
      jobs: 'Power Electronics Engineer, Protection & Grid Design Engineer, BMS Hardware Engineer, and PSU Executive Trainee at ABB, Siemens, Schneider, Ather, PGCIL, NTPC.',
      startup: 'CEA/State-licensed Class-A HT Electrical & Solar EPC Contractor, or custom EV motor-controller/BMS testbench venture.',
      abroad: 'High global demand across Europe (renewables/grid), Middle East (HVAC/EPC megaprojects), USA, and Australia.'
    },
    privateTrack: {
      roles: 'EV Power Electronics Engineer, Grid Protection/ETAP Engineer, Switchgear R&D Engineer, BMS Hardware Lead',
      skills: 'MATLAB/Simulink, PLECS/PSIM switching simulation, ETAP/DIgSILENT load-flow & relay coordination, TI C2000 DSP FOC control, AIS-156 / CEA safety norms.',
      proof: 'Closed-loop FOC motor inverter or buck-boost converter simulation in PLECS/Simulink paired with an isolated gate-driver hardware prototype.'
    },
    govtTrack: {
      exams: 'GATE (EE) for PGCIL, NTPC, IOCL, BHEL, NHPC; UPSC ESE (Electrical); State DISCOM/TRANSCO AE; ISRO/BARC OCES.',
      syllabus: 'Electric Circuits, Electromagnetic Fields, Signals & Systems, Electrical Machines, Power Systems, Control Systems, Power Electronics.',
      deadlines: 'GATE EE: Feb exam | UPSC ESE: Feb Prelims | PSU/State AE notifications: Rolling year-round.'
    },
    quotes: [
      { text: 'EEE has a steep pay split: private maintenance shifts start conservatively, while SiC/BMS EV R&D and GATE EE Maharatna PSUs command top-decile compensation.' }
    ]
  },
  'Electronics & Telecommunication (ETE)': {
    subfields: ['5G/6G RAN & Core Packet Engineering', 'Optical Fibre DWDM & Transport Networks', 'BGP/MPLS Carrier IP Routing', 'Modem L1/L2 Protocol C/C++ Firmware', 'Enterprise Private-5G & Wi-Fi 6/7'],
    paths: {
      jobs: 'Carrier Core Network Engineer, 5G/OpenRAN C++ R&D Engineer, Optical Transport Architect, and Telecom Group-A Officer at Jio, Airtel, Nokia, Ericsson, Cisco, Tejas, C-DOT.',
      startup: 'Enterprise Private-5G/DAS wireless consultancy, DoT MTCTE regulatory pre-compliance lab, or SD-WAN Managed Service Provider.',
      abroad: 'Strong mobility across US, Europe (Sweden/Finland/Germany), Singapore, and Middle East Tier-1 telco carriers.'
    },
    privateTrack: {
      roles: '5G L1/L2 C++ Engineer, Core IP/BGP Architect, Optical DWDM Engineer, OpenRAN Protocol Developer',
      skills: 'C/C++ Linux multithreading, DPDK, 3GPP NR PHY/MAC specs, BGP/MPLS/EVPN, Wireshark packet triage, Python/Ansible network automation.',
      proof: 'OpenAirInterface/srsRAN local 5G gNB-to-UE packet-capture breakdown or automated BGP/EVPN Containerlab topology with Python validation.'
    },
    govtTrack: {
      exams: 'UPSC ESE Electronics & Telecom (ITS/IRSSE), GATE (EC) for C-DOT / BSNL JTO / BEL / AAI ATC, DoT Technical Cadres.',
      syllabus: 'Signals & Systems, Analog & Digital Communications, Information Theory, Control Systems, Electromagnetic Theory, Microprocessors & Networks.',
      deadlines: 'GATE EC: Feb | UPSC ESE: Sep reg / Feb exam | C-DOT & AAI Junior Executive ATC: Rolling annual windows.'
    },
    quotes: [
      { text: 'Avoid dead-end 12-hour L1 NOC ticket-forwarding shifts; build real BGP/MPLS automation or C++ 3GPP RAN skills to enter core telecom R&D.' }
    ]
  },
  'Electronics & Instrumentation (EIE)': {
    subfields: ['DCS / PLC / SCADA Process Automation', 'Hydrocarbon & Pharma Field Instrumentation', 'Safety Instrumented Systems (SIS / TUV SIL)', 'HART / Fieldbus / OPC-UA Industrial Networks', 'ISO/IEC 17025 Metrology & Calibration'],
    paths: {
      jobs: 'Instrumentation & Control Engineer, DCS/ESD Logic Lead, EPC Detail Engineer, and PSU Officer at Yokogawa, Honeywell, Emerson, L&T, Technip, IOCL, ONGC.',
      startup: 'PLC/SCADA control-panel System Integration House or NABL ISO/IEC 17025 industrial calibration & PESO validation service.',
      abroad: 'Unmatched exportability to GCC Oil & Gas (Aramco, ADNOC, QatarEnergy), European pharma, and North American process plants.'
    },
    privateTrack: {
      roles: 'DCS/ESD Automation Engineer, EPC Instrument Datasheet Specialist, PLC/SCADA Developer, TUV Functional Safety Engineer',
      skills: 'PID loop tuning, P&ID/ISA-5.1 loop drawings, IEC 61131-3 PLC Ladder/ST, Yokogawa/Honeywell DCS, 4–20mA/HART loops, IEC 61511 SIL concepts.',
      proof: 'Complete P&ID + instrument index datasheet package alongside an OpenPLC/Codesys + Ignition SCADA tank-level PID simulation.'
    },
    govtTrack: {
      exams: 'GATE (IN - Instrumentation) for IOCL, ONGC, BPCL, HPCL, GAIL, EIL, NPCIL, BARC OCES; State Pollution & Boiler/Calibration Boards.',
      syllabus: 'Electricity & Magnetism, Electrical/Electronic Measurements, Transducers, Analog & Digital Electronics, Control Systems, Process Control & Optical Instruments.',
      deadlines: 'GATE IN: Aug–Sep reg / Feb exam | PSU shortlisting via GATE IN: Mar–Jun annually.'
    },
    quotes: [
      { text: 'GATE IN has far higher selection odds per applicant than crowded GATE EC/CS papers while feeding directly into top Maharatna Oil & Gas PSUs.' }
    ]
  },
  'Embedded Systems': {
    subfields: ['Bare-Metal MCU & RTOS Firmware (C/C++/Rust)', 'Embedded Linux Kernel, Device Trees & Yocto BSP', 'Automotive ECU, CAN-FD & AUTOSAR Stack', 'Hardware-in-the-Loop (HIL) & Board Bring-Up', 'Bootloader, OTA & Cryptography Security'],
    paths: {
      jobs: 'Firmware Engineer, Embedded Linux/Yocto Developer, AUTOSAR/BMS Software Engineer at Qualcomm, TI, Bosch, KPIT, Tata Elxsi, Samsung R&D, and EV OEMs.',
      startup: 'Embedded Firmware & BSP Consultancy Boutique, custom Yocto Linux/STM32 product house, or industrial HIL test automation.',
      abroad: 'High demand in Germany/DACH (automotive/industrial), USA (Silicon Valley/Detroit), Japan, and UK.'
    },
    privateTrack: {
      roles: 'Bare-Metal/RTOS Firmware Engineer, Embedded Linux BSP Dev, Automotive AUTOSAR/HIL Engineer',
      skills: 'Deep C pointers/volatile/linker scripts, ARM Cortex-M, FreeRTOS/Zephyr, Yocto/Device Trees, SPI/I2C/UART/CAN-FD, logic-analyzer debugging.',
      proof: 'Custom non-blocking DMA SPI/I2C driver in C without Arduino wrappers, plus a logic-analyzer trace and custom Yocto Linux image build.'
    },
    govtTrack: {
      exams: 'C-DAC C-CAT (PG-DESD ₹1.17L flagship 24-week diploma), GATE (EC/CS) for IIT M.Tech / DRDO / ISRO / BEL.',
      syllabus: 'Low-level C & Embedded Architecture, Operating Systems & RTOS, Microcontrollers, Embedded Linux Internals, Real-Time Buses.',
      deadlines: 'C-DAC C-CAT: Held twice yearly (Jan & Jul for Feb/Aug batches) | GATE: Feb.'
    },
    quotes: [
      { text: 'Do not confuse hobby Arduino sketches with production firmware; employers test C pointers, memory maps, ISRs, and real peripheral datasheets.' }
    ]
  },
  'Internet of Things (IoT)': {
    subfields: ['Ultra-Low-Power BLE / Matter / Thread Nodes', 'Industrial IIoT Gateways (Modbus / OPC-UA / MQTT)', 'LoRaWAN 865–868 MHz (GSR 853(E)) Deployments', 'TinyML & Edge AIoT Gateways', 'BIS CRS & WPC ETA Hardware Certification'],
    paths: {
      jobs: 'IoT Firmware Engineer, Industrial IIoT Architect, Wireless Stack Engineer at Nordic/Silicon Labs/Qualcomm ecosystems, Havells, Siemens, and smart-energy OEMs.',
      startup: 'Industrial IIoT predictive-maintenance retrofit SaaS, Cold-Chain telemetry fleet, or BIS/WPC pre-compliant wireless module OEM.',
      abroad: 'Global smart-building, precision-ag, and industrial automation hubs across Europe, Singapore, USA, and Nordics.'
    },
    privateTrack: {
      roles: 'Low-Power IoT Node Engineer, IIoT Edge/MQTT Architect, Matter/BLE Firmware Specialist',
      skills: 'Low-power C/Zephyr sleep states, nRF52/ESP32-C6, BLE GATT/LoRaWAN/MQTT/Modbus-RTU, mTLS device security, Linux Edge gateways, WPC GSR 853(E) norms.',
      proof: 'End-to-end battery-profiled BLE/LoRa sensor node streaming authenticated mTLS MQTT payloads through an edge gateway with local outage buffering.'
    },
    govtTrack: {
      exams: 'C-DAC C-CAT (PG-DIoT / PG-DESD), MeitY Smart City & C2S fellowships, GATE (EC/CS/IN) for C-DAC / NIELIT / IIT Edge-IoT research.',
      syllabus: 'Embedded C & Sensors, Wireless Stacks (BLE/Thread/LoRa 865–868 MHz), Cloud Telemetry & Edge Security, Industrial Protocols.',
      deadlines: 'C-DAC C-CAT: Jan & Jul cycles | WPC ETA & BIS CRS registration: Rolling prior to commercial launch.'
    },
    quotes: [
      { text: 'Always verify India’s legal 865–868 MHz ISM band (GSR 853(E)) for LoRa deployments and separate hobby cloud dashboards from real low-power firmware.' }
    ]
  },
  'RF & Satellite Comms': {
    subfields: ['Antenna & Phased-Array EM Simulation (HFSS/CST)', 'MMIC / GaN PA & CMOS RFIC Design', 'LEO SatCom Payloads, Link Budgets & Ground Stations', 'Radar, EW & High-Speed Signal Integrity', 'WPC / ITU Spectrum & IN-SPACe Authorization'],
    paths: {
      jobs: 'Antenna/EM Designer, RFIC/MMIC Engineer, SatCom Payload Engineer, ISRO Scientist "SC" at ISRO, DRDO, BEL, Pixxel, Dhruva Space, Qualcomm, Qorvo, Keysight.',
      startup: 'Custom GNSS/drone/IoT antenna & EMI pre-compliance debug lab, or NewSpace RF subsystem vendor under IN-SPACe.',
      abroad: 'Elite demand in USA aerospace/semiconductor hubs, Europe (ESA ecosystem/Germany/France), UK, and Japan.'
    },
    privateTrack: {
      roles: 'Antenna Design Engineer, RF/MMIC Hardware Designer, SatCom Systems Engineer, SI/PI & EMI Compliance Lead',
      skills: 'Electromagnetics/Smith charts, Ansys HFSS/CST, Keysight ADS, VNA S11/S21 calibration, PCB controlled impedance, link-budget & noise-figure math.',
      proof: 'Full-wave HFSS microstrip patch or phased-array design fabricated on FR4/Rogers PCB with real NanoVNA/VNA measured S11 vs simulation comparison.'
    },
    govtTrack: {
      exams: 'ISRO ICRB Scientist "SC", DRDO RAC Scientist "B", GATE (EC) for IIT/IISc RF/Microwave M.Tech & BEL/HAL.',
      syllabus: 'Electromagnetic Field Theory (Maxwell, waveguides, transmission lines, antennas), Analog/RF Circuits, Communications & Microwave Engineering.',
      deadlines: 'GATE EC: Feb | ISRO ICRB & DRDO RAC: Rolling notifications.'
    },
    quotes: [
      { text: 'Never confuse field cellular drive-test technician jobs with core Antenna, MMIC, Radar, and Satellite Payload R&D engineering.' }
    ]
  },
  'Data Science': {
    subfields: ['Applied Machine Learning', 'Experimentation & Causal Inference', 'Business & Product Analytics', 'Time-Series Forecasting', 'Decision Science'],
    paths: {
      jobs: 'Data Scientist, Product Analyst, ML Scientist across tech, banking, healthcare, and e-commerce.',
      startup: 'Vertical AI analytics SaaS, automated demand forecasting for D2C/supply chains.',
      abroad: 'Strong hiring in USA, UK, Netherlands, Singapore, and Germany.'
    },
    privateTrack: {
      roles: 'Product Data Scientist, ML Engineer, Quantitative Analyst',
      skills: 'Python (Pandas, PyTorch, Scikit-Learn), SQL, Probability & Statistics, A/B Testing, Data Storytelling.',
      proof: 'End-to-end deployed ML pipeline solving a messy real-world dataset with clear business metrics.'
    },
    govtTrack: {
      exams: 'GATE (DA - Data Science & AI), Indian Statistical Service (ISS), RBI Grade B (DSIM).',
      syllabus: 'Probability & Statistics, Linear Algebra, Calculus, Database Management, Machine Learning.',
      deadlines: 'GATE DA: Feb | UPSC ISS: June | RBI DSIM: July.'
    },
    quotes: [
      { text: 'Companies rarely hire you just to call model.fit(). Your edge comes from framing ambiguous business problems into clean statistical experiments.' }
    ]
  },
  'Mathematics and Computing': {
    subfields: [
      'Quantitative Finance & Algorithmic Trading',
      'Core Software, Systems & Algorithm Engineering',
      'Actuarial Science & Insurance Mathematics',
      'Cryptography, Post-Quantum Security & Formal Verification',
      'Operations Research, ML Theory & Scientific Computing'
    ],
    paths: {
      jobs: 'Quant Researcher, Algorithm/Systems Engineer, Actuarial Analyst, Cryptographer, Operations Research Scientist, and Computational R&D Engineer.',
      startup: 'Algorithmic risk & pricing engines, post-quantum cryptography products, formal verification tools, or MILP supply-chain optimization SaaS.',
      abroad: 'Strong quantitative and systems research demand in the US (BLS projects +10% growth 2025–2035), London, Zurich, Singapore, and Hong Kong.'
    },
    privateTrack: {
      roles: 'Quant Research Analyst, C++/Systems SDE, Actuarial Trainee, Operations Research Analyst',
      skills: 'Real & Complex Analysis, Linear Algebra, Stochastic Calculus, C++/Python, Algorithms & Data Structures, MILP/Optimization, or Lean 4 formal proofs.',
      proof: 'Published pricing/simulation engine, C++ low-latency systems repository, verifiable algorithmic/Lean 4 proofs, or cleared IAI Core Principles actuarial papers.'
    },
    govtTrack: {
      exams: 'GATE (MA / CS / DA), IIT JAM (MA / MS), NBHM Doctoral/Masters Fellowships, UPSC Indian Statistical Service (ISS), RBI Grade B (DSIM), ISRO/DRDO/BARC OCES.',
      syllabus: 'Linear Algebra, Real & Complex Analysis, Probability & Statistics, Differential Equations, Algorithms, Automata & Discrete Mathematics.',
      deadlines: 'IIT JAM: Feb | GATE: Feb | ISI/CMI Entrance: May | UPSC ISS: June | IAI ACET: Rolling/Quarterly windows.'
    },
    quotes: [
      { text: 'Mathematics and Computing is not soft computer science—it trains you to design algorithms, prove guarantees, and price risk from first principles.' }
    ]
  },
  'Mechatronics': {
    subfields: ['Closed-Loop Control & Model-Based Design (MBD)', 'BLDC Servo Motors & Actuator Drives', 'Precision Electro-Mechanical Stages & Mechanisms', 'Real-Time Embedded Firmware & EtherCAT/CAN', 'Hardware-in-the-Loop (HIL) & Dyno Validation'],
    paths: {
      jobs: 'Mechatronics Systems Engineer, MBD Simulink/Controls Engineer, BLDC Firmware Engineer, and HIL Validation Lead across robotics, automotive actuators, med-devices, and semiconductor stages.',
      startup: 'Special-purpose automated QC test rigs, pneumatic-servo endurance benches, or custom FOC BLDC motor-drive and gimbal OEMs.',
      abroad: 'Germany, Japan, Switzerland, Netherlands (ASML wafer stages), USA, and South Korea.'
    },
    privateTrack: {
      roles: 'MBD Controls Engineer, BLDC/Motion Control Engineer, HIL Automation Engineer',
      skills: 'C/Embedded C, MATLAB/Simulink code-gen, PID/Kalman filters, STM32, EtherCAT/CAN, GD&T kinematics, and EMC bench testing.',
      proof: 'Closed-loop PID/FOC BLDC motor test rig or physical self-balancing electro-mechanical mechanism with real-time IMU/encoder telemetry.'
    },
    govtTrack: {
      exams: 'GATE (ME/EC/IN) for DRDO (CAIR/R&DE), ISRO Robotics & Actuators, BARC OCES.',
      syllabus: 'Control Systems, Rigid-Body Kinematics & Vibrations, Actuators & Power Electronics, Embedded Microcontrollers & Sensors.',
      deadlines: 'GATE: Feb | BARC OCES: Jan–Feb | DRDO/ISRO notifications: Rolling.'
    },
    quotes: [
      { text: 'Mechatronics pays a premium because pure software engineers freeze on bearing stiffness and EMC noise while pure mechanical grads hesitate on STM32 interrupt timing.' }
    ]
  },
  'Aqua Industry': {
    subfields: ['Recirculating Aquaculture Systems (RAS)', 'Shrimp & Finfish Hatchery Management', 'Aquafeed Nutrition & Health', 'Seafood Cold-Chain & Export'],
    paths: {
      jobs: 'Aquaculture Production Manager, Hatchery Technologist, Export Quality Auditor, Feed Formulation Specialist.',
      startup: 'IoT dissolved-oxygen & water-quality monitoring sensors for shrimp farms, sustainable RAS urban farming.',
      abroad: 'Norway (Salmon tech), Vietnam, Thailand, Ecuador, and Australia.'
    },
    privateTrack: {
      roles: 'Farm Operations Lead, Aquatic Health Specialist, Cold-Chain Export Manager',
      skills: 'Water chemistry, disease diagnostics, biosecurity protocols, supply chain compliance (HACCP/BAP).',
      proof: 'Field internship log at a coastal hatchery or water-parameter optimization case study.'
    },
    govtTrack: {
      exams: 'ICAR AIEEA (PG/PhD in Fisheries), State Fisheries Development Officer (FDO), MPEDA roles.',
      syllabus: 'Aquatic Environment Management, Fish Nutrition, Aquaculture Engineering, Pathology.',
      deadlines: 'ICAR Exam: June–July | State PSC FDO: Periodic state notifications.'
    },
    quotes: [
      { text: 'Almost nobody in urban schools hears about aquaculture, yet it is a multi-billion dollar export engine desperate for modern tech and biology talent.' }
    ]
  },
  'Investing': {
    subfields: ['Equity & Fundamental Research', 'Mutual Funds & Index Portfolio Construction', 'Real Estate & REITs Valuation', 'Angel Investing & Private Markets', 'Fixed Income & Sovereign Bonds'],
    paths: {
      jobs: 'Equity Research Analyst, Portfolio Manager, Buy-Side Investment Analyst, Fund Manager at AMCs, Family Offices, and Institutional Funds.',
      startup: 'SEBI-registered RIA/PMS boutique, thematic micro-investing app, or alternative credit & fractional REIT platform.',
      abroad: 'Global asset management hubs in New York, London, Singapore, Hong Kong, and Zurich.'
    },
    privateTrack: {
      roles: 'Buy-Side Analyst, Investment Associate, Wealth Advisor',
      skills: 'Financial Statement Modeling, DCF & Relative Valuation, Macroeconomic Analysis, Forensic Accounting, Capital Allocation.',
      proof: 'Published 15-page equity research initiation report with a transparent valuation model and audited track record.'
    },
    govtTrack: {
      exams: 'SEBI Grade A (Research/General), NISM Series XV (Research Analyst) & Series X-A/B (Investment Adviser), CFA Charter.',
      syllabus: 'Corporate Finance, Financial Reporting & Analysis, Securities Markets Regulations, Economics & Portfolio Theory.',
      deadlines: 'NISM Certifications: Rolling monthly windows | CFA Exams: Feb, May, Aug, Nov | SEBI Grade A: Annual notification.'
    },
    quotes: [
      { text: 'Great investing is 80% reading annual reports, understanding unit economics, and having the temperament to sit still while the market overreacts.' }
    ]
  },
  'Stock Trading': {
    subfields: ['Price Action & Chart Patterns', 'Swing & Positional Equity Trading', 'Intraday Trading & Market Microstructure', 'Risk Management & Position Sizing', 'Trading Psychology & Trade Journaling'],
    paths: {
      jobs: 'Equity Dealer at brokerages, Proprietary Trader at prop desks, Trading Associate at NBFCs and wealth firms, and Authorised Person roles with SEBI-registered brokers.',
      startup: 'Retail trading analytics and backtesting tools, trading education platforms, or a SEBI-registered research or advisory boutique after the required registration.',
      abroad: 'Trading desks in New York (NYSE and Nasdaq), London (LSE), Singapore (SGX), Hong Kong (HKEX), and Dubai (DIFC).'
    },
    privateTrack: {
      roles: 'Equity Dealer, Proprietary Cash & Futures Trader, Trading Associate, Order Execution Desk Analyst',
      skills: 'Market structure and order types, technical analysis, Python or Excel backtesting, position sizing, and NSE/BSE trading rules.',
      proof: 'Broker-verified trade log covering at least six months, or a backtested strategy reporting maximum drawdown, win rate and expectancy.'
    },
    govtTrack: {
      exams: 'NISM Series VII (Securities Operations & Risk Management) for dealer and sub-broker roles, and NISM Series VIII (Equity Derivatives) for F&O desk roles.',
      syllabus: 'Securities market structure, exchange and clearing mechanics, SEBI (Stock Brokers) Regulations, margin and risk rules, and derivatives pricing basics.',
      deadlines: 'NISM certification exams run on a rolling basis at test centres; check the NISM calendar for current windows.'
    },
    quotes: [
      { text: 'New traders chase returns; professionals first ask how much they can lose and whether the setup repeats often enough to matter.' }
    ]
  },
  'Crypto Trading': {
    subfields: ['Spot Trading & Market Structure', 'Crypto Derivatives & Perpetuals Risk', 'On-Chain Analytics & Tokenomics', 'Custody, Wallet Security & Fraud Prevention', 'Tax, AML & Compliance Basics'],
    paths: {
      jobs: 'Trader at exchanges and market-making firms, On-Chain Analyst at digital-asset funds, and AML/KYC analyst roles at FIU-IND registered VDA service providers.',
      startup: 'Portfolio-tracking and analytics tools, trading education, or liquidity and market-making services for a registered platform, subject to applicable law.',
      abroad: 'Digital-asset hubs in Dubai (VARA-regulated), Singapore (MAS-regulated), Hong Kong (SFC-licensed platforms), and Zug, Switzerland.'
    },
    privateTrack: {
      roles: 'Market Maker, Crypto Research Analyst, Digital-Asset Desk Trader, On-Chain Data Analyst',
      skills: 'Order-book and liquidity analysis, funding-rate and basis dynamics, on-chain metrics, self-custody security practice, and volatility-adjusted position sizing.',
      proof: 'Risk-managed trade journal or public on-chain research with reproducible data, a clear methodology and disclosed limitations.'
    },
    govtTrack: {
      exams: 'No dedicated trading licence exists in India yet. Relevant credentials are FIU-IND AML/KYC compliance training, crypto tax practice through a Chartered Accountant route, and recognised blockchain certifications.',
      syllabus: 'Virtual Digital Asset tax rules under the Income-tax Act, 2025 (30% tax on gains, 1% TDS), PMLA and FIU-IND obligations for VDA service providers, and fraud-awareness fundamentals.',
      deadlines: 'Policy is still evolving. Track FIU-IND notices, RBI statements and Income Tax Department updates before committing to a path.'
    },
    quotes: [
      { text: 'Crypto rewards discipline and punishes leverage. Most losses come from position size and custody mistakes, not from the chart.' }
    ]
  },
  'Forex Trading': {
    subfields: ['Currency Pairs & Macro Drivers', 'Price Action & Technical Analysis', 'Currency Derivatives on NSE/BSE (INR Pairs)', 'Hedging with Forwards & Options', 'Central Bank Policy & Economic Calendars'],
    paths: {
      jobs: 'Treasury Dealer at RBI-authorised Authorised Dealer banks, FX Sales Trader at banks and brokerages, and Currency Derivatives Trader on Indian exchanges.',
      startup: 'FX analytics and research tools, risk-analytics software for importers and exporters, or an advisory service that operates within RBI and SEBI rules.',
      abroad: 'London (the largest FX market), New York, Singapore, Zurich, and Tokyo.'
    },
    privateTrack: {
      roles: 'Treasury Dealer, FX Sales Trader, Currency Derivatives Trader, Corporate Hedging Advisor',
      skills: 'Interest-rate differentials and macro drivers, spot, forward and futures market structure, hedging with forwards and options, leverage discipline, and FEMA rules on offshore FX trading for Indian residents.',
      proof: 'Verified trading record on a regulated platform, or a documented hedging case study for an import or export business.'
    },
    govtTrack: {
      exams: 'NISM Series I (Currency Derivatives) for trading and brokerage roles, NISM Series VIII (Equity Derivatives) for overlapping derivatives roles, and RBI Authorised Dealer requirements for banking roles.',
      syllabus: 'Currency derivatives contracts on NSE and BSE, FEMA and RBI foreign-exchange regulations, margin and settlement rules, and hedging basics.',
      deadlines: 'NISM Series I exams run on a rolling basis at test centres; RBI and bank hiring follow their own notifications.'
    },
    quotes: [
      { text: 'Currency markets move on policy expectations. Traders who study central bank language and hedge their exposure last longer than those who chase every move.' }
    ]
  },
  'Fashion Sector (Clothing & Design)': {
    subfields: [
      'Apparel & Knitwear Design',
      'Textile Surface & Print Development',
      'Pattern Engineering & Garment Tech',
      'Fashion Merchandising & Buying',
      'CLO 3D / Browzwear Digital Sampling',
      'Brand Styling & Visual Editorial'
    ],
    paths: {
      jobs: 'Assistant Fashion Designer, Merchandiser, Pattern Engineer, Textile Technologist, Retail Buyer, and Quality Assurance Lead across apparel brands and export houses.',
      startup: 'D2C apparel labels, made-to-order artisanal studios, sustainable fabric sourcing ventures, or 3D virtual sampling consultancies.',
      abroad: 'Garment design, luxury retail, and supply-chain centres in the US, UK, France, Italy, Canada, and Australia.'
    },
    privateTrack: {
      roles: 'Apparel Designer, Production Merchandiser, Technical Pattern Maker, Digital 3D Sampling Specialist',
      skills: 'Draping, flat pattern drafting, fabric GSM & costing, Adobe Illustrator tech packs, CLO 3D, and factory production calendars.',
      proof: 'End-to-end collection portfolio featuring moodboards, tech packs, graded garment fit samples, and BOM costing sheets.'
    },
    govtTrack: {
      exams: 'NIFT Entrance Exam (GAT + CAT), NID DAT, IIT UCEED/CEED, FDDI AIST, and CUET (Design/Textile pathways).',
      syllabus: 'Creative drawing & proportion, material sensitivity, textile science fundamentals, spatial visualisation, and analytical aptitude.',
      deadlines: 'NIFT / NID / UCEED cycles typically run Nov–Feb with studio rounds in spring; check official institute portals.'
    },
    quotes: [
      { text: 'Good fashion portfolios prove you understand fit, fabric behaviour, and factory costing—not just surface illustration.' }
    ]
  },
  'Fine Arts': {
    subfields: [
      'Studio Painting & Drawing',
      'Sculpture & Public Installation',
      'Printmaking & Ceramic Art',
      'Gallery & Museum Curation',
      'Art Restoration & Conservation',
      'Illustration & Visual Arts Education'
    ],
    paths: {
      jobs: 'Practising Studio Artist, Gallery/Museum Curator, Art Conservator, Exhibition Designer, Art Educator, and Institutional Archivist.',
      startup: 'Independent print/sculpture studio, commissioned architectural artwork practice, or heritage conservation consultancy.',
      abroad: 'Museum conservation labs, public residencies, and gallery ecosystems across the UK, Europe, North America, and Australia.'
    },
    privateTrack: {
      roles: 'Studio Artist, Curatorial Associate, Conservation Technician, Art Educator, Concept Illustrator',
      skills: 'Figure/observational drawing, material chemistry & archival framing, exhibition writing, provenance documentation, and contract pricing.',
      proof: 'Curated exhibition portfolio with high-resolution documentation, medium/dimension provenance, and a sharp artist statement.'
    },
    govtTrack: {
      exams: 'CUET UG/PG (BFA / MFA), Sir J.J. School of Art / MAH-AAC-CET, Visva-Bharati & MSU Baroda entrance tests, UGC-NET (Visual Art), Lalit Kala / CCRT fellowships.',
      syllabus: 'Observational object & life drawing, 2D/3D composition, Indian & global art history, aesthetics, and conservation science basics.',
      deadlines: 'University BFA/MFA admission tests and CUET windows run Feb–May; national fellowships announce annually.'
    },
    quotes: [
      { text: 'Sustainable fine-arts careers pair an uncompromising studio practice with archival discipline, grant writing, and steady curatorial or teaching pillars.' }
    ]
  },
  'Music Industry': {
    subfields: [
      'Film Scoring & Background Composition',
      'Music Production & Mixing / Mastering',
      'Vocal & Instrumental Session Performance',
      'Songwriting & Lyric Craft',
      'Live Touring & Sound Production',
      'Music Publishing, Sync & Royalty Rights'
    ],
    paths: {
      jobs: 'Film/Media Composer, Music Producer, Session Vocalist/Instrumentalist, Mixing/Mastering Engineer, Sync Supervisor, and Music Educator.',
      startup: 'Independent record label, bespoke jingle/film scoring boutique, sync-licensing catalog, or music academy.',
      abroad: 'Orchestral, scoring, touring, and studio ecosystems across the UK, Canada, Germany, US, and global festival circuits.'
    },
    privateTrack: {
      roles: 'Music Producer, Media Composer, Session Performer, Live Sound Tech, A&R / Sync Coordinator',
      skills: 'DAW orchestration (Logic/Ableton/Pro Tools), classical/modern harmony, stem delivery specs, IPRS/PPL/ISRA royalty registration, and cue sheets.',
      proof: 'Clean EPK with lossless showreel tracks, synced video-score cues, stem naming hygiene, and verified IPRS/PPL credit splits.'
    },
    govtTrack: {
      exams: 'CUET UG/PG (Performing Arts / Music), Bhatkhande & Kalakshetra entrance tests, UGC-NET (Music), Sangeet Natak Akademi fellowships, plus ABRSM / Trinity graded exams.',
      syllabus: 'Hindustani/Carnatic or Western music theory, raga/tala or harmony & notation, acoustics basics, and Indian music history.',
      deadlines: 'CUET & conservatory admissions typically run Feb–May; ABRSM/Trinity exam sessions run across scheduled seasonal windows.'
    },
    quotes: [
      { text: 'Long-term music income depends on keeping publishing and performer rights registered cleanly from day one—not relying solely on upfront buyout fees.' }
    ]
  },
  'Cyber Security': {
    subfields: [
      'Security Operations (SOC) & Threat Hunting',
      'VAPT & Offensive Security',
      'Application Security (AppSec) & DevSecOps',
      'Cloud, IAM & Zero Trust Architecture',
      'GRC, Audit & DPDP Data Privacy',
      'Digital Forensics & Incident Response (DFIR)',
      'OT, IoT & Critical Infrastructure Security'
    ],
    paths: {
      jobs: 'SOC Analyst, Penetration Tester, AppSec Engineer, Cloud Security Engineer, DFIR Analyst, and GRC / DPDP Compliance Specialist across MSSPs, banks, GCCs, and cybersecurity product firms.',
      startup: 'Managed SOC/telemetry platforms, SaaS security posture & compliance automation, API/LLM security testing, or CERT-In empanelled security advisory after required empanelment.',
      abroad: 'High global demand across the United States (BLS projects 21% growth 2025–35, median US$129,180), Canada (NOC 21220), Australia (OSCA 262131), the UK, Singapore, and EU.'
    },
    privateTrack: {
      roles: 'SOC Tier 1 Analyst, VAPT Consultant, AppSec Engineer, Cloud Security Associate',
      skills: 'TCP/IP & DNS, Linux/Windows internals, SIEM querying, OWASP Top 10, Burp Suite, MITRE ATT&CK, IAM & cloud hardening, and clear technical remediation reporting.',
      proof: 'Documented TryHackMe/Hack The Box lab write-ups, SIEM detection rules with ATT&CK mapping, OWASP code-fix pull requests, or responsible disclosure reports.'
    },
    govtTrack: {
      exams: 'GATE CS/IT for M.Tech Information Security & PSU roles, CERT-In / NCIIPC / I4C technical recruitments, DRDO/ISRO Scientist-B, and NFSU / ISEA cyber forensics programmes.',
      syllabus: 'Computer Networks (SSL/TLS, firewalls), Operating Systems & access control, Cryptography, Databases, CERT-In Cyber Security Directions (6-hr reporting), and DPDP Act 2023.',
      deadlines: 'GATE CS: Feb | JEE Main / CUET / NFSU cycles: Jan–May | CERT-In, NCIIPC & PSU notifications: check official portals weekly.'
    },
    quotes: [
      { text: 'Employers repeatedly flag hands-on gaps—solid networking, log analysis, and clear remediation reports beat memorised tool names every time.' }
    ]
  },
  'Civil Engineering': {
    subfields: [
      'Structural & Seismic Design (RCC/Steel/Bridges)',
      'Geotechnical Engineering, Foundations & Tunnelling',
      'Transportation, Highways, Railways & Metro Systems',
      'Water Resources, Hydraulics & Environmental Engineering',
      'Construction Management, Planning, Billing & QS (EPC)',
      'BIM, Digital Twins, GIS & Computational Design (ConTech)',
      'Urban Planning, Smart Cities & Real Estate (RERA)',
      'Construction Materials, Concrete Tech & QA/QC Forensics'
    ],
    paths: {
      jobs: 'Site/Execution Engineer, Structural Design Engineer, BIM Coordinator, Highway/Transportation Engineer, Geotechnical Engineer, Quantity Surveyor, and Planning Manager at Tier-1 EPCs (L&T, Tata Projects, Afcons), GCCs (AECOM, WSP, Jacobs), and PSUs/PWD.',
      startup: 'Boutique structural/DPR consultancy, drone/LiDAR & GIS surveying, BIM outsourcer, NABL materials testing lab, or ConTech supply-chain & 3D concrete printing ventures after required municipal/RERA registrations.',
      abroad: 'Steady global infrastructure demand across the US (BLS median US$100,840/yr, +6% growth 2025–35), UK Shortage/Skilled Worker routes, Canada (NOC 21300), Australia, Germany, and GCC mega-projects.'
    },
    privateTrack: {
      roles: 'GET / Site Execution Engineer, Structural Design Trainee, BIM Modeller, Junior Quantity Surveyor',
      skills: 'IS 456 / IS 1893 / NBC 2016 codes, AutoCAD, Revit BIM, STAAD.Pro / ETABS, Civil 3D, Primavera P6, Bar Bending Schedules (BBS), BOQ & RA billing, and concrete QA/QC.',
      proof: 'End-to-end G+4 RCC structural STAAD/ETABS analysis + Revit 3D/4D BIM coordination model + verified BBS, BOQ & Primavera P6 schedule package.'
    },
    govtTrack: {
      exams: 'GATE Civil Engineering (CE) for PSUs (IOCL/NTPC/NHAI/PGCIL) & IIT/NIT M.Tech, UPSC Engineering Services (ESE/IES), SSC JE (Civil), RRB JE, and State PSC AE/JE (PWD/Irrigation).',
      syllabus: 'Structural Analysis, RCC & Steel Design, Soil Mechanics & Foundations, Fluid Mechanics & Hydrology, Transportation & Surveying, Environmental Engineering, Construction Materials & Management.',
      deadlines: 'GATE CE: Feb | UPSC ESE Prelims: Jan (notification Sep) | JEE Main/JoSAA: Jan–Jul | SSC JE & State AE: check official portals.'
    },
    quotes: [
      { text: 'Site execution builds raw constructability judgement early, while pairing BIS/IS-code fundamentals with BIM and Primavera P6 prevents career stagnation in low-margin contracting.' }
    ]
  },
  'Artificial Intelligence': {
    subfields: [
      'Machine Learning Engineer (Production Systems & Ranking)',
      'Applied Scientist (Algorithms & Domain Research)',
      'AI Inference & CUDA GPU Performance Engineer',
      'Distributed AI Pre-Training & Compute Infrastructure',
      'AI Application & Evaluation Engineer (Product AI)',
      'AI Alignment, Red-Teaming & Governance Specialist'
    ],
    paths: {
      jobs: 'ML Engineer, Applied Scientist, AI Inference/CUDA Engineer, and AI Systems Engineer across Bengaluru/Hyderabad/NCR GCCs, consumer tech, and AI research labs.',
      startup: 'Vertical B2B AI workflow systems, GPU inference optimisation SaaS, or automated evaluation & guardrail tooling.',
      abroad: 'High global demand across the US, UK, Canada, Singapore, Switzerland, and EU research/product labs.'
    },
    privateTrack: {
      roles: 'Junior ML Engineer, Applied AI Engineer (SWE+ML), AI Inference Engineer',
      skills: 'Linear Algebra & Optimisation, PyTorch, Python/C++ systems, FastAPI/vLLM model serving, CUDA profiling, and automated benchmark evaluation.',
      proof: 'Trained domain model or fine-tuned inference service with reproducible offline benchmarks, latency p95 numbers, and clean FastAPI/vLLM code.'
    },
    govtTrack: {
      exams: 'GATE Data Science & AI (DA), GATE CS, IIITH PGEE, ISRO/DRDO/NIC Scientist-B, and IndiaAI Mission fellowships.',
      syllabus: 'Probability & Statistics, Linear Algebra, Calculus & Optimisation, Machine Learning, Deep Learning & Computer Systems.',
      deadlines: 'GATE DA/CS: Feb | IIITH PGEE: May | JEE Main/Adv: Jan–Jun.'
    },
    quotes: [
      { text: 'Indian AI pay separates shallow API-demo wrappers steeply from engineers who understand mathematics, training diagnostics, and low-latency GPU inference.' }
    ]
  },
  'Generative AI & LLMs': {
    subfields: [
      'Enterprise RAG & Hybrid Search Architect',
      'LLM Post-Training, Fine-Tuning & Alignment (LoRA/DPO)',
      'Agentic Systems & MCP Tool-Orchestration Engineer',
      'LLM Serving, Quantization & Latency Infrastructure',
      'LLM Evaluation, Quality & Data Curation Engineer',
      'Multimodal & Voice-Agent Engineer (ASR + LLM + TTS)'
    ],
    paths: {
      jobs: 'GenAI Engineer, Enterprise RAG Architect, LLM Post-Training Engineer, and AI Evaluation Lead at enterprise SaaS firms, GCCs, and AI-native startups.',
      startup: 'Domain-specific enterprise copilots with auditable citations, deterministic LLM eval platforms, or voice-agent workflows.',
      abroad: 'Strong hiring across US/UK AI labs, Enterprise SaaS hubs, and Singapore.'
    },
    privateTrack: {
      roles: 'Junior GenAI Engineer, LLM Evaluation Analyst, RAG Systems Developer',
      skills: 'Transformer/KV-cache fundamentals, Hybrid Search (BM25 + vector), vLLM/SGLang quantization, LoRA/DPO fine-tuning, and hallucination evaluation.',
      proof: 'Documented hybrid RAG + reranker system with a deterministic evaluation harness comparing accuracy, latency, and token cost.'
    },
    govtTrack: {
      exams: 'GATE DA, GATE CS, IIITH PGEE, and Bhashini / IndiaAI Mission sovereign foundational model projects.',
      syllabus: 'Transformer architectures, attention/KV-cache math, Information Retrieval, Distributed Inference & Responsible AI guardrails.',
      deadlines: 'GATE DA/CS: Feb | IIITH PGEE: May | IndiaAI calls: rolling.'
    },
    quotes: [
      { text: 'Production GenAI value lives in reliable retrieval, disciplined evaluation harnesses, and cost-controlled serving—not brittle prompt templates.' }
    ]
  },
  'Computer Vision': {
    subfields: [
      'Applied Detection, Segmentation & Document VLM',
      'Edge Vision & C++ DeepStream / TensorRT Optimisation',
      '3D Computer Vision, Stereo Geometry & SLAM',
      'Automotive ADAS & BEV Perception Systems',
      'Medical Imaging & Computational Pathology',
      'Computational Photography & Camera ISP Pipelines'
    ],
    paths: {
      jobs: 'Computer Vision Engineer, ADAS Perception Engineer, Edge DeepStream Developer, and 3D SLAM Scientist at automotive OEMs, robotics firms, semiconductor GCCs, and med-imaging companies.',
      startup: 'Automated factory visual QA inspection, farm/drone crop diagnostics, or warehouse vision telemetry.',
      abroad: 'Strong demand in US, Germany (automotive), Japan, Singapore, and Switzerland.'
    },
    privateTrack: {
      roles: 'Junior Computer Vision Engineer, Perception Data Engineer, Edge Vision Developer',
      skills: 'Projective Geometry & Camera Calibration, OpenCV, PyTorch, TensorRT/ONNX INT8 quantisation, C++ DeepStream, and Visual SLAM.',
      proof: 'Real-time C++/TensorRT quantized vision pipeline on edge video with FPS, mAP, and lighting/occlusion failure diagnostics.'
    },
    govtTrack: {
      exams: 'GATE DA, GATE CS, GATE EC, IIITH PGEE, ISRO/DRDO Scientist-B (remote sensing & aerospace imaging).',
      syllabus: 'Image Physics & Optics, Epipolar Geometry, CNN/ViT/BEV Architectures, C++ Hardware Acceleration & Edge Deployment.',
      deadlines: 'GATE DA/CS/EC: Feb | IIITH PGEE: May.'
    },
    quotes: [
      { text: 'Computer Vision pay jumps once engineers graduate from Python webcam demos to camera geometry, lighting edge cases, and C++ TensorRT edge inference.' }
    ]
  },
  'MLOps': {
    subfields: [
      'ML Platform Engineering (Golden Paths & Kubernetes)',
      'Feature Platforms & Train-Serve Parity',
      'Model Serving, Triton & Multi-GPU Fleet Ops',
      'Model Observability, Drift & Automated Retraining',
      'CI/CD/CT Pipelines & Data Lineage',
      'AI Compute Scheduling & GPU FinOps'
    ],
    paths: {
      jobs: 'MLOps Engineer, ML Platform Engineer, GPU Serving Engineer, and AI Infrastructure Architect at banks, unicorns, hyperscalers, and global GCCs.',
      startup: 'GPU cluster cost-optimisation tooling, automated eval-and-rollback CI platforms, or managed model serving.',
      abroad: 'High demand in US, UK, Germany, Netherlands, and Singapore.'
    },
    privateTrack: {
      roles: 'Junior MLOps Engineer, ML Platform Associate, AI DevOps Engineer',
      skills: 'Linux & Kubernetes, Docker multi-stage builds, MLflow/Kubeflow, Triton Inference Server / vLLM, Prometheus/Grafana drift monitoring, and GPU FinOps.',
      proof: 'End-to-end automated CI/CD/CT repo deploying a quantized model on Kubernetes with Prometheus latency alerts and automated rollback.'
    },
    govtTrack: {
      exams: 'GATE CS, GATE DA, NIC/C-DAC Scientist/Engineer roles, and National Supercomputing Mission / AIRAWAT infra tracks.',
      syllabus: 'Linux & Containers, Distributed Training/Serving Infrastructure, Feature Stores, Reproducible Pipelines & GPU Cost Governance.',
      deadlines: 'GATE CS/DA: Feb | NIC/C-DAC notifications: check official portals.'
    },
    quotes: [
      { text: 'MLOps earns a structural premium over standard DevOps because you bridge Kubernetes reliability with GPU memory physics and silent model drift.' }
    ]
  },
  'Big Data Engineering': {
    subfields: [
      'Batch & Open Lakehouse Engineering (Spark / Iceberg)',
      'Real-Time Streaming & CDC Platforms (Kafka / Flink)',
      'Analytics Engineering & Semantic Warehouses (dbt / SQL)',
      'Data Platform Infrastructure & Open Catalogs',
      'Data Warehouse FinOps & DuckDB Single-Node Efficiency',
      'Data Governance, Lineage & DPDP Privacy Engineering'
    ],
    paths: {
      jobs: 'Data Engineer, Streaming Platform Engineer, Analytics Engineer (dbt), and Lakehouse Architect at fintechs, e-commerce leaders, and tier-1 GCCs.',
      startup: 'DPDP-compliant PII lineage scanners, open Iceberg lakehouse migrations, or warehouse FinOps cost-cutting consultancies.',
      abroad: 'Consistently strong hiring across USA, Canada, UK, Australia, and Singapore.'
    },
    privateTrack: {
      roles: 'Junior Data Engineer, Analytics Platform Engineer, Streaming Engineer',
      skills: 'Advanced Analytical SQL, Apache Spark, Kafka & Flink CDC, Apache Iceberg/Delta Lake, dbt Core, Airflow/Dagster, and DuckDB/Polars.',
      proof: 'Idempotent Kafka-to-Iceberg streaming + batch lakehouse pipeline with automated dbt data-quality tests and partition cost benchmarks.'
    },
    govtTrack: {
      exams: 'GATE CS, GATE DA, NIC Technical Officer, RBI/SEBI Data Engineering tracks, and UIDAI/NPCI DPI engineering.',
      syllabus: 'Distributed Storage & Parquet/Iceberg internals, Streaming Semantics, Query Optimisation, Data Contracts & DPDP Act compliance.',
      deadlines: 'GATE CS/DA: Feb | NIC/NPCI cycles: rolling.'
    },
    quotes: [
      { text: 'Modern Data Engineering rewards open lakehouse architecture, clean SQL/dbt data contracts, and warehouse FinOps—never legacy UI drag-and-drop tools.' }
    ]
  },
  'Natural Language Processing': {
    subfields: [
      'Neural Search, Information Retrieval & Ranking',
      'Multilingual & Indic Language NLP (Bhashini)',
      'Automatic Speech Recognition (ASR) & Dialects',
      'Neural Text-to-Speech (TTS) & Conversational Prosody',
      'Clinical/Legal Extraction & DPDP PII Redaction',
      'Computational Linguistics & Evaluation Benchmarks'
    ],
    paths: {
      jobs: 'NLP Engineer, Search Relevance Scientist, Speech/ASR Engineer, and Multilingual AI Engineer across e-commerce search teams, voice-AI startups, and Sovereign Indic labs.',
      startup: 'Indic code-mixed voice support bots, vernacular compliance document parsers, or domain search-ranking SaaS.',
      abroad: 'Strong demand in US, UK, Ireland, Singapore, and multilingual European AI labs.'
    },
    privateTrack: {
      roles: 'Junior NLP Engineer, Search Quality Engineer, Speech Processing Associate',
      skills: 'Unicode & Indic Tokenisation hygiene, BM25 + Cross-Encoder Rerankers, Conformer/Whisper ASR fine-tuning, NER/PII redaction, and NDCG/WER evaluation.',
      proof: 'Domain hybrid-search ranker or code-mixed Indic ASR/NLP benchmark showing measurable NDCG@10 or WER error reductions.'
    },
    govtTrack: {
      exams: 'GATE DA, GATE CS, IIITH PGEE, Bhashini / AI4Bharat research grants, and C-DAC language technology posts.',
      syllabus: 'Phonetics & Unicode morphology, Information Retrieval metrics (MRR/NDCG), Speech DSP, Sequence Models & Privacy-Safe PII Redaction.',
      deadlines: 'GATE DA/CS: Feb | IIITH PGEE: May.'
    },
    quotes: [
      { text: 'Deep NLP careers thrive in India on code-mixed Indic voice, high-stakes search relevance, and DPDP-compliant extraction where generic chatbots fail.' }
    ]
  },
  'Information Science & Engineering (ISE)': {
    subfields: [
      'Distributed Backend & Microservices Systems',
      'Database Internals & Storage Engines',
      'India Stack DPI & Payment Switch Engineering',
      'Systems, Compilers & Core Infrastructure',
      'Enterprise Integration & Legacy Modernisation',
      'SDET, Chaos Engineering & Load Performance'
    ],
    paths: {
      jobs: 'Software Engineer (SDE-1/2), Backend Systems Engineer, Distributed Infrastructure Engineer, and DPI Engineer across product unicorns, global GCCs, and fintech switches.',
      startup: 'Developer tools, B2B API infrastructure, high-throughput financial/logistics SaaS, or legacy modernisation consultancies.',
      abroad: 'Universal global engineering demand across US, Europe, UK, Singapore, Canada, and Australia.'
    },
    privateTrack: {
      roles: 'Software Development Engineer (SDE-1), Backend Systems Engineer, Platform SDET',
      skills: 'Data Structures & Algorithms, Operating Systems & Linux Concurrency, Relational Database internals (ACID/indexing), Go/Java/Rust/TypeScript, and Distributed Systems.',
      proof: 'Multi-threaded networked system or concurrent backend service benchmarked under load tests with clean schema migrations and observability.'
    },
    govtTrack: {
      exams: 'GATE CS, IIITH PGEE, NIC Scientist-B, C-DAC, ISRO/DRDO, and public digital infrastructure cohorts (NPCI/ONDC).',
      syllabus: 'Algorithms & Complexity, OS & Virtual Memory, Computer Networks, Relational Databases, Compilers & Distributed Consensus.',
      deadlines: 'JEE/KCET/COMEDK: Jan–May | GATE CS: Feb | NIC/ISRO: check official portals.'
    },
    quotes: [
      { text: 'ISE/CS compensation diverges radically between framework-level CRUD assembly and strong computer-science fundamentals in systems, concurrency, and SQL.' }
    ]
  },
  'Cloud Computing': {
    subfields: [
      'Cloud Infrastructure & Terraform IaC Automation',
      'Cloud FinOps & Unit Economics Architecture',
      'Cloud Networking, Transit & Hybrid Connectivity',
      'Cloud Security & Zero-Trust Identity (IAM / CNAPP)',
      'Solutions Architecture (AWS / Azure / GCP)',
      'Multi-Region Disaster Recovery & Sovereign Residency'
    ],
    paths: {
      jobs: 'Cloud Engineer, Terraform IaC Specialist, Cloud Security Architect, FinOps Lead, and Solutions Architect across hyperscalers, sovereign cloud providers, and tier-1 GCCs.',
      startup: 'Automated Cloud FinOps cost-reduction audits, multi-region DPDP compliance landing zones, or managed Kubernetes consulting.',
      abroad: 'High global mobility for certified Cloud & Network Architects across US, UK, Germany, Singapore, and Australia.'
    },
    privateTrack: {
      roles: 'Associate Cloud Engineer, Terraform Infra Engineer, Cloud Security Associate',
      skills: 'Linux & CIDR/BGP/DNS Networking, Terraform / OpenTofu IaC, Least-Privilege IAM, Kubernetes networking, and FinOps cost-allocation modelling.',
      proof: 'Reproducible multi-tier VPC + EKS/GKE Terraform repository with automated policy-as-code checks and documented monthly cost breakdown.'
    },
    govtTrack: {
      exams: 'GATE CS, C-DAC CCAT, NIC MeghRaj Government Cloud roles, and MeitY sovereign cloud empanelment standards.',
      syllabus: 'Virtualisation & Hypervisors, Cloud Networking (VPC/Transit/TLS), Infrastructure-as-Code, IAM Identity & Disaster Recovery RPO/RTO.',
      deadlines: 'GATE CS: Feb | C-DAC CCAT: Jul & Jan cycles.'
    },
    quotes: [
      { text: 'Console clicking hits a hard salary ceiling; durable cloud careers combine CIDR networking depth, Terraform IaC, IAM security, and FinOps unit economics.' }
    ]
  },
  'SaaS Platforms': {
    subfields: [
      'Product Engineering (End-to-End SaaS Ownership)',
      'Multi-Tenant Platform & Isolation Architecture',
      'Enterprise Identity, SSO (SAML/SCIM) & RBAC',
      'SaaS Billing, Subscription Ledgers & Metering',
      'Public APIs, Webhooks & Integration Marketplaces',
      'SaaS Growth, Product Analytics & Experimentation'
    ],
    paths: {
      jobs: 'Product Engineer, Multi-Tenant Platform Architect, Billing/Identity Engineer, and Integrations Lead at India-to-Global B2B SaaS firms in Bengaluru, Chennai, and NCR.',
      startup: 'Focused vertical micro-SaaS for regulated Indian SMEs or global B2B developer/workflow teams.',
      abroad: 'Direct remote and relocation opportunities with US/EU B2B SaaS companies hiring product-minded engineers.'
    },
    privateTrack: {
      roles: 'Product Engineer (SDE-1/2), Full-Stack SaaS Engineer, Platform Integrations Engineer',
      skills: 'TypeScript/React/Next.js, PostgreSQL Row-Level Security (RLS) multi-tenancy, SAML/OIDC SSO, idempotent webhook queues, and Stripe/Razorpay ledger integrity.',
      proof: 'Live multi-tenant B2B SaaS application implementing workspace RBAC, idempotent webhook billing, audit logs, and role-scoped Postgres RLS.'
    },
    govtTrack: {
      exams: 'Open B2B DPI/ONDC/GeM SaaS integration pathways; GATE CS optional for systems grounding rather than a licensing gate.',
      syllabus: 'Multi-tenant Database Isolation, Enterprise SSO/SCIM, Idempotent Event-Driven Billing, Public API Rate-Limiting & SOC 2 Controls.',
      deadlines: 'University admissions via JEE/State CET (Jan–Jun); SaaS hiring runs year-round via product demos.'
    },
    quotes: [
      { text: 'What separates a top SaaS Product Engineer from a CRUD developer is owning customer outcomes, tenant isolation, and billing edge cases end to end.' }
    ]
  },
  'DevOps & SRE': {
    subfields: [
      'CI/CD & GitOps Release Automation',
      'Site Reliability Engineering (SLOs & Incident MTTR)',
      'Kubernetes & Internal Developer Platforms (IDPs)',
      'Observability, OpenTelemetry & eBPF Performance',
      'DevSecOps & Software Supply-Chain Security (SBOM)',
      'Database Reliability Engineering (DBRE)'
    ],
    paths: {
      jobs: 'Site Reliability Engineer (SRE), Platform Engineer, GitOps/Kubernetes Specialist, and DevSecOps Lead at fintech payment switches, high-traffic consumer apps, and global GCCs.',
      startup: 'Developer platform consultancy, CI/CD release-engineering retainers, or eBPF/OpenTelemetry observability services.',
      abroad: 'Steady international demand in US, UK, Germany, Ireland, Netherlands, and Singapore.'
    },
    privateTrack: {
      roles: 'Junior DevOps Engineer, Associate SRE, Build & Release Engineer',
      skills: 'Linux Kernel & Process Debugging, Go/Python automation, Kubernetes + ArgoCD GitOps, OpenTelemetry/Prometheus SLO alerts, and SLSA/SBOM supply-chain checks.',
      proof: 'Reproducible GitOps cluster deployment featuring ArgoCD rollbacks, OpenTelemetry traces, SLO error-budget alerts, and a simulated outage post-mortem.'
    },
    govtTrack: {
      exams: 'GATE CS for PSU/M.Tech tracks; NIC/NPCI high-availability infrastructure engineering positions.',
      syllabus: 'Linux Internals & TCP/IP Troubleshooting, Containers & Kubernetes Scheduling, GitOps & Canary Rollouts, SLO Error Budgets & Incident Response.',
      deadlines: 'GATE CS: Feb | CKA/CKAD Linux Foundation certifications: self-paced year-round.'
    },
    quotes: [
      { text: 'Modern SRE is software engineering applied to operations—eliminating manual toil through code, SLO error budgets, and calm incident root-cause analysis.' }
    ]
  },
  'Web3 & Blockchain': {
    subfields: [
      'Smart Contract Engineering (Solidity / EVM / Move)',
      'Smart-Contract Security Auditing & Formal Verification',
      'Core Protocol & Consensus Systems (Rust / Go)',
      'Zero-Knowledge (ZK) & Applied Cryptography',
      'MPC Key Custody & Account Abstraction (ERC-4337)',
      'On-Chain Data Indexing & Web3 Full-Stack'
    ],
    paths: {
      jobs: 'Smart Contract Security Auditor, Rust/Go Protocol Engineer, ZK Circuit Developer, and Enterprise DLT Architect at Web3 security firms, L2 labs, and CBDC/GIFT City rails.',
      startup: 'Smart-contract audit boutique, enterprise tokenisation/supply-chain rails, or ZK privacy tooling.',
      abroad: 'Strongly globalised remote hiring ecosystem with protocol labs and security firms in Switzerland, Singapore, UAE, UK, and US.'
    },
    privateTrack: {
      roles: 'Junior Smart Contract Developer, Security Audit Trainee, Web3 Protocol Engineer',
      skills: 'Solidity & EVM bytecode internals, Foundry fuzz/invariant testing, Rust/Go systems programming, cryptographic commitments, and VDA/FEMA compliance awareness.',
      proof: 'Audited smart-contract repository with Foundry stateful invariant tests, gas profiling, and public contest audit findings (e.g., Code4rena/Sherlock).'
    },
    govtTrack: {
      exams: 'GATE CS/DA for IIT/IISc cryptography research; RBI Innovation Hub / NPCI CBDC & NBF National Blockchain Framework programs.',
      syllabus: 'Cryptographic Signatures & Hash Trees, Consensus Algorithms (BFT/PoS), EVM/Wasm Execution Environments, Formal Invariants & Attack Taxonomy.',
      deadlines: 'GATE CS/DA: Feb | Global Web3 security fellowships & bounties run year-round.'
    },
    quotes: [
      { text: 'In Web3 engineering, security auditing and Rust systems depth outlast token hype—one uncovered invariant bug protects millions in locked capital.' }
    ]
  },
  'Full-Stack Development': {
    subfields: [
      'Product Full-Stack Engineering (TypeScript + SQL)',
      'Design Systems & Web Performance Frontend',
      'API Gateways & Backend-for-Frontend (BFF)',
      'Payments Checkout, FinTech UX & Web Security',
      'AI-Native Interactive Web & Streaming UI',
      'Headless Commerce, Storefront SEO & Edge SSR'
    ],
    paths: {
      jobs: 'Product Full-Stack Engineer, Frontend Performance Specialist, and Checkout/FinTech Web Engineer across Indian product companies, SaaS leaders, and global remote teams.',
      startup: 'Bespoke product MVP studio, vertical micro-SaaS, or Core Web Vitals / WCAG accessibility rescue consultancies.',
      abroad: 'Broad global opportunities across US, UK, EU, Canada, Australia, and Singapore.'
    },
    privateTrack: {
      roles: 'Full-Stack Software Engineer, Frontend Product Engineer, Backend-for-Frontend Developer',
      skills: 'Strict TypeScript, React/Next.js rendering & accessibility (WCAG), PostgreSQL indexing & EXPLAIN ANALYZE, Redis caching, OWASP auth hygiene, and Playwright E2E.',
      proof: 'Deployed full-stack TypeScript + PostgreSQL app with Zod validation, HttpOnly session security, Core Web Vitals >90, and passing Playwright tests.'
    },
    govtTrack: {
      exams: 'GATE CS optional for core CS; NIC e-Governance & Digital India public-service web engineering portals.',
      syllabus: 'Accessible Semantic DOM/CSS, Browser Event Loop & State Architecture, Type-Safe APIs & Auth, Relational Query Tuning & Web Security.',
      deadlines: 'JEE/State CET for engineering degrees (Jan–Jun); product engineering hiring runs continuously.'
    },
    quotes: [
      { text: 'Clone tutorials flood the entry market; what employers pay for is strict TypeScript, relational query debugging, auth safety, and sub-second UX.' }
    ]
  },
  'Quantum Computing': {
    subfields: [
      'Quantum Algorithms & Variational Applications',
      'Quantum Error Correction (QEC) & Fault Tolerance',
      'Quantum Compilers, Transpilers & HPC Simulators',
      'Quantum Control Hardware, RF Microwave & FPGA',
      'Experimental Qubit Physics (Superconducting/Photonic)',
      'Quantum Communication (QKD) & Satellite Photonics'
    ],
    paths: {
      jobs: 'Quantum Software Developer, NQM Thematic-Hub Research Associate, Cryo-RF/FPGA Engineer, and QKD Photonics Engineer across IISc/IIT T-Hubs, DRDO/ISRO labs, startups, and MNC R&D.',
      startup: 'Indigenous QKD hardware, cryo-control FPGA electronics, Post-Quantum Cryptography (PQC) migration SaaS, or tensor-network optimisation.',
      abroad: 'Focused research hubs in US, Switzerland, Netherlands (Delft), UK, Canada, Germany, and Japan.'
    },
    privateTrack: {
      roles: 'Junior Quantum Software Developer, FPGA Quantum Control Engineer, Quantum Algorithm Scientist',
      skills: 'Complex Linear Algebra & Hilbert Spaces, Quantum Mechanics, Qiskit/PennyLane/Cirq, Rust/C++ tensor compilers, or RF microwave/FPGA design.',
      proof: 'Reproducible QEC decoder / variational benchmarking repository in Qiskit/C++ OR documented FPGA pulse-sequencing / QKD simulation project.'
    },
    govtTrack: {
      exams: 'JEE Advanced / IISER IAT (B.Tech Eng Physics), GATE CS/PH/EC, JEST, CSIR-NET, and National Quantum Mission (NQM) T-Hub fellowships.',
      syllabus: 'Hermitian/Unitary Linear Algebra, Quantum Gates & Density Matrices, Shor/Grover/QFT Algorithms, Surface Code QEC & Cryo-RF Hardware.',
      deadlines: 'GATE: Feb | IISER IAT / JEE Adv: May–Jun | NQM T-Hub project calls: rolling.'
    },
    quotes: [
      { text: 'Quantum hardware roles demand rigorous physics or RF/FPGA depth; software entrants must back Qiskit scripts with strong C++/Rust HPC or error-correction math.' }
    ]
  },
  'Ethical Hacking & Pen-Testing': {
    subfields: [
      'Web & API Penetration Testing (OWASP / Business Logic)',
      'Internal Network & Active Directory Red Teaming',
      'Mobile Application Pentesting (Android & iOS)',
      'Offensive Cloud, CI/CD & Kubernetes Security',
      'Binary Exploitation, Vulnerability Research & IoT',
      'Bug-Bounty Research & AI/LLM Red-Teaming'
    ],
    paths: {
      jobs: 'Penetration Tester, Offensive AppSec Engineer, Red Team Operator, and Cloud Security Auditor across CERT-In empanelled firms, Big-4 cyber practices, and product security teams.',
      startup: 'Boutique SaaS VAPT advisory (strictly under signed Rules of Engagement), automated Nuclei rulepacks, or CERT-In statutory audit practice.',
      abroad: 'Strong demand in US, UK, UAE, Singapore, Netherlands, and Australia.'
    },
    privateTrack: {
      roles: 'Trainee VAPT Engineer, Junior Security Analyst, Offensive Security Consultant',
      skills: 'IT Act Sec 43/66 safe-harbour compliance, OWASP Web/API chaining, Burp Suite, Active Directory/Kerberos pivoting, Android Frida hooking, and Go/Python scripting.',
      proof: 'Clean portfolio of legal CTF/HTB walkthroughs + 2 redacted sample VAPT executive & developer-remediation reports demonstrating chaining and CVSS scoring.'
    },
    govtTrack: {
      exams: 'GATE CS/IT (M.Tech Cyber Security), NFSU admissions, NCIIPC / CERT-In / I4C cyber technical roles.',
      syllabus: 'IT Act Sec 43/66 & CERT-In Reporting Rules, HTTP/TLS/Auth Protocols, OWASP Top 10 & API Security, Active Directory & Privilege Escalation.',
      deadlines: 'GATE CS: Feb | NFSU NFAT: May–Jun | CERT-In empanelment/roles: check official portals.'
    },
    quotes: [
      { text: 'Automated scanners only find commodity noise; real offensive careers are built on manual business-logic chaining and legal authorisation discipline.' }
    ]
  },
  'Cryptography': {
    subfields: [
      'Applied Cryptography (Protocols & Systems)',
      'Post-Quantum Cryptography (PQC) Migration',
      'Zero-Knowledge (ZK) & MPC Threshold Systems',
      'Hardware Crypto, TEEs & Side-Channel Engineering',
      'PKI, HSM & Financial Key-Management Architecture',
      'Foundational Cryptanalysis & Formal Verification'
    ],
    paths: {
      jobs: 'Applied Cryptographer, PQC Migration Architect, HSM/PKI Engineer, and Silicon RoT Security Engineer across semiconductor GCCs, banking payment rails, and defense research.',
      startup: 'NIST FIPS 203/204 Post-Quantum migration consulting, DPDP privacy SDKs, or formal cryptographic protocol auditing.',
      abroad: 'Elite research & engineering hubs in Zurich, US, France, Germany, UK, and Singapore.'
    },
    privateTrack: {
      roles: 'Junior Applied Cryptography Engineer, PKI/HSM Analyst, ZK Circuit Engineer',
      skills: 'Finite Fields & Number Theory, Constant-Time Rust/C programming, TLS 1.3 & X.509 PKI, NIST PQC (ML-KEM/ML-DSA via liboqs), and side-channel power/timing analysis.',
      proof: 'Completed Cryptopals/CryptoHack sets + constant-time Rust implementation or formal ProVerif/Tamarin verification of a hybrid PQC handshake.'
    },
    govtTrack: {
      exams: 'GATE CS/MA, ISI Admission Test, CSIR-NET, and DRDO Scientific Analysis Group (SAG) & SETS Chennai cryptography posts.',
      syllabus: 'Abstract Algebra & Lattices, Authenticated Encryption (AEAD) & HKDF, TLS/PKI Protocols, Post-Quantum Lattice Schemes & Side-Channel Countermeasures.',
      deadlines: 'GATE CS/MA: Feb | ISI Entrance: May | DRDO RAC/SAG notices: rolling.'
    },
    quotes: [
      { text: 'Never roll textbook crypto in production—great cryptographers pair rigorous algebra with branchless constant-time implementation and NIST-standard agility.' }
    ]
  },
  'Edge Computing': {
    subfields: [
      'Edge AI Runtime & NPU Inference Engineering',
      'Edge Orchestration & Fleet Ops (K3s / Atomic OTA)',
      'Serverless CDN Edge & WebAssembly (WASI)',
      '5G MEC & Telecom Edge Network Engineering',
      'Local-First & Offline-Resilient Telemetry',
      'Custom Edge Linux / Yocto & Hardware Security'
    ],
    paths: {
      jobs: 'Edge Systems Engineer, Embedded Linux/Yocto Developer, Edge AI Runtime Engineer, and Wasm Platform Engineer across semiconductor GCCs, robotics, retail tech, and telecoms.',
      startup: 'Offline-first industrial factory gateway integrators, DPDP privacy-preserving on-device video analytics, or developer edge Wasm infrastructure.',
      abroad: 'Strong demand in US, Germany, Taiwan, Japan, and Singapore.'
    },
    privateTrack: {
      roles: 'Embedded Linux / Edge Systems Engineer, Edge AI Runtime Engineer, Fleet Ops Engineer',
      skills: 'Linux namespaces/Yocto read-only rootfs, C++/Rust/WebAssembly (WASI), K3s fleet orchestration & A/B OTA updates, ONNX/TensorRT NPU deployment, and MQTT.',
      proof: 'Quantized INT8 vision/telemetry runtime running locally on an edge SBC with simulated network drop recovery and A/B rollback scripts.'
    },
    govtTrack: {
      exams: 'GATE CS/EC, C-DAC CCAT (Embedded/VLSI), and C-DOT 5G/6G indigenous telecom edge R&D recruitments.',
      syllabus: 'Embedded Linux & Rootfs Security, C++/Rust & WASI Isolates, K3s Edge Orchestration, Quantized NPU Runtimes & Local-First Sync.',
      deadlines: 'GATE CS/EC: Feb | C-DAC CCAT: Jan & Jul.'
    },
    quotes: [
      { text: 'The edge is not a mini data centre—success means engineering for power brownouts, flaky LTE, atomic rollbacks, and tight NPU thermal budgets.' }
    ]
  },
  'Extended Reality (AR/VR/XR)': {
    subfields: [
      'XR Simulation & Interaction (Unity C# / UE5 C++)',
      'Real-Time Graphics & HLSL/GLSL Shader Programming',
      'Spatial Tracking & VIO / SLAM Computer Vision',
      'WebXR, Spatial Web & 3D E-Commerce',
      '3D Technical Art & CAD-to-XR Automation',
      'Industrial Digital Twins & Spatial Telemetry'
    ],
    paths: {
      jobs: 'XR Simulation Engineer, Real-Time Shader Programmer, Spatial SLAM Engineer, and Digital Twin Architect across defence/aviation simulators, automotive configurators, and headset OEMs.',
      startup: 'B2B factory/medical VR safety training twins, automated CAD-to-glTF pipelines, or WebXR product configurators.',
      abroad: 'Strong hiring across US, UK, Germany, Canada, Japan, and South Korea.'
    },
    privateTrack: {
      roles: 'Junior Unity/Unreal XR Developer, Real-Time Graphics Engineer, WebXR Developer',
      skills: '3D Linear Algebra & Quaternions, Unreal Engine 5 C++ / Unity C#, OpenXR SDK, HLSL/GLSL Shaders, RenderDoc frame profiling (90Hz budgets), and Three.js WebXR.',
      proof: 'Locked-90fps OpenXR interactive training prototype or Three.js WebXR configurator accompanied by a RenderDoc frame-time profiling breakdown.'
    },
    govtTrack: {
      exams: 'JEE Main/CET, GATE CS/EC, UCEED/CEED (for IIT IDC spatial UX & interaction design), and DRDO/BEL military simulator teams.',
      syllabus: '4x4 Homogeneous Transforms & Quaternions, OpenXR Compositor & Physics, PBR Shading & Frame Profiling, CAD-to-glTF Decimation & Ergonomics.',
      deadlines: 'GATE/UCEED/CEED: Jan–Feb | JEE Main: Jan & Apr.'
    },
    quotes: [
      { text: 'Anyone can drop assets into a Unity scene; real XR careers come from hitting strict 90Hz frame budgets, C++ engine mastery, and CAD-to-twin enterprise value.' }
    ]
  },
  'Mechanical Engineering': {
    subfields: ['Mechanical Design & Structural CAE / FEA', 'Thermal Systems, Propulsion & CFD', 'Manufacturing, CNC Tooling & Precision Metrology', 'Plant Reliability, Rotating Equipment & Energy Ops', 'Process Equipment, Piping & Pressure Vessels'],
    paths: {
      jobs: 'Design Engineer, Structural FEA/Thermal CFD Analyst, Production/CNC Tooling Engineer, and PSU Executive Trainee across Tata, Bosch, GE, Cummins, Airbus, IOCL, NTPC, ONGC, and ISRO.',
      startup: 'ISO 9001/AS9100 precision CNC job-shop cell, or outsourced FEA/CFD/DFM simulation boutique serving global hardware teams.',
      abroad: 'Consistent demand across Germany, USA, Japan, UK, Canada, and Middle East energy/EPC infrastructure.'
    },
    privateTrack: {
      roles: 'GET Design & CAD Engineer, Structural FEA Analyst, Thermal CFD Engineer, Manufacturing Quality Engineer',
      skills: 'ASME Y14.5 GD&T, SolidWorks/Creo/NX CAD, ANSYS/HyperMesh FEA, Fluent/OpenFOAM CFD, tolerance stack-ups, and DFM metallurgy.',
      proof: 'Full GD&T manufacturing drawing + hand-calculated and FEA-correlated bracket or cold-plate prototype with verified weight/safety factor trade-offs.'
    },
    govtTrack: {
      exams: 'GATE Mechanical (ME) for Maharatna PSUs (IOCL, NTPC, ONGC, GAIL, BHEL) & IIT M.Tech; UPSC ESE (IES); ISRO ICRB; BARC OCES.',
      syllabus: 'Engineering Mechanics, Strength of Materials, Theory of Machines & Vibrations, Thermodynamics, Fluid Mechanics, Heat Transfer & Manufacturing.',
      deadlines: 'GATE ME: Aug–Sep reg / Feb exam | UPSC ESE: Feb Prelims | ISRO/BARC/PSU portals: Rolling.'
    },
    quotes: [
      { text: 'Routine 2D MSME drafting caps out fast; high-ROI mechanical careers pair first-principles hand math and GD&T tolerances with FEA/CFD or GATE ME PSU pedigree.' }
    ]
  },
  'Industrial Engineering & Management (IEM)': {
    subfields: ['Lean Operations & Continuous Improvement (CI)', 'Discrete-Event Factory & Warehouse Simulation', 'Operations Research (OR) & Mathematical Optimisation', 'Quality Systems, Statistical Six Sigma & Reliability', 'Facility Layout, Greenfield Capacity & Capex Planning'],
    paths: {
      jobs: 'Industrial Engineer, Operations Excellence Specialist, Simulation Analyst, and Operations Research Scientist at Amazon, Bosch, Tata Electronics, Flipkart, and Big-4 Ops Consulting.',
      startup: 'MSME SMED/layout productivity consulting (lifting factory output 15–25%), or custom FlexSim/Python OR-Tools shift & routing solver agencies.',
      abroad: 'Strong demand in USA (BLS $101,140/yr, +11% growth 2025–35), Germany, Singapore, and global logistics networks.'
    },
    privateTrack: {
      roles: 'Junior Industrial Engineer, Ops Excellence Analyst, Discrete-Event Simulation Specialist',
      skills: 'MOST time-study & Takt balancing, SQL & Python (OR-Tools/MILP), FlexSim/Arena simulation, Minitab Statistical Six Sigma, and Systematic Layout Planning.',
      proof: 'Documented shop-floor SMED/bottleneck case study OR a Python MILP + FlexSim warehouse throughput twin showing measurable cycle-time gains.'
    },
    govtTrack: {
      exams: 'GATE (PI / ME) for IIM Mumbai (formerly NITIE) PGPEx/M.Tech IE, IIT Industrial Engineering & OR, and PSU Materials/Efficiency cadres; CAT for IIM Mumbai.',
      syllabus: 'Probability & Hypothesis Testing, Linear & Integer Programming, Queuing Theory, Production Planning, Quality Control (SPC) & Ergonomics.',
      deadlines: 'GATE PI/ME: Feb | CAT / IIM Mumbai admissions: Nov–Mar.'
    },
    quotes: [
      { text: 'Modern IEM has moved way beyond clipboards and stopwatches—SQL, discrete-event simulation, and mathematical optimisation decide top-tier operations pay.' }
    ]
  },
  'Industrial Automation & Robotics': {
    subfields: ['AMR Navigation, SLAM & Fleet Path-Planning', 'Robotic Manipulation, Kinematics & MoveIt 2', 'Industrial PLC, SCADA & ISO 10218 Workcell Safety', 'Robotic Workcell Simulation & Offline Programming', 'Robot Vision, Perception & 3D Bin-Picking'],
    paths: {
      jobs: 'Robotics Software Engineer (ROS 2/C++), PLC/SCADA Controls Engineer, Workcell Integrator, and Vision Robotics Specialist at GreyOrange, Addverb, ABB, Fanuc, Siemens, and Tesla/EV plants.',
      startup: 'Turnkey SME cobot palletising/welding cell integrator (ISO 10218 safety compliant), or asset-light Gazebo/Isaac digital-twin & OPC-UA studio.',
      abroad: 'High global mobility across Germany, Japan, USA, Switzerland, South Korea, and Singapore.'
    },
    privateTrack: {
      roles: 'Junior Robotics C++/ROS 2 Engineer, PLC/SCADA Automation Engineer, Workcell Simulation Specialist',
      skills: 'Modern C++ & Linux real-time threads, ROS 2 (Nav2/MoveIt 2), SE(3) kinematics & Kalman filters, IEC 61131-3 PLC Ladder/Structured Text, EtherCAT & OPC-UA.',
      proof: 'Autonomous ROS 2 Nav2 SLAM or MoveIt 2 manipulation simulation paired with deterministic C++ state-machine and safety-interlock logic.'
    },
    govtTrack: {
      exams: 'GATE (ME/EC/IN/CS) for IIT Robotics & Autonomous Systems M.Tech, DRDO CAIR/R&DE, ISRO & BARC Automation divisions.',
      syllabus: 'Linear Algebra & SE(3) Kinematics, Control Systems & PID, PLC/SCADA Industrial Networks, Embedded C++/Linux & Machine Vision.',
      deadlines: 'GATE: Feb | DRDO/ISRO recruitment portals: Rolling annual calls.'
    },
    quotes: [
      { text: 'Avoid endless Gazebo toy demos without C++ memory/Linux determinism, and respect industrial ISO 10218 cell safety on real factory commissioning floors.' }
    ]
  },
  'Additive Manufacturing (3D Printing)': {
    subfields: ['DfAM, Implicit Lattices & Topology Optimisation', 'Metal AM Process & Laser LPBF/DED Engineering', 'Build-Prep, Thermal Distortion Simulation & Post-Processing', 'AM Powder Metallurgy & Microstructure QA', 'Patient-Specific MedTech & Surgical Implant AM'],
    paths: {
      jobs: 'DfAM Application Engineer, Metal AM Process Engineer (EOS/SLM), Thermal Simulation Analyst, and AM Metallurgist at Airbus, GE Additive, Agnikul, Godrej Aerospace, Intech, and Stryker.',
      startup: 'Certified DMLS/SLS precision metal/nylon job-shop bureau, or specialised nTop lattice-redesign & patient-specific MedTech surgical-guide engineering studio.',
      abroad: 'Growing adoption across USA, Germany, UK, Italy, and aerospace/medical device hubs in Singapore.'
    },
    privateTrack: {
      roles: 'DfAM Application Engineer, Metal AM Process Trainee, Build-Prep & Thermal Sim Engineer',
      skills: 'ISO/ASTM 52900 process physics, nTop / Altair OptiStruct lattice DfAM, Simufact/Amphyon thermal distortion FEA, laser DoE parameters, EDM & CT metrology.',
      proof: 'Topology-optimised + lattice-filled aerospace or biomedical bracket verified for 45° overhang rules, heat dissipation, and residual thermal warp.'
    },
    govtTrack: {
      exams: 'GATE (ME/MT/PI) for IISc/IIT Metal AM M.Tech, NIELIT/MeitY National Strategy for Additive Manufacturing centres, DRDO DMRL & ISRO 3D-printed rocket injectors.',
      syllabus: 'Strength of Materials, Phase Diagrams & Ti64/Inconel Metallurgy, Laser-Powder Interaction Heat Transfer, FEA & Non-Destructive CT Testing.',
      deadlines: 'GATE: Feb | DRDO/ISRO R&D project fellowships: Rolling.'
    },
    quotes: [
      { text: 'Desktop hobby PLA printers do not prepare you for aerospace LPBF—industrial AM careers live in lattice DfAM math, thermal warp simulation, and metallurgy QA.' }
    ]
  },
  'HVAC & Thermal Systems': {
    subfields: ['Data-Centre Liquid Cooling & Critical Thermal', 'Commercial HVAC & Revit MEP BIM Systems', 'Pharma ISO 14644 Cleanrooms & Hospital OTs', 'Building Energy Modeling & BEE ECBC Compliance', 'BMS Automation, BACnet & Chiller Plant Controls'],
    paths: {
      jobs: 'HVAC Design Engineer, Data-Centre Thermal Lead, BIM MEP Coordinator, Cleanroom Validation Engineer, and Energy Modeler at Vertiv, Schneider, Blue Star, Voltas, AECOM, WSP, and Jacobs.',
      startup: 'GCC/Data-centre Revit MEP & ASHRAE heat-load outsourcing studio, or commercial chiller/ECBC energy-audit & IAQ retrofit consultancy.',
      abroad: 'Massive recruitment pipeline to UAE, Saudi Arabia (NEOM/Giga-projects), Qatar, Singapore, UK, and US data-centre hubs.'
    },
    privateTrack: {
      roles: 'Junior MEP/HVAC Design Engineer, BIM HVAC Coordinator, Cleanroom Commissioning Engineer, Building Energy Modeler',
      skills: 'Psychrometrics & heat-transfer calcs, Carrier HAP heat-load modeling, Revit MEP clash detection, eQUEST/EnergyPlus ECBC, ISO 14644 cleanrooms, and BACnet BMS.',
      proof: 'Complete Carrier HAP commercial heat-load calculation paired with a clash-free Revit MEP chiller/ducting model and BEE ECBC envelope compliance check.'
    },
    govtTrack: {
      exams: 'GATE (ME) for M.Tech Thermal/Energy Engineering & PSU HVAC/Utilities; BEE Certified Energy Auditor (EA/EM); CPWD/MES/Metro MEP engineering cadres.',
      syllabus: 'Thermodynamics, Psychrometry, Refrigeration Vapour-Compression Cycles, Heat Exchangers, Duct Fluid Mechanics & Building Thermal Envelopes.',
      deadlines: 'GATE ME: Feb | BEE Energy Auditor/Manager Exam: Annual (Oct–Nov).'
    },
    quotes: [
      { text: 'AI data-centre hyperscalers and UAE/Saudi mega-projects have turned HVAC from basic ducting into high-margin liquid-cooling and cleanroom thermal engineering.' }
    ]
  },
  'Supply Chain Engineering': {
    subfields: ['Supply Chain Network Design & MILP Topology', 'Multi-Echelon Inventory Optimisation (MEIO)', 'Supply Chain Planning SaaS (o9 / Kinaxis / SAP IBP)', 'Fulfilment Automation, WMS & Sortation Engineering', 'S&OP, Integrated Business Planning & Working Capital'],
    paths: {
      jobs: 'Supply Chain Network Engineer, Inventory Scientist, o9/Kinaxis/SAP IBP Solution Architect, and Fulfilment Lead at Amazon, Flipkart, o9 Solutions, HUL, P&G, and Blue Yonder.',
      startup: 'Cold-chain/D2C inventory analytics & SaaS consulting for SME manufacturers, or dark-store/warehouse slotting optimisation boutiques.',
      abroad: 'Strong demand in USA, Netherlands (Rotterdam/EU logistics hubs), Singapore, Germany, and UK.'
    },
    privateTrack: {
      roles: 'Supply Chain Analytics Engineer, Inventory Optimisation Analyst, o9/Kinaxis Technical Consultant, Fulfilment IE',
      skills: 'SQL, Python (PuLP / Gurobi / OR-Tools MILP), probability & Newsvendor safety-stock math, DIO/CCC working-capital KPIs, and o9/SAP IBP modeling.',
      proof: 'Reproducible Python MILP multi-echelon network design + stochastic safety-stock simulation demonstrating 12–20% total landed cost & stockout reduction.'
    },
    govtTrack: {
      exams: 'CAT / GATE (ME/PI/CS/DA) for IIM Mumbai (NITIE) Supply Chain flagship, IIT Operations/SCM programmes; CONCOR / Gati Shakti / NHAI Logistics infrastructure cadres.',
      syllabus: 'Linear & Mixed-Integer Programming, Demand Forecasting & WAPE Errors, Inventory Theory (EOQ/MEIO), Transportation Routing & GST E-Way Compliance.',
      deadlines: 'CAT: Nov | GATE: Feb | Gati Shakti Vishwavidyalaya (GSV Vadodara) admissions: Spring–Summer.'
    },
    quotes: [
      { text: 'Top supply chain compensation goes to engineers fluent in SQL, MILP optimisation, and planning platforms—not manual Excel dispatch trackers.' }
    ]
  },
  'Automobile Engineering': {
    subfields: ['Vehicle Dynamics, Suspension & Chassis Engineering', 'BIW Design & Bharat NCAP Crash Safety CAE', 'Automotive Aerodynamics, Thermal & NVH Engineering', 'Powertrain Calibration, Hybrids & BS-VI/VII Emissions', 'Software-Defined Vehicles (SDV), ADAS & AUTOSAR'],
    paths: {
      jobs: 'Chassis/BIW Engineer, LS-DYNA Crash CAE Analyst, Vehicle Dynamics Testing Lead, and SDV/ADAS Systems Engineer at Tata Motors ERC, Mahindra MRV, Maruti, Mercedes MBRDI, Bosch, and KPIT.',
      startup: 'Formula-style EV/ICE retrofit engineering services, specialised automotive CAE/NVH testing consultancies, or ADAS calibration & diagnostic tooling.',
      abroad: 'Steady demand in Germany (Stuttgart/Munich), USA (Detroit/California), Japan, Sweden, and UK Motorsport Valley.'
    },
    privateTrack: {
      roles: 'OEM GET Design/CAE Engineer, LS-DYNA Crash Analyst, Vehicle Dynamics Engineer, Automotive MBD/CAN Engineer',
      skills: 'Pacejka tire & suspension kinematics (Adams Car), LS-DYNA / HyperMesh crash CAE, NVH modal analysis, MATLAB/Simulink, CAN/UDS diagnostics, and ARAI/Bharat NCAP norms.',
      proof: 'Verified FSAE/BAJA suspension kinematics or LS-DYNA frontal-impact crash-box FEA simulation correlated cleanly against hand buckling equations.'
    },
    govtTrack: {
      exams: 'GATE (ME/PI/EE/EC) for IIT Automotive/Mobility M.Tech, ARAI Pune, VRDE (DRDO Ahmednagar) Combat Vehicles, and NATRAX/GARC R&D centres.',
      syllabus: 'Strength of Materials, Rigid-Body Kinematics & Vibrations, IC Engines/Hybrid Thermodynamics, Automotive Chassis & Control Systems.',
      deadlines: 'GATE: Feb | Formula Bharat / SAE BAJA national cycles: Annual season | DRDO/ARAI postings: Rolling.'
    },
    quotes: [
      { text: 'Software-Defined Vehicles and Bharat NCAP crash rules mean top Indian auto roles pay engineering analysts in Pune/Bengaluru GCCs, not dealership service bays.' }
    ]
  },
  'Aerospace Engineering (Aviation)': {
    subfields: ['Airframe Structures, Stress & Composite Design', 'Subsonic/Transonic Aerodynamics & Flight Loads CFD', 'Aero-Propulsion, Turbomachinery & Jet Engines', 'Flight Control Laws, Avionics & DO-178C Software', 'Licensed Aircraft Maintenance Engineer (DGCA CAR-66 B1/B2)'],
    paths: {
      jobs: 'Airframe Stress/Fatigue Engineer, CFD Aerodynamicist, DO-178C Avionics Engineer, and Licensed B1/B2 AME at Airbus, Boeing, GE Aerospace, Collins, Safran, HAL, DRDO ADA, and Air India/IndiGo MROs.',
      startup: 'DGCA CAR-145 component repair / NDT inspection shops, composite tooling sub-vendors, or specialised aerospace stress-dossier consulting.',
      abroad: 'High global demand across Europe (Toulouse/Hamburg/UK), USA, Singapore MRO hubs, Canada, and Middle East airline hubs (UAE/Qatar).'
    },
    privateTrack: {
      roles: 'Airframe Stress Engineer, Aero CFD Analyst, DO-178C Verification Engineer, Trainee/Licensed CAR-66 B1/B2 AME',
      skills: 'Nastran/Patran metallic & composite stress analysis, ANSYS Fluent/XFoil RANS polars, compressible gas dynamics, DO-178C / ARINC 429 avionics, or DGCA CAR-66 modules.',
      proof: 'Validated Nastran wing-box stress/buckling analysis or XFoil-to-Fluent transonic airfoil polar comparison (and verified SAE Aero Design build).'
    },
    govtTrack: {
      exams: 'GATE Aerospace (AE/ME/EC) for IIT/IISc Aero M.Tech, HAL Management Trainee, DRDO RAC (ADA Tejas/AMCA/GTRE); DGCA CAR-66 licensing exams (CEOs/Pariksha).',
      syllabus: 'Aerodynamics & Compressible Flow, Flight Mechanics & Stability, Aircraft Structures & Aeroelasticity, Jet Propulsion, and Avionics/CAR Regulations.',
      deadlines: 'GATE AE: Feb | HAL/DRDO recruitment: Rolling | DGCA CAR-66 quarterly exam sessions.'
    },
    quotes: [
      { text: 'Check DGCA CAR-147 approval and airline hangar tie-ups before joining private AME schools—and separate mechanical maintenance licenses from R&D B.Tech design.' }
    ]
  },
  'Railway Sector': {
    subfields: ['Rolling Stock, Bogie Dynamics & Trainset Design', 'Rail Signalling, CBTC & KAVACH ATP Systems', 'Traction Propulsion, Power Converters & 25kV OHE', 'Permanent Way (P-Way), Slab Track & Rail Viaducts', 'Railway RAMS, EN 50128 Safety & ISA Assessment'],
    paths: {
      jobs: 'Rolling Stock Design Engineer, CBTC/KAVACH Signalling Engineer, SIL-4 RAMS Assessor, and Metro/IRMS Officer at Alstom, Siemens Mobility, Wabtec, Medha Servo, Indian Railways, DMRC, and Titagarh.',
      startup: 'RDSO-approved rail electronics/harness sub-vendor (patient working capital required), or asset-light EN 50128 V&V, SIMPACK dynamics, and Metro BIM alignment consultancy.',
      abroad: 'Significant mobility across UK, Germany, France, Canada, Australia, and Middle East high-speed/metro megaprojects.'
    },
    privateTrack: {
      roles: 'CBTC/KAVACH Signalling Engineer, Rolling Stock CAE Engineer, Traction Power Electronics Engineer, Rail RAMS Specialist',
      skills: 'EN 50126/50128/50129 SIL-4 functional safety, Davis train-resistance & braking curves, SIMPACK bogie dynamics, 25kV AC/1500V DC traction drives, and Embedded C.',
      proof: 'Interactive train-resistance & regenerative braking energy model OR formal EN 50128 SIL-4 fail-safe railway signalling state-machine verification.'
    },
    govtTrack: {
      exams: 'UPSC ESE / IRMS (Civil, Mech IRSME, Electrical IRSEE, S&T IRSSE); RRB JE / SSE Technical Exams; Metro Rail (DMRC/BMRCL/CMRL) AM/JE intakes; Gati Shakti Vishwavidyalaya.',
      syllabus: 'Core Civil/Mech/EEE/ECE Discipline + Railway Permanent Way/OHE Traction, Signalling Interlocking Principles & RDSO Safety Standards.',
      deadlines: 'UPSC ESE: Feb Prelims | RRB JE / Metro notifications: Monitor official rrbcdg.gov.in & upsc.gov.in only.'
    },
    quotes: [
      { text: 'Rail careers are no longer only UPSC/RRB government exams—global OEM hubs like Alstom, Siemens, Wabtec, and Medha hire thousands for KAVACH, CBTC, and Vande Bharat R&D.' }
    ]
  },
  'Marine Engineering': {
    subfields: ['Marine Watchkeeping (4th / 3rd Engineer Officer)', 'Chief & 2nd Engineer (MEO Class II / Class I CoC)', 'Cryogenic LNG / Methanol Dual-Fuel Tanker Operations', 'Electro-Technical Officer (ETO) & High-Voltage Marine', 'Onshore Technical Superintendent & Fleet Management', 'Classification Surveyor & Statutory Inspector (IRS / DNV / LR)'],
    paths: {
      jobs: 'Sponsored Engine Cadet transitioning via DG Shipping MEO Class IV/II/I CoCs to Chief Engineer at Maersk, Anglo-Eastern, MSC, Fleet Management, Shipping Corp of India, and Chevron; or onshore Fleet Superintendent.',
      startup: 'Independent P&I pre-purchase vessel condition survey, bunker quantity auditing (BQS), dry-dock supervision, or CII fleet emissions SaaS.',
      abroad: 'Global tax-free NRE sailing contracts worldwide, with prime onshore Technical Superintendent exits in Singapore, Dubai, London, and Mumbai.'
    },
    privateTrack: {
      roles: 'Engine Cadet, 4th/3rd Engineer Officer, ETO, 2nd/Chief Engineer, Onshore Technical Superintendent',
      skills: '2-stroke slow-speed marine diesels, auxiliary boilers/purifiers, STCW safety & firefighting, high-voltage switchboards, MARPOL/SOLAS compliance, and calm crisis diagnostics.',
      proof: 'Company sponsorship clearance (Anglo-Eastern/Maersk/MSC) + verified DG Shipping MTI seat + clean 6-month TAR Book engine-room sea log.'
    },
    govtTrack: {
      exams: 'IMU CET + RPSL Shipping Company Sponsorship (4-yr B.Tech Marine Eng); 1-yr GME for B.Tech Mechanical grads; DG Shipping MEO Class IV, II & I CoC oral/written exams.',
      syllabus: 'Marine Thermodynamics, Naval Architecture Stability Basics, Marine Internal Combustion Engines, Auxiliary Systems, Maritime Law (SOLAS/MARPOL) & Electro-Technology.',
      deadlines: 'IMU CET: May–Jun | GME Intakes: Twice yearly (check dgshipping.gov.in approved MTIs & strict colour-vision medicals first).'
    },
    quotes: [
      { text: 'Never pay cash to unverified manning agents—verify both dgshipping.gov.in MTI approval and company RPSL sponsorship before committing fees, and confirm Ishihara colour vision first.' }
    ]
  },
  'Electric Vehicles (EV) & Battery Tech': {
    subfields: ['BMS Algorithm, SOC/SOH Estimation & Controls', 'Battery Pack Mechanical & AIS-156 Thermal Runaway', 'Traction Inverter, OBC & SiC Power Electronics', 'PMSM/SynRM Electric Motor Design & FOC Control', 'BMS Embedded Firmware, Functional Safety & AUTOSAR', 'Cell Electrochemistry & Gigafactory Process Engineering'],
    paths: {
      jobs: 'BMS Algorithm Engineer, Battery Pack Thermal Engineer, SiC Traction Inverter Designer, and Cell Test Engineer at Ather, Tata.ev, Ola, Mahindra Electric, Exide Energy, Bosch, and KPIT.',
      startup: 'Custom IP67 LFP smart battery packs for agri-EVs/AGVs/reefers (full ARAI AIS-156 compliance), or BMS HIL & cell HPPC characterization consulting.',
      abroad: 'High demand in Germany, USA, South Korea, Japan, Sweden (Northvolt ecosystem), and UK.'
    },
    privateTrack: {
      roles: 'BMS Firmware/Algorithm Engineer, Battery Pack Thermal/CAD Analyst, Motor FOC Control Engineer, Cell Characterization Engineer',
      skills: 'C/Simulink MBD, EKF/UKF SOC & SOH estimation, 2RC Equivalent Circuit Models, conjugate thermal runaway CFD, SiC gate-driver/FOC control, CAN-FD, and ARAI AIS-156 norms.',
      proof: 'Calibrated 2RC Equivalent Circuit Model + Simulink/C Extended Kalman Filter SOC estimator verified against dynamic drive cycles + Formula EV HV accumulator work.'
    },
    govtTrack: {
      exams: 'GATE (EE/EC/ME/CH) for IIT/IISc M.Tech in EVs, Power Electronics & Battery Tech; PLI-ACC & FAME/PM E-DRIVE R&D fellowships at ARAI/ARCI.',
      syllabus: 'Electrochemical Li-ion/LFP Cell Kinetics, Power Electronics (3-Phase Inverters & FOC), Thermal Management & Liquid Cooling, Functional Safety (ISO 26262) & AIS-156.',
      deadlines: 'GATE: Feb | Formula Bharat EV competition cycles: Annual | IIT EV CoE admissions: Mar–May.'
    },
    quotes: [
      { text: 'EV pack bolting earns entry technician pay; core compensation 3x–5x jumps live in EKF BMS algorithms, AIS-156 thermal propagation design, and SiC FOC motor drives.' }
    ]
  },
  'Autonomous Drones & UAVs': {
    subfields: ['UAV Guidance, Navigation & Control (GNC) & PX4', 'GPS-Denied Autonomy, VIO SLAM & Edge Vision', 'Composite UAV Airframe, Aerodynamics & Propulsion', 'Redundant Flight Avionics PCBs & Power Distribution', 'BVLOS Telemetry, Swarm Mesh RF & Anti-Jamming', 'Counter-UAS (Anti-Drone) & Radar Sensor Fusion'],
    paths: {
      jobs: 'UAV GNC/PX4 Engineer, GPS-Denied VIO SLAM Developer, Avionics Hardware Lead, and Composite Airframe Designer at ideaForge, Asteria, Raphe mPhibr, Garuda, NewSpace Research, and DRDO ADE.',
      startup: 'Recurring B2B RTK/thermal engineering inspection analytics for solar/wind/rail assets, or PLI-eligible indigenous smart FOC ESCs, gimbals, and NDAA-free RF datalinks.',
      abroad: 'Growing roles across USA, Switzerland (ETH Zurich spin-offs), UK, Singapore, Israel, and Australia.'
    },
    privateTrack: {
      roles: 'Junior UAV GNC Engineer, ROS 2 Edge Autonomy Developer, Avionics PCB Engineer, Composite Airframe Designer',
      skills: 'PX4/ArduPilot C++, EKF2 sensor fusion, ROS 2 + Gazebo SITL, Jetson Orin TensorRT VIO, STM32H7 flight hardware, airfoil prop matching, and DGCA Drone Rules 2021/Type Certs.',
      proof: 'Custom PX4 Gazebo SITL VTOL mission controller or STM32/ROS2 optical-flow hover build alongside blade-element endurance sizing.'
    },
    govtTrack: {
      exams: 'GATE (AE/EC/CS/ME) for IISc/IIT Autonomous Systems & Robotics M.Tech, DRDO ADE (Tapas/Rustom/Swarm), HAL; DGCA Remote Pilot Certificate (RPC) & QCI Type Certification norms.',
      syllabus: 'Low-Reynolds Aerodynamics, 6-DoF Quad/VTOL Dynamics & Cascaded PID, Visual-Inertial Odometry, RF Datalinks & Digital Sky NPV/QCI Certification.',
      deadlines: 'GATE: Feb | SAE Aero Design & IIT Techfest UAV challenges: Annual.'
    },
    quotes: [
      { text: 'Do not mistake a 5-day DGCA RPC drone flying permit for an engineering career—high UAV R&D pay belongs to PX4 GNC, GPS-denied SLAM, and composite/avionics design.' }
    ]
  },
  'SpaceTech & Propulsion': {
    subfields: ['Liquid Cryogenic, Methalox & Electric Propulsion', 'Astrodynamics, Mission Design & Satellite AOCS', 'Spacecraft Avionics, Rad-Hard FPGA & Flight Software', 'Spacecraft Structures, Mechanisms & Orbital Thermal', 'SAR Radar & Hyperspectral Optical Payloads', 'Cleanroom Assembly, Integration & Testing (AIT)'],
    paths: {
      jobs: 'ISRO Scientist/Engineer "SC", Rocket Propulsion Designer, Satellite AOCS/GNC Lead, Rad-Hard FPGA Engineer, and TVAC AIT Lead at ISRO (VSSC/LPSC/URSC), Skyroot, Agnikul, Pixxel, Dhruva, and GalaxEye.',
      startup: 'Precision space-grade harnesses, cryo fittings, or EGSE ground-checkout racks for IN-SPACe OEMs, OR downstream SAR/hyperspectral Earth-Observation analytics SaaS.',
      abroad: 'Note: US rocket/propulsion firms face strict ITAR citizenship limits; international pathways favour European commercial smallsats, UK, Japan, and Australia EO ecosystems.'
    },
    privateTrack: {
      roles: 'Junior Propulsion Engineer, Satellite AOCS/GNC Engineer, Space Avionics FPGA Engineer, TVAC AIT Test Engineer',
      skills: 'Compressible nozzle flow (NASA CEA/OpenFOAM), orbital astrodynamics (GMAT/Orekit), quaternion AOCS, rad-hard FPGA/RTEMS C, vacuum thermal math, and ISO cleanroom AIT.',
      proof: 'GMAT orbital ΔV mission budget + NASA CEA regenerative rocket nozzle cooling analysis OR CubeSat ADCS/RTEMS flight-software repo.'
    },
    govtTrack: {
      exams: 'JEE Advanced for IIST Thiruvananthapuram (direct ISRO absorption track); ISRO ICRB Scientist/Engineer "SC"; GATE (AE/ME/EC/CS) for IIST/IISc/IIT Space Tech; IN-SPACe Model Rocketry/CanSat.',
      syllabus: 'Gas Dynamics & Rocket Propulsion, Astrodynamics & Keplerian Perturbations, Spacecraft Attitude Dynamics (PID/Reaction Wheels), Radiation Effects & Thermal Vacuum.',
      deadlines: 'JEE Adv / IIST: May–Jun | GATE: Feb | ISRO ICRB & IN-SPACe student missions: Monitor isro.gov.in & inspace.gov.in.'
    },
    quotes: [
      { text: 'IN-SPACe 2023 Policy has unlocked genuine private rocket and satellite careers in India—even for non-US citizens blocked from American ITAR launch companies.' }
    ]
  },
  'Naval Architecture': {
    subfields: ['Hull Hydrodynamics, Resistance CFD & Seakeeping', 'Basic Ship Design, Intact/Damaged Stability & IMO Codes', 'Ship Structural Scantlings, Hull-Girder FEM & Production', 'Ship Classification Surveyor & IACS Plan Approval (IRS/DNV)', 'Offshore Structures, FPSO Mooring & Subsea Marine', 'Autonomous Surface Vessels (ASV) & Subsea ROVs'],
    paths: {
      jobs: 'Naval Architect, Hull Hydrodynamicist, Class Plan-Approval Surveyor, and Offshore FPSO/Mooring Engineer at Cochin Shipyard, MDL, GRSE, L&T Shipbuilding, IRS, DNV, ABS, Aries, and McDermott.',
      startup: 'Asset-light IMO stability booklet, EEXI/ballast-water retrofit & CFD consulting boutique for Mumbai/Kochi/UAE shipowners, or port/dam inspection ASVs & ROVs.',
      abroad: 'Exceptional overseas conversion ratio to Dubai/UAE, Singapore, Norway, Netherlands, and UK maritime hubs; US BLS reports $105,670/yr (+8% growth).'
    },
    privateTrack: {
      roles: 'Junior Naval Architect, Hull Production Engineer, Hydrodynamics CFD Analyst, Offshore Structural/Mooring Engineer',
      skills: 'Archimedes hydrostatics & IMO GZ stability curves, Maxsurf/NAPA, STAR-CCM+/OpenFOAM VOF resistance CFD, AVEVA Marine/ShipConstructor, OrcaFlex, and IRS/DNV Class rules.',
      proof: 'Full Maxsurf/OpenFOAM hull resistance curve + intact & damaged IMO SOLAS stability booklet paired with finite-element midship scantling verification.'
    },
    govtTrack: {
      exams: 'JEE Advanced (IIT Madras/Kharagpur Ocean & Naval Arch), CUSAT CAT (Kochi), IMU CET (Visakhapatnam), and GATE NM (Naval Architecture & Marine Eng) / ME / CE; DRDO NSTL.',
      syllabus: 'Ship Hydrostatics & Stability, Resistance & Propulsion (ITTC), Structural Hull-Girder Strength, Seakeeping/Wave Spectra & IACS Classification Rules.',
      deadlines: 'GATE NM/ME/CE: Feb | CUSAT CAT / IMU CET / JEE Adv: Apr–Jun.'
    },
    quotes: [
      { text: 'Naval Architecture designs hulls and offshore structures ashore with tiny graduating batches and sky-high UAE/Singapore/Classification demand—distinct from at-sea Marine Engineering.' }
    ]
  }
};

/* ==========================================================================
   2. 20-QUESTION ADAPTIVE BANK
   ========================================================================== */
export const QUESTION_BANK: AssessmentQuestion[] = [
  { id: 'Q1', key: 'math_rigor', block: 'Block 1 • Cognitive & Technical Tolerance', q: 'A real-world problem to solve over a weekend. Which approach feels least draining?', options: [
    { text: 'Statistical model with calculus and probability proofs', weights: { A: 3, C: 2, D: 2, E: 2 } },
    { text: 'Basic algebra, spreadsheets and ratios', weights: { E: 3, B: 2, G: 2, H: 1 } },
    { text: 'No equations: visual design, writing or people skills', weights: { F: 3, H: 2, G: 2, E: 1 } }
  ]},
  { id: 'Q2', key: 'coding_intensity', block: 'Block 1 • Cognitive & Technical Tolerance', q: 'Your day needs writing, debugging and reading code for 5+ hours. How do you react?', options: [
    { text: 'Energised: I enjoy logical troubleshooting', weights: { A: 4, E: 1 } },
    { text: 'Okay with light scripting, not my whole job', weights: { B: 3, C: 2, D: 1 } },
    { text: 'Drained: I want minimal or zero coding', weights: { F: 3, G: 3, H: 3, D: 2 } }
  ]},
  { id: 'Q3', key: 'hardware_vs_software', block: 'Block 1 • Cognitive & Technical Tolerance', q: 'Two broken systems: a buggy web app and a faulty drone motor. Which do you fix?', options: [
    { text: 'The web app: digital logic, data and software', weights: { A: 3, E: 2 } },
    { text: 'Both: code that controls sensors, circuits or machines', weights: { B: 4, A: 1 } },
    { text: 'The drone motor: physical tools and hardware', weights: { B: 3, D: 2, G: 1 } }
  ]},
  { id: 'Q4', key: 'theory_vs_applied', block: 'Block 1 • Cognitive & Technical Tolerance', q: 'What keeps you hooked when learning something new?', options: [
    { text: 'Understanding why a phenomenon works, even with no product for years', weights: { C: 3, A: 2, D: 1 } },
    { text: 'Enough theory to build and ship something this month', weights: { A: 3, B: 2, E: 2 } },
    { text: 'Hands-on trial and error from the start', weights: { F: 3, G: 3, B: 2 } }
  ]},
  { id: 'Q5', key: 'ambiguity_tolerance', block: 'Block 2 • Tolerance & Environment', q: 'Your manager gives a vague goal and no steps. How do you feel?', options: [
    { text: 'Excited: I will structure it and experiment', weights: { E: 3, F: 2, A: 2 } },
    { text: 'Comfortable with a few benchmarks or past examples', weights: { B: 2, C: 2, D: 2 } },
    { text: 'Frustrated: I need checklists and defined rules', weights: { H: 3, E: 1, D: 1 } }
  ]},
  { id: 'Q6', key: 'work_setting', block: 'Block 2 • Tolerance & Environment', q: 'Which workspace could you tolerate for 40+ hours a week over 5 years?', options: [
    { text: 'Air-conditioned urban office or home desk', weights: { A: 3, E: 3, H: 1 }, tag: 'urban_desk' },
    { text: 'Lab, cleanroom, hospital or studio', weights: { C: 3, B: 2, F: 2 }, tag: 'lab_studio' },
    { text: 'Factory plant, workshop or industrial floor', weights: { D: 3, B: 3 }, tag: 'plant_floor' },
    { text: 'Remote outdoor sites (mines, rigs, highways, farms) or months at sea', weights: { G: 3, C: 2, B: 2 }, tag: 'remote_outdoor' }
  ]},
  { id: 'Q7', key: 'geographic_lock', block: 'Block 2 • Tolerance & Environment', q: 'Your dream role needs moving to a small industrial town or changing cities every 2–3 years. Reaction?', options: [
    { text: 'Dealbreaker: I want to stay in a major metro near family', weights: { A: 2, E: 2, F: 2 }, tag: 'metro_only' },
    { text: 'Fine for a few early years if pay and learning justify it', weights: { B: 2, C: 1, H: 1 } },
    { text: 'No problem: happy to relocate anywhere, including abroad', weights: { D: 2, G: 2, B: 2, H: 2 } }
  ]},
  { id: 'Q8', key: 'schedule_predictability', block: 'Block 2 • Tolerance & Environment', q: 'How important is a predictable routine (fixed hours, weekends off)?', options: [
    { text: 'Non-negotiable: clear work-life boundaries', weights: { H: 3, A: 1, D: 1 } },
    { text: 'Flexible: occasional crunch is fine if well paid', weights: { A: 2, B: 2, E: 2 } },
    { text: 'Does not matter: rotating shifts and on-call are fine', weights: { C: 2, F: 2, G: 2 } }
  ]},
  { id: 'Q9', key: 'physical_safety_comfort', block: 'Block 3 • Environment & Economics', q: 'How comfortable are you around heavy machinery, high voltage, biological samples or chemicals?', options: [
    { text: 'Completely comfortable with strict safety protocols', weights: { D: 3, B: 2, C: 2 }, tag: 'hazard_ok' },
    { text: 'Mildly comfortable, in a clean lab rather than heavy industry', weights: { C: 2, B: 2 }, tag: 'lab_only' },
    { text: 'Uncomfortable: I want a purely safe desk or studio', weights: { A: 2, E: 2, F: 2, H: 2 }, tag: 'desk_only' }
  ]},
  { id: 'Q10', key: 'remote_work_priority', block: 'Block 3 • Environment & Economics', q: 'If a career needs 100% on-site work (zero WFH), how does that affect your interest?', options: [
    { text: 'I would drop it: remote or hybrid is a top priority', weights: { A: 3, E: 2, F: 1 } },
    { text: 'Neutral: on-site is fine for the right role', weights: { B: 2, C: 2, H: 2 } },
    { text: 'Prefer on-site: I dislike staring at a screen alone at home', weights: { G: 3, D: 2, F: 2, C: 2 } }
  ]},
  { id: 'Q11', key: 'time_to_first_income', block: 'Block 3 • Environment & Economics', q: 'How long can you study or train before you need a steady paycheque?', options: [
    { text: '1–2 years (diploma, undergrad completion, fast skill entry)', weights: { F: 2, G: 2, A: 1, E: 1 } },
    { text: '3–4 years (bachelor degree plus immediate placement)', weights: { A: 2, B: 2, D: 2, E: 2 } },
    { text: '6+ years (Master, PhD, MBBS/MD or multi-year prep)', weights: { C: 3, H: 3 } }
  ]},
  { id: 'Q12', key: 'exam_appetite', block: 'Block 3 • Environment & Economics', q: 'Willing to spend 1–2 intense years on national exams where under 2% clear (GATE, UPSC, CAT, NEET-PG)?', options: [
    { text: 'Yes: I thrive in high-stakes exam competition', weights: { H: 4, C: 2, B: 1 }, tag: 'exam_yes' },
    { text: 'Maybe, if there is a strong backup option', weights: { B: 2, D: 2, E: 2 } },
    { text: 'No: I would rather prove myself through projects or skills', weights: { A: 3, F: 3, G: 2 }, tag: 'exam_no' }
  ]},
  { id: 'Q13', key: 'pay_model_preference', block: 'Block 4 • Domain Curiosity & Style', q: 'Which compensation path appeals more to you at 26?', options: [
    { text: 'Lower start, but rock-solid security, pension and perks (PSU / Govt)', weights: { H: 4, B: 1, C: 1 } },
    { text: 'Market-rate corporate salary with performance-based raises', weights: { A: 2, B: 2, D: 2, E: 2 } },
    { text: 'No guaranteed base early, but uncapped upside if my work or business hits big', weights: { E: 3, F: 3, G: 2 } }
  ]},
  { id: 'Q14', key: 'credential_vs_portfolio', block: 'Block 4 • Domain Curiosity & Style', q: 'How do you prefer to be hired or recognised?', options: [
    { text: 'Prestigious degrees, ranks and official certifications', weights: { H: 3, C: 2, E: 1 } },
    { text: 'A mix of a solid degree and practical internships', weights: { B: 2, D: 2, G: 2 } },
    { text: 'A public portfolio of what I have built, designed or sold', weights: { F: 3, A: 3, E: 2 } }
  ]},
  { id: 'Q15', key: 'capital_constraint', block: 'Block 4 • Domain Curiosity & Style', q: 'Can you afford high tuition, specialised equipment, or 6–12 months of unpaid apprenticeship?', options: [
    { text: 'No: I need low-cost education and paid entry soon', weights: { A: 2, E: 2, H: 2 } },
    { text: 'Moderate: standard fees or an education loan with decent ROI', weights: { B: 2, D: 2, G: 2 } },
    { text: 'Yes: financial runway for niche degrees or abroad study', weights: { C: 2, F: 2, A: 1 } }
  ]},
  { id: 'Q16', key: 'people_vs_systems', block: 'Block 4 • Domain Curiosity & Style', q: 'Which workday leaves you feeling more accomplished?', options: [
    { text: 'Persuading clients, leading a team, teaching or negotiating', weights: { E: 3, H: 2, G: 2, F: 1 } },
    { text: 'Collaborating with a small technical team to ship a product', weights: { A: 2, B: 3, D: 1 } },
    { text: 'Working quietly to optimise a complex system or dataset', weights: { A: 3, C: 2, D: 2 } }
  ]},
  { id: 'Q17', key: 'creative_vs_analytical', block: 'Block 4 • Domain Curiosity & Style', q: 'When you judge a great piece of work, what impresses you first?', options: [
    { text: 'Visual beauty, storytelling, emotional impact or originality', weights: { F: 4 } },
    { text: 'How cleanly form meets function (ergonomics, intuitive UX)', weights: { B: 2, F: 2, A: 1 } },
    { text: 'Mathematical precision, efficiency, speed or profit margin', weights: { A: 2, E: 3, D: 2 } }
  ]},
  { id: 'Q18', key: 'impact_visibility', block: 'Block 4 • Domain Curiosity & Style', q: 'What kind of end result gives you the deepest pride?', options: [
    { text: 'Something physical I helped build (bridge, vehicle, medical device)', weights: { B: 3, D: 2, G: 1 } },
    { text: 'Software or financial strategies scaling to thousands of users', weights: { A: 3, E: 3 } },
    { text: 'Directly improving a person’s health, skill or daily life', weights: { C: 3, H: 3, G: 2 } }
  ]},
  { id: 'Q19', key: 'regulatory_patience', block: 'Block 4 • Domain Curiosity & Style', q: 'Some industries move slowly because of licensing, audits or safety approvals. Your reaction?', options: [
    { text: 'Reassured: I respect high-compliance, zero-error environments', weights: { C: 3, H: 2, D: 2, B: 1 } },
    { text: 'Tolerable if it is part of a stable, respected profession', weights: { E: 2, G: 2 } },
    { text: 'I would hate the bureaucracy: I want fast-moving industries', weights: { A: 3, F: 3 } }
  ]},
  { id: 'Q20', key: 'current_stage_anchor', block: 'Block 4 • Domain Curiosity & Style', q: 'Where are you in your academic or career journey right now?', options: [
    { text: 'High school (Grades 9–10): choosing my stream', weights: { A: 1, B: 1, C: 1, E: 1 } },
    { text: 'High school (Grades 11–12): choosing entrance exams & degrees', weights: { A: 1, B: 1, C: 1, H: 1 } },
    { text: 'Undergraduate / polytechnic: specialising or pivoting', weights: { A: 1, B: 1, D: 1, E: 1 } },
    { text: 'Working professional: switching sectors or upskilling', weights: { E: 1, F: 1, G: 1, A: 1 } }
  ]}
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    num: 1,
    title: 'Explore free',
    sub: 'Broad view of all 8 clusters & 160 sectors. Zero login required.',
    badge: 'STAGE 01 • ZERO SIGN-UP',
    previewTitle: 'Full 8-Cluster Map Open Immediately',
    previewBody: 'Browse mainstream fields alongside hidden-in-plain-sight options like Mechatronics, Medical Electronics, Quantum Computing, and Aqua Industry without creating an account.',
    ctaText: 'Browse 8 Clusters Below ↓',
    ctaFn: "document.getElementById('directory-anchor').scrollIntoView({behavior:'smooth'})"
  },
  {
    num: 2,
    title: 'Unlock your pass',
    sub: 'One-time purchase (₹499), valid 6 months. No recurring subscription.',
    badge: 'STAGE 02 • PERSONALISED PASS',
    previewTitle: 'One-Time Pass • Valid 6 Months',
    previewBody: 'Login is required only when unlocking your Personalised Pass—never at the start. Includes the adaptive 20-question fit engine, conflict checks, and grounded AI solver.',
    ctaText: 'Toggle Demo Pass Now',
    ctaFn: "togglePassDemo()"
  },
  {
    num: 3,
    title: 'Answer 10–15 adaptive questions',
    sub: 'Tailored by your previous answers across 4 psychometric & lifestyle blocks.',
    badge: 'STAGE 03 • ADAPTIVE ENGINE',
    previewTitle: 'Weighted Fit + Lifestyle Conflict Checks',
    previewBody: 'Evaluates math rigor, coding tolerance, lab vs. field setting, relocation flexibility, and exam appetite—never flattering a bad fit.',
    ctaText: 'Launch 20-Q Fit Check →',
    ctaFn: "switchView('assessment')"
  },
  {
    num: 4,
    title: 'See your map & drill down',
    sub: 'Suggested, Not-Suggested, and Yet-to-Explore sectors with syllabi & deadlines.',
    badge: 'STAGE 04 • ACTION BLUEPRINT',
    previewTitle: 'Private vs. Government Tracks',
    previewBody: 'Compare portfolio-based private careers against GATE/UPSC/ICAR government routes, with typical application windows.',
    ctaText: 'Inspect ECE → VLSI Example',
    ctaFn: "openSectorDrawer('VLSI & Semiconductor Design')"
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  { q: 'Do I need to create an account or log in to browse the 8 clusters?', a: 'No. Exploring all 8 clusters, 23 sub-categories, and 160 core and niche sector introductions is 100% free with zero login wall. An account is only created if you choose to unlock the 6-month Personalised Pass.' },
  { q: 'How is CompassMap different from asking a general AI chatbot?', a: 'General chatbots tend to agree with whatever idea you bring first, hallucinate exam dates or salaries, and lack lifestyle conflict checks. CompassMap queries a structured 160-sector database with explicit conflict flags.' },
  { q: 'Why are there no paid 1:1 career mentors on the platform?', a: 'Every individual mentor carries personal bias toward their own industry. Instead of one person’s opinion, CompassMap gives you structured data, conflict checks, and side-by-side trade-offs so you decide with your own judgement.' },
  { q: 'What are "Hidden-in-Plain-Sight" or "Yet-to-Explore" sectors?', a: 'Most students only hear about Doctor, Software Engineer, CA, or UPSC. CompassMap deliberately surfaces high-fit specialized verticals—such as VLSI Design, Mechatronics, Medical Electronics, Actuarial Science, and Aqua Industry—whenever your profile aligns.' },
  { q: 'How does the 20-Question Adaptive Fit Check work?', a: 'Questions span four weighted blocks: Cognitive & Technical Tolerance, Tolerance & Environment, Environment & Economics, and Domain Curiosity & Style. Your answers generate three clear lists: Suggested, Not Suggested (with conflict reasons), and Yet to Explore.' }
];

export const DETAIL_PILLARS: DetailPillar[] = [
  {
    num: '01',
    title: 'Full 8-Cluster Map',
    desc: 'All 160 core and niche disciplines organized into 8 clean clusters—no hidden options.',
    badge: 'PILLAR 01 • COMPLETE TAXONOMY',
    headline: '160 Sectors Mapped Across 8 Primary Clusters',
    detail: 'Instead of fragmented career blogs, explore every discipline from Quantum Computing and VLSI to Mechatronics, Actuarial Science, Gemology, and Aqua Industry in one structured directory.',
    ctaLabel: 'Browse 8 Clusters ↓',
    ctaAction: "document.getElementById('directory-anchor').scrollIntoView({behavior:'smooth'})"
  },
  {
    num: '02',
    title: 'Adaptive 20-Q Engine',
    desc: 'Weighted diagnostic across cognitive rigor, coding tolerance, and workspace setting.',
    badge: 'PILLAR 02 • PSYCHOMETRIC & LIFESTYLE FIT',
    headline: '20 Weighted Questions That Adapt to Your Signals',
    detail: 'Evaluates mathematical depth, hands-on hardware vs. software preference, schedule predictability, and risk appetite—ranking your top two clusters transparently.',
    ctaLabel: 'Launch 20-Q Fit Check →',
    ctaAction: "switchView('assessment')"
  },
  {
    num: '03',
    title: 'Conflict & Lifestyle Filter',
    desc: 'Explicitly flags Not-Suggested careers when a role clashes with your life constraints.',
    badge: 'PILLAR 03 • HONEST CONFLICT CHECKS',
    headline: 'Know Why a Career Does Not Fit Before You Commit',
    detail: 'If you require metro-city living or dislike multi-year <2% pass-rate exams, CompassMap flags Mining, Marine, or Civil Services conflicts upfront instead of flattering every choice.',
    ctaLabel: 'Test Conflict Engine →',
    ctaAction: "switchView('assessment')"
  },
  {
    num: '04',
    title: 'Tracks & Exam Timelines',
    desc: 'Private vs. Government syllabi and typical exam timelines.',
    badge: 'PILLAR 04 • PLANNING DATA',
    headline: 'Syllabi & Typical Exam Windows',
    detail: 'Compare portfolio-driven private tracks against GATE, UPSC, RBI, and ICAR public-sector exams with no 1:1 upsells. Confirm dates on official sites.',
    ctaLabel: 'Inspect VLSI Deep-Dive',
    ctaAction: "openSectorDrawer('VLSI & Semiconductor Design')"
  }
];

export const ALL_SECTORS: FlatSector[] = [];
CLUSTERS.forEach((c) => {
  c.subcategories.forEach((sc) => {
    sc.sectors.forEach((s) => {
      ALL_SECTORS.push({
        ...s,
        clusterId: c.id,
        clusterName: c.name,
        clusterColor: c.color,
        subcategory: sc.name,
      });
    });
  });
});
