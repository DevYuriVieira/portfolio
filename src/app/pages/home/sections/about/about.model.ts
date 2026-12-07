export interface EngineeringPrinciple {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface AboutBlock {
  readonly id: string;
  readonly label: string;
  readonly text: string;
}

export interface AboutHighlightItem {
  readonly label: string;
  readonly value: string;
}

export interface AboutProfileCard {
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly statusLine: string;
}
