export interface ActiveFocusItem {
  readonly id: string;
  readonly tech: string;
  readonly category: string;
  readonly description: string;
}

export interface CurrentFocusData {
  readonly statusBadge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly items: readonly ActiveFocusItem[];
}

export type MilestoneCategoryType = 'career' | 'academic' | 'training';

export interface TimelineMilestone {
  readonly id: string;
  readonly year: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly description: string;
  readonly tag?: string;
  readonly highlighted?: boolean;
  readonly categoryType: MilestoneCategoryType;
}

export interface CertificationBadge {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly badge?: string;
  readonly url?: string;
}

export interface ExperienceSectionData {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly ariaLabel: string;
  readonly certsEyebrow: string;
}
