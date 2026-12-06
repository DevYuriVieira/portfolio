export type FastTrackChannel = 'whatsapp' | 'linkedin';

export interface ContactInfo {
  readonly email: string;
  readonly whatsappUrl: string;
  readonly location: string;
  readonly availability: string;
  readonly linkedinUrl: string;
  readonly githubUrl: string;
}

export interface ContactHiringReadiness {
  readonly label: string;
  readonly liveClockPrefix: string;
  readonly overlapSummary: string;
  readonly contractModes: readonly string[];
}

export interface ContactSectionData {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly primaryChannel: FastTrackChannel;
  readonly info: ContactInfo;
  readonly hiring: ContactHiringReadiness;
}
