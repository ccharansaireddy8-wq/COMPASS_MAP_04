export interface SwissGuideManifestEntry {
  slug: string;
  title: string;
}

export interface SubcategoryCompendiumEntry {
  clusterId: string;
  subcategoryName: string;
  slug: string;
  title: string;
  subtitle: string;
}

export const SWISS_GUIDE_MANIFEST: Record<string, SwissGuideManifestEntry> = {
  // Cluster A — AI & Data Intelligence
  'Artificial Intelligence': {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence Careers',
  },
  'Data Science': {
    slug: 'data-science',
    title: 'Data Science Careers',
  },
  'Mathematics and Computing': {
    slug: 'mathematics-and-computing',
    title: 'Mathematics & Computing Careers',
  },
  'Generative AI & LLMs': {
    slug: 'generative-ai-llms',
    title: 'Generative AI & LLMs Careers',
  },
  'Computer Vision': {
    slug: 'computer-vision',
    title: 'Computer Vision Careers',
  },
  'MLOps': {
    slug: 'mlops',
    title: 'MLOps Careers',
  },
  'Big Data Engineering': {
    slug: 'big-data-engineering',
    title: 'Big Data Engineering Careers',
  },
  'Natural Language Processing': {
    slug: 'natural-language-processing',
    title: 'Natural Language Processing Careers',
  },
  // Cluster A — Information & Software
  'Information Science & Engineering (ISE)': {
    slug: 'information-science-ise',
    title: 'Information Science & Engineering Careers',
  },
  'Cloud Computing': {
    slug: 'cloud-computing',
    title: 'Cloud Computing Careers',
  },
  'SaaS Platforms': {
    slug: 'saas-platforms',
    title: 'SaaS Platforms Careers',
  },
  'DevOps & SRE': {
    slug: 'devops-sre',
    title: 'DevOps & SRE Careers',
  },
  'Web3 & Blockchain': {
    slug: 'web3-blockchain',
    title: 'Web3 & Blockchain Careers',
  },
  'Full-Stack Development': {
    slug: 'full-stack-development',
    title: 'Full-Stack Development Careers',
  },
  // Cluster A — Security & Frontier Tech
  'Cyber Security': {
    slug: 'cyber-security',
    title: 'Cyber Security Careers',
  },
  'Quantum Computing': {
    slug: 'quantum-computing',
    title: 'Quantum Computing Careers',
  },
  'Ethical Hacking & Pen-Testing': {
    slug: 'ethical-hacking-pen-testing',
    title: 'Ethical Hacking & Pen-Testing Careers',
  },
  'Cryptography': {
    slug: 'cryptography',
    title: 'Cryptography Careers',
  },
  'Edge Computing': {
    slug: 'edge-computing',
    title: 'Edge Computing Careers',
  },
  'Extended Reality (AR/VR/XR)': {
    slug: 'extended-reality-ar-vr-xr',
    title: 'Extended Reality (AR/VR/XR) Careers',
  },
  // Cluster B — Electronics & Instrumentation
  'Electronics & Communication (ECE)': {
    slug: 'electronics-communication-ece',
    title: 'Electronics & Communication Engineering (ECE)',
  },
  'Electrical & Electronics (EEE)': {
    slug: 'electrical-electronics-eee',
    title: 'Electrical & Electronics Engineering (EEE)',
  },
  'Electronics & Telecommunication (ETE)': {
    slug: 'electronics-telecommunication-ete',
    title: 'Electronics & Telecommunication Engineering (ETE)',
  },
  'Electronics & Instrumentation (EIE)': {
    slug: 'electronics-instrumentation-eie',
    title: 'Electronics & Instrumentation Engineering (EIE)',
  },
  'VLSI & Semiconductor Design': {
    slug: 'vlsi-semiconductor-design',
    title: 'VLSI & Semiconductor Design',
  },
  'Embedded Systems': {
    slug: 'embedded-systems',
    title: 'Embedded Systems & Real-Time Firmware Engineering',
  },
  'Internet of Things (IoT)': {
    slug: 'internet-of-things-iot',
    title: 'Internet of Things (IoT) & Industrial AIoT Systems',
  },
  'RF & Satellite Comms': {
    slug: 'rf-satellite-comms',
    title: 'RF, Microwave & Satellite Communications Engineering',
  },
  // Cluster B — Mechanical & Robotics
  'Mechanical Engineering': {
    slug: 'mechanical-engineering',
    title: 'Mechanical Engineering Careers',
  },
  'Mechatronics': {
    slug: 'mechatronics',
    title: 'Mechatronics & Electro-Mechanical Systems Careers',
  },
  'Industrial Engineering & Management (IEM)': {
    slug: 'industrial-engineering-management-iem',
    title: 'Industrial Engineering & Management (IEM) Careers',
  },
  'Industrial Automation & Robotics': {
    slug: 'industrial-automation-robotics',
    title: 'Industrial Automation & Robotics Careers',
  },
  'Additive Manufacturing (3D Printing)': {
    slug: 'additive-manufacturing-3d-printing',
    title: 'Additive Manufacturing (3D Printing) Careers',
  },
  'HVAC & Thermal Systems': {
    slug: 'hvac-thermal-systems',
    title: 'HVAC & Thermal Systems Careers',
  },
  'Supply Chain Engineering': {
    slug: 'supply-chain-engineering',
    title: 'Supply Chain Engineering Careers',
  },
  // Cluster B — Mobility & Transit
  'Automobile Engineering': {
    slug: 'automobile-engineering',
    title: 'Automobile Engineering Careers',
  },
  'Aerospace Engineering (Aviation)': {
    slug: 'aerospace-engineering-aviation',
    title: 'Aerospace Engineering (Aviation) Careers',
  },
  'Railway Sector': {
    slug: 'railway-sector',
    title: 'Railway Sector Careers',
  },
  'Marine Engineering': {
    slug: 'marine-engineering',
    title: 'Marine Engineering Careers',
  },
  'Electric Vehicles (EV) & Battery Tech': {
    slug: 'electric-vehicles-ev-battery-tech',
    title: 'Electric Vehicles (EV) & Battery Tech Careers',
  },
  'Autonomous Drones & UAVs': {
    slug: 'autonomous-drones-uavs',
    title: 'Autonomous Drones & UAVs Careers',
  },
  'SpaceTech & Propulsion': {
    slug: 'spacetech-propulsion',
    title: 'SpaceTech & Propulsion Careers',
  },
  'Naval Architecture': {
    slug: 'naval-architecture',
    title: 'Naval Architecture Careers',
  },
  // Cluster B — Built Environment & Trades
  'Civil Engineering': {
    slug: 'civil-engineering',
    title: 'Civil Engineering Careers',
  },
  // Cluster F — Film, Music & Digital Media
  'Film Industry': {
    slug: 'film-industry',
    title: 'Film Industry Careers',
  },
  'Animation Industry': {
    slug: 'animation-industry',
    title: 'Animation Industry Careers',
  },
  'Music Industry': {
    slug: 'music-industry',
    title: 'Music Industry Careers',
  },
  'Fine Arts': {
    slug: 'fine-arts',
    title: 'Fine Arts Careers',
  },
  'Gaming & Esports': {
    slug: 'gaming-esports',
    title: 'Gaming & Esports Careers',
  },
  'VFX & Post-Production': {
    slug: 'vfx-post-production',
    title: 'VFX & Post-Production Careers',
  },
  'Sound Engineering & Acoustics': {
    slug: 'sound-engineering-acoustics',
    title: 'Sound Engineering & Acoustics Careers',
  },
  'UI/UX & Graphic Design': {
    slug: 'ui-ux-graphic-design',
    title: 'UI/UX & Graphic Design Careers',
  },
  'OTT & Creator Economy': {
    slug: 'ott-creator-economy',
    title: 'OTT & Creator Economy Careers',
  },
  // Cluster F — Fashion, Luxury & Beauty
  'Fashion Sector (Clothing & Design)': {
    slug: 'fashion-sector-clothing-design',
    title: 'Fashion Sector (Clothing & Design)',
  },
  'Beauty and Cosmetics Industry': {
    slug: 'beauty-and-cosmetics-industry',
    title: 'Beauty and Cosmetics Industry',
  },
  'Ornaments (Gems and Jewellery)': {
    slug: 'ornaments-gems-and-jewellery',
    title: 'Ornaments (Gems and Jewellery)',
  },
  'Luxury Retail': {
    slug: 'luxury-retail',
    title: 'Luxury Retail',
  },
  'Gemology & Watchmaking': {
    slug: 'gemology-watchmaking',
    title: 'Gemology & Watchmaking',
  },
  'Perfumery & Fragrance Tech': {
    slug: 'perfumery-fragrance-tech',
    title: 'Perfumery & Fragrance Tech',
  },
  'Sustainable & Slow Fashion': {
    slug: 'sustainable-slow-fashion',
    title: 'Sustainable & Slow Fashion',
  },
  // Cluster F — Fitness, Wellness & Events
  'Gym Industry': {
    slug: 'gym-industry',
    title: 'Gym Industry Careers in India',
  },
  'Event Organizers': {
    slug: 'event-organizers',
    title: 'Event Organizers & Live Production Careers in India',
  },
  'Sports Science & Athletics': {
    slug: 'sports-science-athletics',
    title: 'Sports Science & Athletics Careers in India',
  },
  'Mental Health & Mindfulness': {
    slug: 'mental-health-mindfulness',
    title: 'Mental Health & Mindfulness Careers in India',
  },
  'Nutrition & Dietetics': {
    slug: 'nutrition-dietetics',
    title: 'Nutrition & Dietetics Careers in India',
  },
  'MICE & Wedding Planning': {
    slug: 'mice-wedding-planning',
    title: 'MICE & Destination Wedding Planning Careers in India',
  },
  // Cluster G — AgriTech, Dairy & Aqua
  'Agriculture Sector': {
    slug: 'agriculture-sector',
    title: 'Agriculture Sector Careers',
  },
  'Dairy Industry': {
    slug: 'dairy-industry',
    title: 'Dairy Industry Careers',
  },
  'Aqua Industry': {
    slug: 'aqua-industry',
    title: 'Aqua Industry & Fisheries Careers',
  },
  'Precision Farming & AgriTech': {
    slug: 'precision-farming-agritech',
    title: 'Precision Farming & AgriTech Careers',
  },
  'Horticulture & Floriculture': {
    slug: 'horticulture-floriculture',
    title: 'Horticulture & Floriculture Careers',
  },
  'Forestry & Sericulture': {
    slug: 'forestry-sericulture',
    title: 'Forestry & Sericulture Careers',
  },
  'Veterinary Science & Poultry': {
    slug: 'veterinary-science-poultry',
    title: 'Veterinary Science & Poultry Careers',
  },
  // Cluster G — Food Processing & Hospitality
  'Food Industry': {
    slug: 'food-industry',
    title: 'Food Industry Careers',
  },
  'Hotel Management': {
    slug: 'hotel-management',
    title: 'Hotel Management & Hospitality Careers',
  },
  'Food Technology & Nutraceuticals': {
    slug: 'food-tech-nutraceuticals',
    title: 'Food Technology & Nutraceuticals Careers',
  },
  'Culinary Arts & Cloud Kitchens': {
    slug: 'culinary-arts-cloud-kitchens',
    title: 'Culinary Arts & Cloud Kitchens Careers',
  },
  'Travel & Eco-Tourism': {
    slug: 'travel-eco-tourism',
    title: 'Travel & Eco-Tourism Careers',
  },
  'Cold-Chain Logistics': {
    slug: 'cold-chain-logistics',
    title: 'Cold-Chain Logistics Careers',
  },
};

