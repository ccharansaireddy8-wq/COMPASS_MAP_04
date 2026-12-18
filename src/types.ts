export type AppView =
  | 'explore'
  | 'mindmap'
  | 'assessment'
  | 'ai'
  | 'guide'
  | 'cluster_detail'
  | 'sector_detail'
  | 'legal';

export type SectorFilterType = 'all' | 'core' | 'niche';

export type LegalPageSlug = 'pricing' | 'privacy' | 'terms' | 'refund' | 'contact';

export interface FitSnapshot {
  completedAt: number;
  mode: 'quick5' | 'full20';
  topClusterIds: string[];
  conflictClusterIds: string[];
  topSectorNames: string[];
  watchOut: string;
}

export interface PassSession {
  active: boolean;
  code: string;
  mode: 'verified' | 'preview';
  expiresAt: string;
  devicesUsed?: number;
  maxDevices?: number;
}

export interface AiChatMessage {
  role: 'bot' | 'user';
  text: string;
  sectorMatchName?: string;
}