export const SUBCATEGORY_COMPENDIUMS: Record<string, SubcategoryCompendiumEntry> = {
  'Information & Software': {
    clusterId: 'A',
    subcategoryName: 'Information & Software',
    slug: 'compendium-info-software',
    title: 'Information & Software — 6-Sector Compendium',
    subtitle:
      'Combined 6-discipline compendium covering Information Science (ISE), Cloud Computing, SaaS Platforms, DevOps & SRE, Web3 & Blockchain, and Full-Stack Development.',
  },
  'Security & Frontier Tech': {
    clusterId: 'A',
    subcategoryName: 'Security & Frontier Tech',
    slug: 'compendium-security-frontier',
    title: 'Security & Frontier Tech — 6-Sector Compendium',
    subtitle:
      'Combined 6-discipline compendium covering Cyber Security, Quantum Computing, Ethical Hacking & Pen-Testing, Cryptography, Edge Computing, and Extended Reality (XR).',
  },
  'Electronics & Instrumentation': {
    clusterId: 'B',
    subcategoryName: 'Electronics & Instrumentation',
    slug: 'compendium-electronics-instrumentation',
    title: 'Electronics & Instrumentation — 8-Sector Compendium',
    subtitle:
      'Combined 8-discipline compendium covering ECE, EEE, ETE, EIE, VLSI & Semiconductor Design, Embedded Systems, Internet of Things (IoT), and RF & Satellite Comms.',
  },
  'Mechanical & Robotics': {
    clusterId: 'B',
    subcategoryName: 'Mechanical & Robotics',
    slug: 'compendium-mechanical-robotics',
    title: 'Mechanical & Robotics — 7-Sector Compendium',
    subtitle:
      'Combined 7-discipline compendium covering Mechanical Engineering, Mechatronics, Industrial Engineering (IEM), Industrial Automation & Robotics, Additive Manufacturing, HVAC & Thermal Systems, and Supply Chain Engineering.',
  },
  'Mobility & Transit': {
    clusterId: 'B',
    subcategoryName: 'Mobility & Transit',
    slug: 'compendium-mobility-transit',
    title: 'Mobility & Transit — 8-Sector Compendium',
    subtitle:
      'Combined 8-discipline compendium covering Automobile Engineering, Aerospace (Aviation), Railway Sector, Marine Engineering, Electric Vehicles & Battery Tech, Autonomous Drones & UAVs, SpaceTech & Propulsion, and Naval Architecture.',
  },
  'Fitness, Wellness & Events': {
    slug: 'compendium-fitness-wellness-events',
    clusterId: 'F',
    subcategoryName: 'Fitness, Wellness & Events',
    title: 'Fitness, Wellness & Events — 6-Sector Compendium',
    subtitle:
      'Combined 6-sector compendium covering Gym Industry, Event Organizers, Sports Science, Mental Health, Nutrition, and MICE & Wedding Planning.',
  },
  'Food Processing & Hospitality': {
    clusterId: 'G',
    subcategoryName: 'Food Processing & Hospitality',
    slug: 'compendium-food-processing-hospitality',
    title: 'Food Processing & Hospitality — 6-Sector Compendium',
    subtitle:
      'Combined 6-sector compendium covering Food Industry, Hotel Management, Food Tech, Culinary Arts & Cloud Kitchens, Travel & Eco-Tourism, and Cold-Chain Logistics.',
  },
};
